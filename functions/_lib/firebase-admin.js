// Cloudflare Workers-compatible Firebase Firestore REST & Web Crypto helper.
// Uses zero Node.js-only built-ins (works natively on Cloudflare Pages Functions).

const tokenCache = {
  cacheKey: '',
  token: '',
  exp: 0
};

export function hasAdminEnv(env) {
  return Boolean(
    env?.FIREBASE_PROJECT_ID &&
    env?.FIREBASE_CLIENT_EMAIL &&
    env?.FIREBASE_PRIVATE_KEY
  );
}

function base64UrlEncode(input) {
  const bytes = input instanceof ArrayBuffer
    ? new Uint8Array(input)
    : (ArrayBuffer.isView(input)
        ? new Uint8Array(input.buffer, input.byteOffset, input.byteLength)
        : new TextEncoder().encode(String(input)));
  let bin = '';
  for (let i = 0; i < bytes.length; i++) {
    bin += String.fromCharCode(bytes[i]);
  }
  return btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/g, '');
}

function pemToArrayBuffer(pem) {
  const clean = String(pem || '')
    .replace(/\\n/g, '\n')
    .replace(/-----BEGIN PRIVATE KEY-----/g, '')
    .replace(/-----END PRIVATE KEY-----/g, '')
    .replace(/\s+/g, '');
  const bin = atob(clean);
  const bytes = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) {
    bytes[i] = bin.charCodeAt(i);
  }
  return bytes.buffer;
}

export async function hmacSha256Hex(secret, message) {
  const enc = new TextEncoder();
  const key = await crypto.subtle.importKey(
    'raw',
    enc.encode(String(secret)),
    { name: 'HMAC', hash: 'SHA-256' },
    false,
    ['sign']
  );
  const sigBuf = await crypto.subtle.sign('HMAC', key, enc.encode(String(message)));
  const bytes = new Uint8Array(sigBuf);
  let hex = '';
  for (let i = 0; i < bytes.length; i++) {
    hex += bytes[i].toString(16).padStart(2, '0');
  }
  return hex;
}

export async function timingSafeHexEquals(a, b) {
  const left = String(a || '').toLowerCase();
  const right = String(b || '').toLowerCase();
  const enc = new TextEncoder();
  // Hash both to fixed 32-byte digests first so timingSafeEqual never leaks length
  const [hashA, hashB] = await Promise.all([
    crypto.subtle.digest('SHA-256', enc.encode(left)),
    crypto.subtle.digest('SHA-256', enc.encode(right))
  ]);
  let equalHashes = false;
  if (typeof crypto.subtle.timingSafeEqual === 'function') {
    equalHashes = crypto.subtle.timingSafeEqual(hashA, hashB);
  } else {
    const va = new Uint8Array(hashA);
    const vb = new Uint8Array(hashB);
    let diff = va.length ^ vb.length;
    for (let i = 0; i < va.length; i++) diff |= va[i] ^ vb[i];
    equalHashes = diff === 0;
  }
  return equalHashes && left.length > 0 && left.length === right.length;
}

export function randomRefHex(bytesLen = 2) {
  const arr = new Uint8Array(bytesLen);
  crypto.getRandomValues(arr);
  return Array.from(arr).map((b) => b.toString(16).padStart(2, '0')).join('').toUpperCase();
}

async function getAccessToken(env) {
  const now = Math.floor(Date.now() / 1000);
  const cacheKey = `${env.FIREBASE_PROJECT_ID}:${env.FIREBASE_CLIENT_EMAIL}`;
  if (tokenCache.token && tokenCache.cacheKey === cacheKey && now < tokenCache.exp - 60) {
    return tokenCache.token;
  }
  if (!hasAdminEnv(env)) {
    throw new Error('Missing FIREBASE_PROJECT_ID, FIREBASE_CLIENT_EMAIL, or FIREBASE_PRIVATE_KEY env bindings.');
  }

  const header = base64UrlEncode(JSON.stringify({ alg: 'RS256', typ: 'JWT' }));
  const claim = base64UrlEncode(JSON.stringify({
    iss: env.FIREBASE_CLIENT_EMAIL,
    scope: 'https://www.googleapis.com/auth/datastore',
    aud: 'https://oauth2.googleapis.com/token',
    iat: now,
    exp: now + 3600
  }));

  const signingKey = await crypto.subtle.importKey(
    'pkcs8',
    pemToArrayBuffer(env.FIREBASE_PRIVATE_KEY),
    { name: 'RSASSA-PKCS1-v1_5', hash: 'SHA-256' },
    false,
    ['sign']
  );

  const unsigned = `${header}.${claim}`;
  const sigBuf = await crypto.subtle.sign(
    'RSASSA-PKCS1-v1_5',
    signingKey,
    new TextEncoder().encode(unsigned)
  );
  const assertion = `${unsigned}.${base64UrlEncode(sigBuf)}`;

  const resp = await fetch('https://oauth2.googleapis.com/token', {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({
      grant_type: 'urn:ietf:params:oauth:grant-type:jwt-bearer',
      assertion
    }).toString()
  });

  if (!resp.ok) {
    const txt = await resp.text();
    throw new Error(`Google OAuth failed (${resp.status}): ${txt}`);
  }
  const data = await resp.json();
  tokenCache.cacheKey = cacheKey;
  tokenCache.token = data.access_token;
  tokenCache.exp = now + (data.expires_in || 3600);
  return tokenCache.token;
}

