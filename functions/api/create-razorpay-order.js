import { fsSetDoc, hasAdminEnv, randomRefHex } from '../_lib/firebase-admin.js';
import { computeAuthoritativeOrder, jsonResponse, validateCustomer } from '../_lib/pricing.js';

export async function onRequest(context) {
  const { request, env } = context;
  if (request.method !== 'POST') {
    return jsonResponse({ error: 'Method not allowed' }, 405);
  }

  if (!env?.RAZORPAY_KEY_ID || !env?.RAZORPAY_KEY_SECRET) {
    return jsonResponse(
      { error: 'Razorpay server keys (RAZORPAY_KEY_ID / RAZORPAY_KEY_SECRET) are not configured.' },
      503
    );
  }
  if (!hasAdminEnv(env)) {
    return jsonResponse(
      { error: 'Firebase Admin database credentials are not configured on Cloudflare Pages.' },
      503
    );
  }

  try {
    const body = await request.json();
    const customer = validateCustomer(body?.customer || body);
    const calc = await computeAuthoritativeOrder({
      env,
      request,
      items: body?.items,
      couponCode: body?.couponCode
    });

    if (calc.hasQuoteItems || calc.amountPaise <= 0) {
      return jsonResponse(
        { error: 'Cart includes "Price on request" items. Submit a Quote Request instead of direct payment.' },
        400
      );
    }

    const orderRef = `NOF-${Date.now().toString(36).toUpperCase()}-${randomRefHex(2)}`;
    const authHeader = btoa(`${env.RAZORPAY_KEY_ID}:${env.RAZORPAY_KEY_SECRET}`);

    const rzpResp = await fetch('https://api.razorpay.com/v1/orders', {
      method: 'POST',
      headers: {
        Authorization: `Basic ${authHeader}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        amount: calc.amountPaise,
        currency: 'INR',
        receipt: orderRef,
        notes: {
          orderRef,
          customerName: customer.name,
          customerPhone: customer.phone
        }
      })
    });

    const rzpData = await rzpResp.json();
    if (!rzpResp.ok || !rzpData.id) {
      return jsonResponse(
        { error: rzpData?.error?.description || 'Failed to create Razorpay order.' },
        502
      );
    }

    // Store server-verified pending order in Firestore
    await fsSetDoc(env, 'orders', orderRef, {
      ref: orderRef,
      createdAt: new Date().toISOString(),
      name: customer.name,
      phone: customer.phone,
      email: customer.email,
      address: `${customer.address} (${customer.pin})`,
      pin: customer.pin,
      payment: 'Razorpay',
      paymentStatus: 'pending',
      status: 'Pending Payment',
      razorpayOrderId: rzpData.id,
      razorpayPaymentId: '',
      amountPaise: calc.amountPaise,
      subtotal: calc.subtotalInr,
      discount: calc.discountInr,
      appliedCoupon: calc.appliedCoupon || '',
      shipping: calc.shippingInr,
      total: calc.totalInr,
      hasQuoteItems: false,
      items: calc.items
    });

    return jsonResponse({
      ok: true,
      orderRef,
      razorpayOrderId: rzpData.id,
      keyId: env.RAZORPAY_KEY_ID,
      amount: calc.amountPaise,
      currency: 'INR',
      breakdown: {
        subtotal: calc.subtotalInr,
        discount: calc.discountInr,
        shipping: calc.shippingInr,
        total: calc.totalInr
      }
    });
  } catch (err) {
    return jsonResponse({ error: err.message || 'Invalid order request.' }, 400);
  }
}
