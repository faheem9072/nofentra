// Serves non-secret client configuration from Cloudflare Pages environment bindings.
// Never exposes secret keys (RAZORPAY_KEY_SECRET, RAZORPAY_WEBHOOK_SECRET, FIREBASE_PRIVATE_KEY).

import { jsonResponse } from '../_lib/pricing.js';

export async function onRequest(context) {
  const { request, env } = context;
  if (request.method !== 'GET') {
    return jsonResponse({ error: 'Method not allowed' }, 405);
  }

  const firebase = {
    apiKey: env?.FIREBASE_API_KEY || '',
    authDomain: env?.FIREBASE_AUTH_DOMAIN || '',
    projectId: env?.FIREBASE_PROJECT_ID || '',
    storageBucket: env?.FIREBASE_STORAGE_BUCKET || '',
    messagingSenderId: env?.FIREBASE_MESSAGING_SENDER_ID || '',
    appId: env?.FIREBASE_APP_ID || ''
  };

  const firebaseReady = Boolean(firebase.apiKey && firebase.projectId && firebase.appId);
  const razorpayKeyId = env?.RAZORPAY_KEY_ID || '';
  const razorpayReady = Boolean(razorpayKeyId && env?.RAZORPAY_KEY_SECRET);

  return jsonResponse(
    {
      serverTime: Date.now(),
      firebaseReady,
      firebase: firebaseReady ? firebase : null,
      razorpayReady,
      razorpayKeyId: razorpayReady ? razorpayKeyId : ''
    },
    200,
    { 'Cache-Control': 'no-store, no-cache, must-revalidate' }
  );
}
