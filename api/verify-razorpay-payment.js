const crypto = require('node:crypto');
const { hasAdminEnv, fsGetDoc, fsPatchDoc } = require('./_lib/firebase-admin');

function timingSafeHexEquals(a, b) {
  if (typeof a !== 'string' || typeof b !== 'string' || a.length !== b.length) return false;
  return crypto.timingSafeEqual(Buffer.from(a, 'utf8'), Buffer.from(b, 'utf8'));
}

module.exports = async function handler(req, res) {
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  if (!process.env.RAZORPAY_KEY_ID || !process.env.RAZORPAY_KEY_SECRET || !hasAdminEnv()) {
    return res.status(503).json({ error: 'Server payment verification not configured.' });
  }

  try {
    const body = typeof req.body === 'string' ? JSON.parse(req.body) : (req.body || {});
    const orderRef = String(body.orderRef || '').trim();
    const razorpayOrderId = String(body.razorpay_order_id || '').trim();
    const razorpayPaymentId = String(body.razorpay_payment_id || '').trim();
    const razorpaySignature = String(body.razorpay_signature || '').trim();

    if (!orderRef || !razorpayOrderId || !razorpayPaymentId || !razorpaySignature) {
      return res.status(400).json({ error: 'Missing required payment verification fields.' });
    }

    // 1. Cryptographically verify Razorpay payment signature using server-only secret
    const expectedSig = crypto
      .createHmac('sha256', process.env.RAZORPAY_KEY_SECRET)
      .update(`${razorpayOrderId}|${razorpayPaymentId}`)
      .digest('hex');

    if (!timingSafeHexEquals(expectedSig, razorpaySignature)) {
      await fsPatchDoc('orders', orderRef, {
        paymentStatus: 'failed',
        status: 'Signature Mismatch',
        verifiedAt: new Date().toISOString()
      }).catch(() => {});
      return res.status(400).json({ error: 'Invalid payment signature.' });
    }

    // 2. Fetch stored server order & confirm razorpayOrderId matches
    const orderDoc = await fsGetDoc('orders', orderRef);
    if (!orderDoc || orderDoc.razorpayOrderId !== razorpayOrderId) {
      return res.status(404).json({ error: 'Order record mismatch.' });
    }

    // 3. Authoritatively query Razorpay Payments API to double-verify paid amount & capture state
    const authHeader = Buffer.from(`${process.env.RAZORPAY_KEY_ID}:${process.env.RAZORPAY_KEY_SECRET}`).toString('base64');
    const payResp = await fetch(`https://api.razorpay.com/v1/payments/${encodeURIComponent(razorpayPaymentId)}`, {
      headers: { Authorization: `Basic ${authHeader}` }
    });
    const payInfo = await payResp.json();

    if (!payResp.ok || payInfo.order_id !== razorpayOrderId || Number(payInfo.amount) !== Number(orderDoc.amountPaise)) {
      return res.status(400).json({ error: 'Payment amount or order verification failed.' });
    }

    if (payInfo.status !== 'captured' && payInfo.status !== 'authorized') {
      return res.status(400).json({ error: `Unexpected payment status: ${payInfo.status}` });
    }

    // 4. Mark order Paid in Firestore
    await fsPatchDoc('orders', orderRef, {
      status: 'Paid',
      paymentStatus: 'paid',
      razorpayPaymentId,
      paymentMethodDetail: String(payInfo.method || 'razorpay'),
      verifiedAt: new Date().toISOString()
    });

    return res.status(200).json({
      ok: true,
      orderRef,
      status: 'Paid',
      razorpayPaymentId
    });
  } catch (err) {
    return res.status(500).json({ error: err.message || 'Verification failed.' });
  }
};
