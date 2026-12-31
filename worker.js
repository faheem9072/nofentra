// Cloudflare Workers entrypoint (supports `npx wrangler deploy` + Workers Static Assets).
// Dispatches /api/* routes directly to functions/api/* modules and delegates static files to env.ASSETS.

import { onRequest as publicConfig } from './functions/api/public-config.js';
import { onRequest as createRazorpayOrder } from './functions/api/create-razorpay-order.js';
import { onRequest as verifyRazorpayPayment } from './functions/api/verify-razorpay-payment.js';
import { onRequest as razorpayWebhook } from './functions/api/razorpay-webhook.js';
import { onRequest as submitOrder } from './functions/api/submit-order.js';
import { jsonResponse } from './functions/_lib/pricing.js';

const API_ROUTES = new Map([
  ['/api/public-config', publicConfig],
  ['/api/create-razorpay-order', createRazorpayOrder],
  ['/api/verify-razorpay-payment', verifyRazorpayPayment],
  ['/api/razorpay-webhook', razorpayWebhook],
  ['/api/submit-order', submitOrder]
]);

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    const cleanPath = url.pathname.replace(/\/+$/, '') || '/';
    const handler = API_ROUTES.get(cleanPath);

    if (handler) {
      try {
        return await handler({
          request,
          env,
          waitUntil: (promise) => ctx.waitUntil(promise)
        });
      } catch (err) {
        console.error(JSON.stringify({
          message: 'api_handler_error',
          path: cleanPath,
          error: err instanceof Error ? err.message : String(err)
        }));
        return jsonResponse({ error: 'Internal server error.' }, 500);
      }
    }

    if (cleanPath.startsWith('/api/')) {
      return jsonResponse({ error: 'API endpoint not found.' }, 404);
    }

    return env.ASSETS.fetch(request);
  }
};
