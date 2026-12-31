const crypto = require('node:crypto');
const { hasAdminEnv, fsGetDoc, fsPatchDoc, fsQueryByField } = require('./_lib/firebase-admin');

async function readRawBody(req) {
  if (typeof req.body === 'string') return req.body;
  if (Buffer.isBuffer(req.body)) return req.body.toString('utf8');
  const chunks = [];
  for await (const chunk of req) {
    chunks.push(typeof chunk === 'string' ? Buffer.from(chunk) : chunk);
  }
  return Buffer.concat(chunks).toString('utf8');
}

function timingSafeHexEquals(a, b) {
  if (typeof a !== 'string' || typeof b !== 'string' || a.length !== b.length) return false;
  return crypto.timingSafeEqual(Buffer.from(a, 'utf8'), Buffer.from(b, 'utf8'));
}

const handler = async function handler(req, res) {
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const webhookSecret = process.env.RAZORPAY_WEBHOOK_SECRET;
  if (!webhookSecret || !hasAdminEnv()) {
    return res.status(503).json({ error: 'Webhook verification not configured.' });
  }

  try {
    const rawBody = await readRawBody(req);
    const sig = String(req.headers['x-razorpay-signature'] || '');
    const expected = crypto.createHmac('sha256', webhookSecret).update(rawBody).digest('hex');

    if (!timingSafeHexEquals(expected, sig)) {
      return res.status(400).json({ error: 'Invalid webhook signature.' });
    }

    const event = JSON.parse(rawBody);
    const evtType = event.event || '';
    const paymentEntity = event.payload?.payment?.entity;
    const orderEntity = event.payload?.order?.entity;
    const rzpOrderId = paymentEntity?.order_id || orderEntity?.id || '';
    const rzpPaymentId = paymentEntity?.id || '';
    const noteRef = paymentEntity?.notes?.orderRef || orderEntity?.notes?.orderRef || '';

    let orderId = noteRef;
    let existing = orderId ? await fsGetDoc('orders', orderId) : null;

    if (!existing && rzpOrderId) {
      const hit = await fsQueryByField('orders', 'razorpayOrderId', rzpOrderId);
      if (hit) {
        orderId = hit.id;
        existing = hit.data;
      }
    }

    if (!existing || !orderId) {
      return res.status(200).json({ ok: true, ignored: 'Order not found' });
    }

    if (evtType === 'payment.captured' || evtType === 'order.paid') {
      const paidPaise = Number(paymentEntity?.amount || orderEntity?.amount_paid || 0);
      if (paidPaise >= Number(existing.amountPaise || 0)) {
        await fsPatchDoc('orders', orderId, {
          status: existing.status === 'Delivered' || existing.status === 'Shipped' ? existing.status : 'Paid',
          paymentStatus: 'paid',
          razorpayPaymentId: rzpPaymentId || existing.razorpayPaymentId || '',
          webhookEvent: evtType,
          verifiedAt: new Date().toISOString()
        });
      }
    } else if (evtType === 'payment.failed') {
      if (existing.paymentStatus !== 'paid') {
        await fsPatchDoc('orders', orderId, {
          status: 'Payment Failed',
          paymentStatus: 'failed',
          webhookEvent: evtType
        });
      }
    }

    return res.status(200).json({ ok: true, orderRef: orderId, event: evtType });
  } catch (err) {
    return res.status(500).json({ error: err.message || 'Webhook processing error' });
  }
};

handler.config = { api: { bodyParser: false } };
module.exports = handler;
