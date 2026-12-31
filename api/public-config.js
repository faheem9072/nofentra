// Serves non-secret client configuration from environment variables cleanly.
// Never exposes secret keys (RAZORPAY_KEY_SECRET, RAZORPAY_WEBHOOK_SECRET, FIREBASE_PRIVATE_KEY).

module.exports = function handler(req, res) {
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('Cache-Control', 'public, max-age=60, stale-while-revalidate=300');

  const firebase = {
    apiKey: process.env.FIREBASE_API_KEY || '',
    authDomain: process.env.FIREBASE_AUTH_DOMAIN || '',
    projectId: process.env.FIREBASE_PROJECT_ID || '',
    storageBucket: process.env.FIREBASE_STORAGE_BUCKET || '',
    messagingSenderId: process.env.FIREBASE_MESSAGING_SENDER_ID || '',
    appId: process.env.FIREBASE_APP_ID || ''
  };

  const firebaseReady = Boolean(firebase.apiKey && firebase.projectId && firebase.appId);
  const razorpayKeyId = process.env.RAZORPAY_KEY_ID || '';
  const razorpayReady = Boolean(razorpayKeyId && process.env.RAZORPAY_KEY_SECRET);

  res.status(200).json({
    firebaseReady,
    firebase: firebaseReady ? firebase : null,
    razorpayReady,
    razorpayKeyId: razorpayReady ? razorpayKeyId : ''
  });
};