function toFsValue(val) {
  if (val === null || val === undefined) return { nullValue: null };
  if (typeof val === 'boolean') return { booleanValue: val };
  if (typeof val === 'number') {
    return Number.isInteger(val) ? { integerValue: String(val) } : { doubleValue: val };
  }
  if (typeof val === 'string') return { stringValue: val };
  if (Array.isArray(val)) return { arrayValue: { values: val.map(toFsValue) } };
  if (typeof val === 'object') {
    const fields = {};
    for (const [k, v] of Object.entries(val)) {
      if (v !== undefined) fields[k] = toFsValue(v);
    }
    return { mapValue: { fields } };
  }
  return { stringValue: String(val) };
}

function fromFsValue(v) {
  if (!v || typeof v !== 'object') return null;
  if ('nullValue' in v) return null;
  if ('booleanValue' in v) return Boolean(v.booleanValue);
  if ('integerValue' in v) return Number(v.integerValue);
  if ('doubleValue' in v) return Number(v.doubleValue);
  if ('stringValue' in v) return v.stringValue;
  if ('timestampValue' in v) return v.timestampValue;
  if ('arrayValue' in v) return (v.arrayValue.values || []).map(fromFsValue);
  if ('mapValue' in v) {
    const obj = {};
    for (const [k, sub] of Object.entries(v.mapValue.fields || {})) {
      obj[k] = fromFsValue(sub);
    }
    return obj;
  }
  return null;
}

function fromFsDoc(doc) {
  if (!doc || !doc.fields) return null;
  const out = {};
  for (const [k, v] of Object.entries(doc.fields)) {
    out[k] = fromFsValue(v);
  }
  return out;
}

function toFsFields(obj) {
  const fields = {};
  for (const [k, v] of Object.entries(obj)) {
    if (v !== undefined) fields[k] = toFsValue(v);
  }
  return { fields };
}

function docsBaseUrl(env) {
  const pid = env.FIREBASE_PROJECT_ID;
  return `https://firestore.googleapis.com/v1/projects/${encodeURIComponent(pid)}/databases/(default)/documents`;
}

export async function fsGetDoc(env, collection, docId) {
  if (!hasAdminEnv(env)) return null;
  const token = await getAccessToken(env);
  const url = `${docsBaseUrl(env)}/${encodeURIComponent(collection)}/${encodeURIComponent(docId)}`;
  const r = await fetch(url, { headers: { Authorization: `Bearer ${token}` } });
  if (r.status === 404) return null;
  if (!r.ok) throw new Error(`Firestore GET failed (${r.status}): ${await r.text()}`);
  return fromFsDoc(await r.json());
}

