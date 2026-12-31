const crypto = require('node:crypto');
const fs = require('node:fs');
const path = require('node:path');

let cachedToken = null;
let cachedTokenExp = 0;
let cachedCatalogMap = null;

function hasAdminEnv() {
  return Boolean(
    process.env.FIREBASE_PROJECT_ID &&
    process.env.FIREBASE_CLIENT_EMAIL &&
    process.env.FIREBASE_PRIVATE_KEY
  );
}

function base64Url(input) {
  const buf = Buffer.isBuffer(input) ? input : Buffer.from(String(input), 'utf8');
  return buf.toString('base64').replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/g, '');
}

async function getAccessToken() {
  const now = Math.floor(Date.now() / 1000);
  if (cachedToken && now < cachedTokenExp - 60) {
    return cachedToken;
  }
  if (!hasAdminEnv()) {
    throw new Error('Missing FIREBASE_PROJECT_ID, FIREBASE_CLIENT_EMAIL, or FIREBASE_PRIVATE_KEY env vars.');
  }

  const header = base64Url(JSON.stringify({ alg: 'RS256', typ: 'JWT' }));
  const claim = base64Url(JSON.stringify({
    iss: process.env.FIREBASE_CLIENT_EMAIL,
    scope: 'https://www.googleapis.com/auth/datastore',
    aud: 'https://oauth2.googleapis.com/token',
    iat: now,
    exp: now + 3600
  }));

  const privateKey = process.env.FIREBASE_PRIVATE_KEY.replace(/\\n/g, '\n');
  const signer = crypto.createSign('RSA-SHA256');
  signer.update(`${header}.${claim}`);
  const signature = base64Url(signer.sign(privateKey));
  const assertion = `${header}.${claim}.${signature}`;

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
  cachedToken = data.access_token;
  cachedTokenExp = now + (data.expires_in || 3600);
  return cachedToken;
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

function docsBaseUrl() {
  const pid = process.env.FIREBASE_PROJECT_ID;
  return `https://firestore.googleapis.com/v1/projects/${encodeURIComponent(pid)}/databases/(default)/documents`;
}

async function fsGetDoc(collection, docId) {
  if (!hasAdminEnv()) return null;
  const token = await getAccessToken();
  const url = `${docsBaseUrl()}/${encodeURIComponent(collection)}/${encodeURIComponent(docId)}`;
  const r = await fetch(url, { headers: { Authorization: `Bearer ${token}` } });
  if (r.status === 404) return null;
  if (!r.ok) throw new Error(`Firestore GET failed (${r.status}): ${await r.text()}`);
  return fromFsDoc(await r.json());
}

async function fsSetDoc(collection, docId, data) {
  const token = await getAccessToken();
  const url = `${docsBaseUrl()}/${encodeURIComponent(collection)}/${encodeURIComponent(docId)}`;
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

async function fsPatchDoc(collection, docId, partialData) {
  const token = await getAccessToken();
  const keys = Object.keys(partialData).filter((k) => partialData[k] !== undefined);
  const mask = keys.map((k) => `updateMask.fieldPaths=${encodeURIComponent(k)}`).join('&');
  const url = `${docsBaseUrl()}/${encodeURIComponent(collection)}/${encodeURIComponent(docId)}?${mask}`;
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

async function fsQueryByField(collection, fieldPath, value) {
  const token = await getAccessToken();
  const url = `${docsBaseUrl()}:runQuery`;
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

function loadFallbackCatalogMap() {
  if (cachedCatalogMap) return cachedCatalogMap;
  const jsonPath = path.join(process.cwd(), 'products.json');
  const raw = JSON.parse(fs.readFileSync(jsonPath, 'utf8'));
  const map = new Map();
  for (const p of raw.products || []) {
    map.set(p.id, p);
  }
  cachedCatalogMap = map;
  return map;
}

async function loadAuthoritativeProduct(productId) {
  // Always prefer Firestore live catalog document when present
  if (hasAdminEnv()) {
    try {
      const doc = await fsGetDoc('products', productId);
      if (doc) return doc;
    } catch {
      /* fall through only if doc absent; if env missing, hasAdminEnv is false */
    }
  }
  return loadFallbackCatalogMap().get(productId) || null;
}

async function loadAuthoritativeConfig() {
  const defaults = {
    freeShippingThreshold: 2500,
    shippingFlatFee: 199,
    coupons: {
      BRAZIL10: { code: 'BRAZIL10', percent: 10, minSubtotal: 0 },
      CHEF15: { code: 'CHEF15', percent: 15, minSubtotal: 5000 }
    }
  };
  if (hasAdminEnv()) {
    try {
      const cfg = await fsGetDoc('config', 'store');
      if (cfg) {
        return {
          freeShippingThreshold: Number(cfg.freeShippingThreshold ?? defaults.freeShippingThreshold),
          shippingFlatFee: Number(cfg.shippingFlatFee ?? defaults.shippingFlatFee),
          coupons: cfg.coupons || defaults.coupons
        };
      }
    } catch {
      /* use default rules if not yet seeded */
    }
  }
  return defaults;
}

module.exports = {
  hasAdminEnv,
  fsGetDoc,
  fsSetDoc,
  fsPatchDoc,
  fsQueryByField,
  loadAuthoritativeProduct,
  loadAuthoritativeConfig
};
