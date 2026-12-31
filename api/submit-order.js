const crypto = require('node:crypto');
const { hasAdminEnv, fsSetDoc } = require('./_lib/firebase-admin');
const { computeAuthoritativeOrder, validateCustomer } = require('./_lib/pricing');

module.exports = async function handler(req, res) {
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  if (!hasAdminEnv()) {
    return res.status(503).json({
      error: 'Firebase Admin database credentials are not configured on the server.'
    });
  }

  try {
    const body = typeof req.body === 'string' ? JSON.parse(req.body) : (req.body || {});
    const customer = validateCustomer(body.customer || body);
    const mode = String(body.paymentMode || 'COD').trim();
    const calc = await computeAuthoritativeOrder({
      items: body.items,
      couponCode: body.couponCode
    });

    const isQuote = calc.hasQuoteItems || mode.toLowerCase().includes('quote');
    const orderRef = `NOF-${Date.now().toString(36).toUpperCase()}-${crypto.randomBytes(2).toString('hex').toUpperCase()}`;

    await fsSetDoc('orders', orderRef, {
      ref: orderRef,
      createdAt: new Date().toISOString(),
      name: customer.name,
      phone: customer.phone,
      email: customer.email,
      address: `${customer.address} (${customer.pin})`,
      pin: customer.pin,
      payment: isQuote ? 'Quote Request' : 'COD',
      paymentStatus: isQuote ? 'quote_requested' : 'cod',
      status: isQuote ? 'Quote Requested' : 'Pending',
      razorpayOrderId: '',
      razorpayPaymentId: '',
      amountPaise: calc.amountPaise,
      subtotal: calc.subtotalInr,
      discount: calc.discountInr,
      appliedCoupon: calc.appliedCoupon || '',
      shipping: calc.shippingInr,
      total: calc.totalInr,
      hasQuoteItems: calc.hasQuoteItems,
      items: calc.items
    });

    return res.status(200).json({
      ok: true,
      orderRef,
      status: isQuote ? 'Quote Requested' : 'Pending',
      breakdown: {
        subtotal: calc.subtotalInr,
        discount: calc.discountInr,
        shipping: calc.shippingInr,
        total: calc.totalInr,
        hasQuoteItems: calc.hasQuoteItems
      }
    });
  } catch (err) {
    return res.status(400).json({ error: err.message || 'Invalid order request.' });
  }
};
