const crypto = require('node:crypto');
const { hasAdminEnv, fsSetDoc } = require('./_lib/firebase-admin');
const { computeAuthoritativeOrder, validateCustomer } = require('./_lib/pricing');

module.exports = async function handler(req, res) {
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  if (!process.env.RAZORPAY_KEY_ID || !process.env.RAZORPAY_KEY_SECRET) {
    return res.status(503).json({
      error: 'Razorpay server keys (RAZORPAY_KEY_ID / RAZORPAY_KEY_SECRET) are not configured.'
    });
  }
  if (!hasAdminEnv()) {
    return res.status(503).json({
      error: 'Firebase Admin database credentials are not configured on the server.'
    });
  }

  try {
    const body = typeof req.body === 'string' ? JSON.parse(req.body) : (req.body || {});
    const customer = validateCustomer(body.customer || body);
    const calc = await computeAuthoritativeOrder({
      items: body.items,
      couponCode: body.couponCode
    });

    if (calc.hasQuoteItems || calc.amountPaise <= 0) {
      return res.status(400).json({
        error: 'Cart includes "Price on request" items. Submit a Quote Request instead of direct payment.'
      });
    }

    const orderRef = `NOF-${Date.now().toString(36).toUpperCase()}-${crypto.randomBytes(2).toString('hex').toUpperCase()}`;
    const authHeader = Buffer.from(`${process.env.RAZORPAY_KEY_ID}:${process.env.RAZORPAY_KEY_SECRET}`).toString('base64');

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
      return res.status(502).json({
        error: rzpData?.error?.description || 'Failed to create Razorpay order.'
      });
    }

    // Store server-verified pending order in Firestore
    await fsSetDoc('orders', orderRef, {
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

    return res.status(200).json({
      ok: true,
      orderRef,
      razorpayOrderId: rzpData.id,
      keyId: process.env.RAZORPAY_KEY_ID,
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
    return res.status(400).json({ error: err.message || 'Invalid order request.' });
  }
};
