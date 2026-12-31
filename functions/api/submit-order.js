import { fsSetDoc, hasAdminEnv, randomRefHex } from '../_lib/firebase-admin.js';
import { computeAuthoritativeOrder, jsonResponse, validateCustomer } from '../_lib/pricing.js';

export async function onRequest(context) {
  const { request, env } = context;
  if (request.method !== 'POST') {
    return jsonResponse({ error: 'Method not allowed' }, 405);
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
    const mode = String(body?.paymentMode || 'COD').trim();
    const upiRef = String(body?.upiRef || '').trim().slice(0, 40);
    const calc = await computeAuthoritativeOrder({
      env,
      request,
      items: body?.items,
      couponCode: body?.couponCode
    });

    const isQuote = calc.hasQuoteItems || mode.toLowerCase().includes('quote');
    const isUpiQr = !isQuote && mode.toLowerCase().includes('upi');
    const orderRef = `NOF-${Date.now().toString(36).toUpperCase()}-${randomRefHex(2)}`;

    await fsSetDoc(env, 'orders', orderRef, {
      ref: orderRef,
      createdAt: new Date().toISOString(),
      name: customer.name,
      phone: customer.phone,
      email: customer.email,
      address: `${customer.address} (${customer.pin})`,
      pin: customer.pin,
      payment: isQuote ? 'Quote Request' : (isUpiQr ? 'UPI QR — AL MAEDHA ENTERPRISES' : 'COD'),
      paymentStatus: isQuote ? 'quote_requested' : (isUpiQr ? 'upi_qr_pending' : 'cod'),
      status: isQuote ? 'Quote Requested' : (isUpiQr ? 'Pending UPI Verification' : 'Pending'),
      razorpayOrderId: '',
      razorpayPaymentId: isUpiQr ? upiRef : '',
      upiRef: isUpiQr ? upiRef : '',
      amountPaise: calc.amountPaise,
      subtotal: calc.subtotalInr,
      discount: calc.discountInr,
      appliedCoupon: calc.appliedCoupon || '',
      shipping: calc.shippingInr,
      total: calc.totalInr,
      hasQuoteItems: calc.hasQuoteItems,
      items: calc.items
    });

    return jsonResponse({
      ok: true,
      orderRef,
      status: isQuote ? 'Quote Requested' : (isUpiQr ? 'Pending UPI Verification' : 'Pending'),
      breakdown: {
        subtotal: calc.subtotalInr,
        discount: calc.discountInr,
        shipping: calc.shippingInr,
        total: calc.totalInr,
        hasQuoteItems: calc.hasQuoteItems
      }
    });
  } catch (err) {
    return jsonResponse({ error: err.message || 'Invalid order request.' }, 400);
  }
}
