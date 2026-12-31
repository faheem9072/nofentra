import {
  hasAdminEnv,
  loadAuthoritativeCatalogMap,
  loadAuthoritativeConfig,
  loadAuthoritativeProduct
} from './firebase-admin.js';

export function jsonResponse(data, status = 200, extraHeaders = {}) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store, no-cache, must-revalidate',
      'X-Content-Type-Options': 'nosniff',
      ...extraHeaders
    }
  });
}

export async function computeAuthoritativeOrder({ env, request, items, couponCode }) {
  if (!Array.isArray(items) || items.length === 0) {
    throw new Error('Cart is empty.');
  }
  if (items.length > 50) {
    throw new Error('Too many distinct line items in a single order.');
  }

  const config = await loadAuthoritativeConfig(env);
  let fallbackMap = null;
  if (!hasAdminEnv(env)) {
    fallbackMap = await loadAuthoritativeCatalogMap(env, request);
  }

  const verifiedItems = [];
  let pricedSubtotal = 0;
  let hasQuoteItems = false;

  for (const raw of items) {
    const id = String(raw?.id || '').trim();
    if (!id) throw new Error('Invalid product ID in cart.');

    const qty = Math.floor(Number(raw?.qty || 1));
    if (!Number.isFinite(qty) || qty < 1 || qty > 50) {
      throw new Error(`Invalid quantity for product ${id}.`);
    }

    let dbProd = await loadAuthoritativeProduct(env, request, id, fallbackMap);
    if (!dbProd && !fallbackMap) {
      fallbackMap = await loadAuthoritativeCatalogMap(env, request);
      dbProd = fallbackMap.get(id) || null;
    }
    if (!dbProd) {
      throw new Error(`Product "${id}" does not exist in catalog.`);
    }

    // Strictly derive unit price from server database; ignore any frontend-sent price
    const unitPrice = (typeof dbProd.price === 'number' && Number.isFinite(dbProd.price) && dbProd.price > 0)
      ? Math.round(dbProd.price)
      : null;

    if (unitPrice === null) {
      hasQuoteItems = true;
    } else {
      pricedSubtotal += unitPrice * qty;
    }

    verifiedItems.push({
      id: dbProd.id || id,
      title: String(dbProd.shortTitle || dbProd.title || id).slice(0, 140),
      serialNumber: String(dbProd.serialNumber || '').slice(0, 60),
      variant: String(raw?.variant || '').slice(0, 60),
      size: String(raw?.size || '').slice(0, 60),
      engraving: String(raw?.engraving || '').slice(0, 24),
      qty,
      unitPrice,
      lineTotal: unitPrice !== null ? unitPrice * qty : null
    });
  }

  // Validate coupon strictly against server rules
  const cleanCode = String(couponCode || '').toUpperCase().trim();
  let appliedCoupon = null;
  let discountInr = 0;
  if (cleanCode && config.coupons?.[cleanCode]) {
    const c = config.coupons[cleanCode];
    const minSub = Number(c.minSubtotal || 0);
    const pct = Number(c.percent || 0);
    if (pricedSubtotal >= minSub && pct > 0 && pct <= 60 && pricedSubtotal > 0) {
      discountInr = Math.round((pricedSubtotal * pct) / 100);
      appliedCoupon = cleanCode;
    }
  }

  const afterDiscount = Math.max(0, pricedSubtotal - discountInr);
  const threshold = Number(config.freeShippingThreshold ?? 2500);
  const flatFee = Number(config.shippingFlatFee ?? 199);
  const shippingInr = (afterDiscount === 0 || afterDiscount >= threshold) ? 0 : flatFee;
  const totalInr = afterDiscount + shippingInr;

  return {
    items: verifiedItems,
    hasQuoteItems,
    hasPricedItems: pricedSubtotal > 0,
    subtotalInr: pricedSubtotal,
    discountInr,
    appliedCoupon,
    shippingInr,
    totalInr,
    amountPaise: Math.round(totalInr * 100)
  };
}

export function validateCustomer(customer) {
  const name = String(customer?.name || '').trim().slice(0, 100);
  const phone = String(customer?.phone || '').trim().slice(0, 30);
  const address = String(customer?.address || '').trim().slice(0, 250);
  const pin = String(customer?.pin || '').trim().slice(0, 20);
  const email = String(customer?.email || '').trim().slice(0, 120);

  if (name.length < 2 || phone.length < 6 || address.length < 5 || pin.length < 3) {
    throw new Error('Complete shipping name, phone, address, and PIN code are required.');
  }
  return { name, phone, address, pin, email };
}