export async function fsSetDoc(env, collection, docId, data) {
  const token = await getAccessToken(env);
  const url = `${docsBaseUrl(env)}/${encodeURIComponent(collection)}/${encodeURIComponent(docId)}`;
  const r = await fetch(url, {
    method: 'PATCH',
    headers: {
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(toFsFields(data))
  });
  if (!r.ok) throw new Error(`Firestore SET failed (${r.status}): ${await r.text()}`);
  return fromFsDoc(await r.json());
}

export async function fsPatchDoc(env, collection, docId, partialData) {
  const token = await getAccessToken(env);
  const keys = Object.keys(partialData).filter((k) => partialData[k] !== undefined);
  const mask = keys.map((k) => `updateMask.fieldPaths=${encodeURIComponent(k)}`).join('&');
  const url = `${docsBaseUrl(env)}/${encodeURIComponent(collection)}/${encodeURIComponent(docId)}?${mask}`;
  const r = await fetch(url, {
    method: 'PATCH',
    headers: {
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(toFsFields(partialData))
  });
  if (!r.ok) throw new Error(`Firestore PATCH failed (${r.status}): ${await r.text()}`);
  return fromFsDoc(await r.json());
}

export async function fsQueryByField(env, collection, fieldPath, value) {
  const token = await getAccessToken(env);
  const url = `${docsBaseUrl(env)}:runQuery`;
  const r = await fetch(url, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      structuredQuery: {
        from: [{ collectionId: collection }],
        where: {
          fieldFilter: {
            field: { fieldPath },
            op: 'EQUAL',
            value: toFsValue(value)
          }
        },
        limit: 1
      }
    })
  });
  if (!r.ok) throw new Error(`Firestore QUERY failed (${r.status}): ${await r.text()}`);
  const rows = await r.json();
  const hit = rows.find((row) => row.document);
  if (!hit) return null;
  const docName = hit.document.name || '';
  const id = docName.split('/').pop();
  return { id, data: fromFsDoc(hit.document) };
}

async function loadAssetCatalogMap(env, request) {
  const assetUrl = new URL('/products.json', request.url);
  const resp = env?.ASSETS && typeof env.ASSETS.fetch === 'function'
    ? await env.ASSETS.fetch(new Request(assetUrl.toString()))
    : await fetch(assetUrl.toString());
  if (!resp.ok) {
    throw new Error(`Unable to load static products.json fallback (${resp.status}).`);
  }
  const raw = await resp.json();
  const map = new Map();
  for (const p of raw.products || []) {
    map.set(p.id, p);
  }
  return map;
}

export async function loadAuthoritativeProduct(env, request, productId, assetMapCache = null) {
  const map = assetMapCache || (await loadAssetCatalogMap(env, request).catch(() => null));
  const fallback = map ? (map.get(productId) || null) : null;
  if (hasAdminEnv(env)) {
    try {
      const doc = await fsGetDoc(env, 'products', productId);
      if (doc) {
        if (!fallback) return doc;
        const isVerifiedPdfBase = Boolean(fallback.sourceCatalogue);
        const docEditedAfterAudit = Boolean(doc.updatedAt && String(doc.updatedAt) > '2026-12-31T15:30:00Z');
        if (isVerifiedPdfBase && !docEditedAfterAudit) {
          return { ...doc, ...fallback };
        }
        return {
          ...fallback,
          ...doc,
          price: (typeof doc.price === 'number' && doc.price > 0) ? doc.price : fallback.price,
          serialNumber: (doc.serialNumber || '').trim() || fallback.serialNumber || '',
          sizeOptions: Array.isArray(doc.sizeOptions) ? doc.sizeOptions : fallback.sizeOptions,
          variants: Array.isArray(doc.variants) ? doc.variants : fallback.variants
        };
      }
    } catch {
      /* fall through only when product doc isn't seeded yet */
    }
  }
  return fallback;
}

export async function loadAuthoritativeCatalogMap(env, request) {
  return loadAssetCatalogMap(env, request);
}

export async function loadAuthoritativeConfig(env) {
  const defaults = {
    freeShippingThreshold: 2500,
    shippingFlatFee: 199,
    coupons: {
      BRAZIL10: { code: 'BRAZIL10', percent: 10, minSubtotal: 0 },
      LAUNCH10: { code: 'LAUNCH10', percent: 10, minSubtotal: 0 },
      CHEF15: { code: 'CHEF15', percent: 15, minSubtotal: 5000 }
    }
  };
  if (hasAdminEnv(env)) {
    try {
      const cfg = await fsGetDoc(env, 'config', 'store');
      if (cfg) {
        const mergedCoupons = { ...defaults.coupons, ...(cfg.coupons || {}) };
        if (!mergedCoupons.LAUNCH10) {
          mergedCoupons.LAUNCH10 = defaults.coupons.LAUNCH10;
        }
        return {
          freeShippingThreshold: Number(cfg.freeShippingThreshold ?? defaults.freeShippingThreshold),
          shippingFlatFee: Number(cfg.shippingFlatFee ?? defaults.shippingFlatFee),
          coupons: mergedCoupons
        };
      }
    } catch {
      /* use defaults if config doc hasn't been seeded yet */
    }
  }
  return defaults;
}
