import {
  fsGetDoc,
  fsPatchDoc,
  fsQueryByField,
  hasAdminEnv,
  hmacSha256Hex,
  timingSafeHexEquals
} from '../_lib/firebase-admin.js';
import { jsonResponse } from '../_lib/pricing.js';

export async function onRequest(context) {
  const { request, env } = context;
  if (request.method !== 'POST') {
    return jsonResponse({ error: 'Method not allowed' }, 405);
  }

  const webhookSecret = env?.RAZORPAY_WEBHOOK_SECRET;
  if (!webhookSecret || !hasAdminEnv(env)) {
    return jsonResponse({ error: 'Webhook verification not configured.' }, 503);
  }

  try {
    // Raw unparsed request text is required to verify Razorpay webhook HMAC-SHA256 signatures
    const rawBody = await request.text();
    const sig = String(request.headers.get('x-razorpay-signature') || '');
    const expected = await hmacSha256Hex(webhookSecret, rawBody);

    if (!(await timingSafeHexEquals(expected, sig))) {
      return jsonResponse({ error: 'Invalid webhook signature.' }, 400);
    }

    const event = JSON.parse(rawBody);
    const evtType = event?.event || '';
    const paymentEntity = event?.payload?.payment?.entity;
    const orderEntity = event?.payload?.order?.entity;
    const rzpOrderId = paymentEntity?.order_id || orderEntity?.id || '';
    const rzpPaymentId = paymentEntity?.id || '';
    const noteRef = paymentEntity?.notes?.orderRef || orderEntity?.notes?.orderRef || '';

    let orderId = noteRef;
    let existing = orderId ? await fsGetDoc(env, 'orders', orderId) : null;

    if (!existing && rzpOrderId) {
      const hit = await fsQueryByField(env, 'orders', 'razorpayOrderId', rzpOrderId);
      if (hit) {
        orderId = hit.id;
        existing = hit.data;
      }
    }

    if (!existing || !orderId) {
      return jsonResponse({ ok: true, ignored: 'Order not found' });
    }

    if (evtType === 'payment.captured' || evtType === 'order.paid') {
      const paidPaise = Number(paymentEntity?.amount || orderEntity?.amount_paid || 0);
      if (paidPaise >= Number(existing.amountPaise || 0)) {
        await fsPatchDoc(env, 'orders', orderId, {
          status: existing.status === 'Delivered' || existing.status === 'Shipped' ? existing.status : 'Paid',
          paymentStatus: 'paid',
          razorpayPaymentId: rzpPaymentId || existing.razorpayPaymentId || '',
          webhookEvent: evtType,
          verifiedAt: new Date().toISOString()
        });
      }
    } else if (evtType === 'payment.failed') {
      if (existing.paymentStatus !== 'paid') {
        await fsPatchDoc(env, 'orders', orderId, {
          status: 'Payment Failed',
          paymentStatus: 'failed',
          webhookEvent: evtType
        });
      }
    }

    return jsonResponse({ ok: true, orderRef: orderId, event: evtType });
  } catch (err) {
    return jsonResponse({ error: err.message || 'Webhook processing error' }, 500);
  }
}
