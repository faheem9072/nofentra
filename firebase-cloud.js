// ==========================================================================
// Nofentra — Firebase Firestore + Authentication Client Bridge
// Loads public config from /api/public-config (or window.NOFENTRA_FIREBASE_CONFIG).
// Enforces server-verified Firestore Security Rules cleanly.
// ==========================================================================

window.NofentraCloud = (() => {
  const FB_VER = '10.14.1';
  let publicCfg = { firebaseReady: false, firebase: null, razorpayReady: false, razorpayKeyId: '' };
  let initPromise = null;
  let sdkLoaded = false;
  let app = null;
  let auth = null;
  let db = null;

  function loadScript(src) {
    return new Promise((resolve, reject) => {
      if (document.querySelector(`script[src="${src}"]`)) return resolve();
      const s = document.createElement('script');
      s.src = src;
      s.async = false;
      s.onload = () => resolve();
      s.onerror = () => reject(new Error(`Failed loading ${src}`));
      document.head.appendChild(s);
    });
  }

  async function ensureInitialized() {
    if (initPromise) return initPromise;

    initPromise = (async () => {
      // 1. Fetch safe public configuration from serverless /api/public-config
      try {
        const res = await fetch('/api/public-config', { cache: 'default' });
        if (res.ok) {
          const data = await res.json();
          if (data && typeof data === 'object') {
            publicCfg = data;
          }
        }
      } catch {
        /* static / offline preview without serverless endpoints */
      }

      // 2. Fallback to window.NOFENTRA_FIREBASE_CONFIG if manually provided
      if (!publicCfg.firebase && window.NOFENTRA_FIREBASE_CONFIG?.apiKey && window.NOFENTRA_FIREBASE_CONFIG?.projectId) {
        publicCfg.firebase = window.NOFENTRA_FIREBASE_CONFIG;
        publicCfg.firebaseReady = true;
      }

      // 3. Dynamically load Firebase Compat SDKs only when configured
      if (publicCfg.firebaseReady && publicCfg.firebase) {
        try {
          if (!window.firebase) {
            await loadScript(`https://www.gstatic.com/firebasejs/${FB_VER}/firebase-app-compat.js`);
            await loadScript(`https://www.gstatic.com/firebasejs/${FB_VER}/firebase-auth-compat.js`);
            await loadScript(`https://www.gstatic.com/firebasejs/${FB_VER}/firebase-firestore-compat.js`);
          }
          app = window.firebase.apps.length
            ? window.firebase.app()
            : window.firebase.initializeApp(publicCfg.firebase);
          auth = window.firebase.auth();
          db = window.firebase.firestore();
          sdkLoaded = true;
        } catch (err) {
          console.error('Firebase initialization failed:', err);
        }
      }

      return {
        firebaseReady: sdkLoaded && Boolean(db),
        razorpayReady: Boolean(publicCfg.razorpayReady && publicCfg.razorpayKeyId),
        razorpayKeyId: publicCfg.razorpayKeyId || ''
      };
    })();

    return initPromise;
  }

  function isEnabled() {
    return sdkLoaded && Boolean(db);
  }

  function isRazorpayReady() {
    return Boolean(publicCfg.razorpayReady && publicCfg.razorpayKeyId);
  }

  function getPublicConfig() {
    return publicCfg;
  }

  // -------------------- PRODUCTS (FIRESTORE) --------------------
  async function fetchProducts() {
    await ensureInitialized();
    if (!isEnabled()) return { source: 'json', products: null };
    const snap = await db.collection('products').get();
    if (snap.empty) {
      return { source: 'empty_firestore', products: [] };
    }
    const list = [];
    snap.forEach((doc) => {
      const d = doc.data();
      if (d && d.id) list.push(d);
    });
    return { source: 'firestore', products: list };
  }

  async function saveProduct(product) {
    await ensureInitialized();
    if (!isEnabled()) throw new Error('Firebase Firestore is not configured.');
    const clean = JSON.parse(JSON.stringify(product));
    clean.updatedAt = new Date().toISOString();
    await db.collection('products').doc(clean.id).set(clean, { merge: true });
    return clean;
  }

  async function deleteProduct(productId) {
    await ensureInitialized();
    if (!isEnabled()) throw new Error('Firebase Firestore is not configured.');
    await db.collection('products').doc(productId).delete();
  }

  async function seedProductsBatch(productsList, onProgress) {
    await ensureInitialized();
    if (!isEnabled()) throw new Error('Firebase Firestore is not configured.');
    const chunkSize = 400; // Firestore WriteBatch limit is 500
    let written = 0;
    for (let i = 0; i < productsList.length; i += chunkSize) {
      const batch = db.batch();
      const chunk = productsList.slice(i, i + chunkSize);
      for (const item of chunk) {
        const clean = JSON.parse(JSON.stringify(item));
        clean.syncedAt = new Date().toISOString();
        batch.set(db.collection('products').doc(clean.id), clean, { merge: true });
      }
      await batch.commit();
      written += chunk.length;
      if (typeof onProgress === 'function') onProgress(written, productsList.length);
    }
    return written;
  }

  // -------------------- STORE CONFIG (FIRESTORE) --------------------
  async function loadConfig() {
    await ensureInitialized();
    if (!isEnabled()) return null;
    const doc = await db.collection('config').doc('store').get();
    return doc.exists ? doc.data() : null;
  }

  async function saveConfig(cfg) {
    await ensureInitialized();
    if (!isEnabled()) throw new Error('Firebase Firestore is not configured.');
    const clean = JSON.parse(JSON.stringify(cfg));
    clean.updatedAt = new Date().toISOString();
    await db.collection('config').doc('store').set(clean, { merge: true });
    return clean;
  }

  // -------------------- ADMIN AUTHENTICATION --------------------
  async function checkIsAdmin(user) {
    if (!user || !isEnabled()) return false;
    try {
      const tokenRes = await user.getIdTokenResult();
      if (tokenRes?.claims?.admin === true) return true;
    } catch {
      /* check admins/{uid} allowlist document */
    }
    try {
      const adminDoc = await db.collection('admins').doc(user.uid).get();
      return Boolean(adminDoc.exists);
    } catch {
      return false;
    }
  }

  async function signInAdmin(email, password) {
    await ensureInitialized();
    if (!auth) throw new Error('Firebase Authentication is not configured.');
    const cred = await auth.signInWithEmailAndPassword(email, password);
    const allowed = await checkIsAdmin(cred.user);
    if (!allowed) {
      const uid = cred.user?.uid || '';
      await auth.signOut();
      const err = new Error(`Signed-in account (${email}) is not registered as an Admin. Add document admins/${uid} in Firestore.`);
      err.uid = uid;
      throw err;
    }
    return cred.user;
  }

  async function signOut() {
    if (auth) await auth.signOut();
  }

  function onAuthChange(callback) {
    if (!auth) {
      callback(null, false);
      return () => {};
    }
    return auth.onAuthStateChanged(async (user) => {
      if (!user) return callback(null, false);
      const allowed = await checkIsAdmin(user);
      callback(user, allowed);
    });
  }

  // -------------------- ORDERS & PAYMENTS (ADMIN READ) --------------------
  async function listOrders() {
    await ensureInitialized();
    if (!isEnabled()) return [];
    const snap = await db.collection('orders').orderBy('createdAt', 'desc').limit(200).get();
    const out = [];
    snap.forEach((doc) => {
      out.push({ id: doc.id, ...doc.data() });
    });
    return out;
  }

  async function updateOrderStatus(orderRef, status) {
    await ensureInitialized();
    if (!isEnabled()) throw new Error('Firebase Firestore is not configured.');
    await db.collection('orders').doc(orderRef).update({
      status,
      updatedAt: new Date().toISOString()
    });
  }

  async function deleteOrder(orderRef) {
    await ensureInitialized();
    if (!isEnabled()) throw new Error('Firebase Firestore is not configured.');
    await db.collection('orders').doc(orderRef).delete();
  }

  return {
    ensureInitialized,
    isEnabled,
    isRazorpayReady,
    getPublicConfig,
    fetchProducts,
    saveProduct,
    deleteProduct,
    seedProductsBatch,
    loadConfig,
    saveConfig,
    checkIsAdmin,
    signInAdmin,
    signOut,
    onAuthChange,
    listOrders,
    updateOrderStatus,
    deleteOrder
  };
})();
