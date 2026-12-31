import {
  fsGetDoc,
  fsPatchDoc,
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

  if (!env?.RAZORPAY_KEY_ID || !env?.RAZORPAY_KEY_SECRET || !hasAdminEnv(env)) {
    return jsonResponse({ error: 'Server payment verification not configured.' }, 503);
  }

  try {
    const body = await request.json();
    const orderRef = String(body?.orderRef || '').trim();
    const razorpayOrderId = String(body?.razorpay_order_id || '').trim();
    const razorpayPaymentId = String(body?.razorpay_payment_id || '').trim();
    const razorpaySignature = String(body?.razorpay_signature || '').trim();

    if (!orderRef || !razorpayOrderId || !razorpayPaymentId || !razorpaySignature) {
      return jsonResponse({ error: 'Missing required payment verification fields.' }, 400);
    }

    // 1. Cryptographically verify Razorpay payment signature via Web Crypto HMAC-SHA256
    const expectedSig = await hmacSha256Hex(
      env.RAZORPAY_KEY_SECRET,
      `${razorpayOrderId}|${razorpayPaymentId}`
    );

    if (!(await timingSafeHexEquals(expectedSig, razorpaySignature))) {
      await fsPatchDoc(env, 'orders', orderRef, {
        paymentStatus: 'failed',
        status: 'Signature Mismatch',
        verifiedAt: new Date().toISOString()
      }).catch(() => {});
      return jsonResponse({ error: 'Invalid payment signature.' }, 400);
    }

    // 2. Fetch stored server order & confirm razorpayOrderId matches
    const orderDoc = await fsGetDoc(env, 'orders', orderRef);
    if (!orderDoc || orderDoc.razorpayOrderId !== razorpayOrderId) {
      return jsonResponse({ error: 'Order record mismatch.' }, 404);
    }

    // 3. Authoritatively query Razorpay Payments API to double-verify paid amount & capture state
    const authHeader = btoa(`${env.RAZORPAY_KEY_ID}:${env.RAZORPAY_KEY_SECRET}`);
    const payResp = await fetch(
      `https://api.razorpay.com/v1/payments/${encodeURIComponent(razorpayPaymentId)}`,
      { headers: { Authorization: `Basic ${authHeader}` } }
    );
    const payInfo = await payResp.json();

    if (
      !payResp.ok ||
      payInfo.order_id !== razorpayOrderId ||
      Number(payInfo.amount) !== Number(orderDoc.amountPaise)
    ) {
      return jsonResponse({ error: 'Payment amount or order verification failed.' }, 400);
    }

    if (payInfo.status !== 'captured' && payInfo.status !== 'authorized') {
      return jsonResponse({ error: `Unexpected payment status: ${payInfo.status}` }, 400);
    }

    // 4. Mark order Paid in Firestore
    await fsPatchDoc(env, 'orders', orderRef, {
      status: 'Paid',
      paymentStatus: 'paid',
      razorpayPaymentId,
      paymentMethodDetail: String(payInfo.method || 'razorpay'),
      verifiedAt: new Date().toISOString()
    });

    return jsonResponse({
      ok: true,
      orderRef,
      status: 'Paid',
      razorpayPaymentId
    });
  } catch (err) {
    return jsonResponse({ error: err.message || 'Verification failed.' }, 500);
  }
}
