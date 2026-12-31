// ==========================================================================
// Nofentra — Unified Storefront Data Loader (products.json), Cart, Account & Orders
// Theme: White (#FFFFFF), Surface (#EEF3EF), Primary (#195DEE), Secondary (#5A7DFF), Text (#000000)
// ==========================================================================

window.PDP_CONFIG = {
  brandName: 'nofentra',
  originStory: 'Crafted cookware, forged Brazilian cutlery, and modern kitchen essentials.',
  freeShippingThreshold: 2500,
  deliveryNote: 'Complimentary insured shipping on priced cutlery orders over ₹2,500. Worldwide & HORECA quote inquiries welcome.',
  consultationText: 'Chat with a Nofentra Product Specialist on WhatsApp',
  consultationUrl: 'https://wa.me/917902777500?text=Hello%20Nofentra%20Team%2C%20I%20would%20like%20assistance%20with%20your%20catalog.',
  selectSizePrompt: 'Please select a size',
  sizeGuideTitle: 'Cutlery & Cookware Scale Guide',
  sizeGuideRows: [
    { size: '3" – 5" Blades', ideal: 'Paring, fruit prep, tomato slicing, and serrated steak table knives' },
    { size: '6" – 8" Blades', ideal: 'Everyday chef chopping, boning control, slicing, and bread blades' },
    { size: '14 – 24 cm Cookware', ideal: 'Compact sauté pans, sauce pans, individual casseroles, and everyday fry pans' },
    { size: '26 – 40 cm Cookware', ideal: 'Family-size kadais, dosa tawas, grill pans, woks, and hospitality service' },
    { size: '1.5 L – 5.5 L Cookers', ideal: 'Daily grains, dals, curries, and multi-course batch pressure cooking' },
    { size: '5 L – 49 L Step Bins', ideal: 'Bathroom compact bins (5L–9L), kitchen everyday bins (12L–20L), and 49L family units' }
  ],
  shippingPolicy:
    'Dispatched securely in protective packaging. Complimentary insured delivery on priced orders above ₹2,500. For "Price on request" cookware, commercial HORECA, or bulk orders, submit your cart or contact WhatsApp for an official quote.',
  coupons: {
    BRAZIL10: { code: 'BRAZIL10', percent: 10, minSubtotal: 0, label: '10% Welcome Offer' },
    LAUNCH10: { code: 'LAUNCH10', percent: 10, minSubtotal: 0, label: '10% Launch Cutlery Offer' },
    CHEF15: { code: 'CHEF15', percent: 15, minSubtotal: 5000, label: '15% Suite Offer' }
  }
};

window.PRODUCTS = [];
window.CATALOG_META = { categories: [], heroSlides: [], totalDriveImagesScanned: 0 };
window.NOFENTRA_DEFAULT_CONFIG = JSON.parse(JSON.stringify(window.PDP_CONFIG));
window.NOFENTRA_DEFAULT_PRODUCTS = [];

window.NofentraFormat = {
  price(p) {
    if (typeof p === 'number' && Number.isFinite(p) && p > 0) {
      return `₹${p.toLocaleString('en-IN')}`;
    }
    return 'Price on Request';
  },
  isCatalogueMrp(product) {
    if (!product) return false;
    return Boolean(
      product.sourceCatalogue ||
      (Array.isArray(product.sizeOptions) && product.sizeOptions.some((o) => typeof o.price === 'number' && o.price > 0)) ||
      (Array.isArray(product.variants) && product.variants.some((v) => typeof v.price === 'number' && v.price > 0))
    );
  },
  mrp(p, product = null, priceLabel = '') {
    if (!(typeof p === 'number' && Number.isFinite(p) && p > 0)) return 'Price on Request';
    const prefix = (!product || this.isCatalogueMrp(product)) ? 'MRP ' : '';
    if (priceLabel && /^From\s/i.test(priceLabel)) {
      return `${prefix}${priceLabel}`;
    }
    return `${prefix}₹${p.toLocaleString('en-IN')}`;
  },
  isPriced(p) {
    return typeof p === 'number' && Number.isFinite(p) && p > 0;
  },
  thumb(product) {
    if (!product) return '';
    return product.image || product.thumb || '';
  },
  hdImage(product) {
    if (!product) return '';
    return product.image || product.thumb || '';
  },
  resolveOption(product, size = '', variant = '') {
    if (!product) return { price: null, serialNumber: '', image: '', capacity: '', officialName: '' };
    let price = typeof product.price === 'number' && Number.isFinite(product.price) && product.price > 0 ? product.price : null;
    let serialNumber = (product.serialNumber || '').trim();
    let image = product.image || '';
    let capacity = product.capacity || '';
    let officialName = product.officialName || product.title || '';
    if (size && Array.isArray(product.sizeOptions)) {
      const opt = product.sizeOptions.find((o) => String(o.label || '').toLowerCase() === String(size).toLowerCase());
      if (opt) {
        if (typeof opt.price === 'number' && opt.price > 0) price = opt.price;
        if (opt.sku) serialNumber = opt.sku;
        if (opt.image) image = opt.image;
        if (opt.capacity) capacity = opt.capacity;
        if (opt.officialName) officialName = opt.officialName;
      }
    }
    if (variant && Array.isArray(product.variants)) {
      const v = product.variants.find((x) => String(x.label || '').toLowerCase() === String(variant).toLowerCase());
      if (v) {
        if (typeof v.price === 'number' && v.price > 0) price = v.price;
        if (v.sku) serialNumber = v.sku;
        if (v.image) image = v.image;
        if (v.officialName) officialName = v.officialName;
      }
    }
    return { price, serialNumber, image, capacity, officialName };
  }
};

window.NofentraCatalog = {
  _promise: null,
  _loaded: false,
  source: 'json',
  needsCloudSeed: false,

  async load(forceReload = false) {
    if (this._loaded && !forceReload) return { products: window.PRODUCTS, meta: window.CATALOG_META };
    if (this._promise && !forceReload) return this._promise;

    this._promise = (async () => {
      try {
        const res = await fetch('products.json?v=36');
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const data = await res.json();
        const baseProducts = Array.isArray(data.products) ? data.products : [];
        window.NOFENTRA_DEFAULT_PRODUCTS = JSON.parse(JSON.stringify(baseProducts));
        window.CATALOG_META = {
          categories: Array.isArray(data.categories) ? data.categories : [],
          heroSlides: Array.isArray(data.heroSlides) ? data.heroSlides : [],
          totalDriveImagesScanned: data.totalDriveImagesScanned || 0
        };
        window.PRODUCTS = baseProducts;

        // Connect to Firebase Firestore if configured — merge carefully so stale cloud docs never wipe verified SKUs/MRPs
        if (window.NofentraCloud) {
          const cloudRes = await window.NofentraCloud.fetchProducts();
          if (cloudRes.source === 'firestore' && Array.isArray(cloudRes.products) && cloudRes.products.length) {
            const mergedMap = new Map(baseProducts.map((p) => [p.id, JSON.parse(JSON.stringify(p))]));
            let missingInCloud = 0;
            cloudRes.products.forEach((doc) => {
              if (!doc || !doc.id) return;
              const base = mergedMap.get(doc.id);
              if (!base) {
                mergedMap.set(doc.id, doc);
              } else {
                const next = { ...base, ...doc };
                const isVerifiedPdfBase = Boolean(base.sourceCatalogue);
                const docEditedAfterAudit = Boolean(doc.updatedAt && String(doc.updatedAt) > '2026-12-31T15:30:00Z');
                if (isVerifiedPdfBase && !docEditedAfterAudit) {
                  for (const key of ['officialName', 'title', 'shortTitle', 'serialNumber', 'price', 'priceLabel', 'sizeOptions', 'variants', 'variant', 'variantLabel', 'sizes', 'capacity', 'sourceCatalogue', 'availability']) {
                    if (base[key] !== undefined) next[key] = base[key];
                    else delete next[key];
                  }
                } else {
                  if ((next.price === null || next.price === undefined) && typeof base.price === 'number' && base.price > 0) {
                    next.price = base.price;
                    next.priceLabel = base.priceLabel;
                  }
                  if (!(next.serialNumber || '').trim() && (base.serialNumber || '').trim()) {
                    next.serialNumber = base.serialNumber;
                  }
                  if (!Array.isArray(next.sizeOptions) && Array.isArray(base.sizeOptions)) {
                    next.sizeOptions = base.sizeOptions;
                  }
                  if (!Array.isArray(next.variants) && Array.isArray(base.variants)) {
                    next.variants = base.variants;
                  }
                }
                mergedMap.set(doc.id, next);
              }
            });
            const cloudIds = new Set(cloudRes.products.map((d) => d?.id).filter(Boolean));
            baseProducts.forEach((p) => { if (!cloudIds.has(p.id)) missingInCloud += 1; });
            window.PRODUCTS = [...mergedMap.values()];
            this.source = 'firestore';
            this.needsCloudSeed = missingInCloud > 0;
          } else if (cloudRes.source === 'empty_firestore') {
            this.source = 'json';
            this.needsCloudSeed = true;
          } else {
            window.NofentraStore.applySavedOverrides();
          }

          const cloudCfg = await window.NofentraCloud.loadConfig();
          if (cloudCfg && typeof cloudCfg === 'object') {
            const defaultCoupons = { ...window.PDP_CONFIG.coupons };
            Object.assign(window.PDP_CONFIG, cloudCfg);
            if (cloudCfg.coupons) {
              window.PDP_CONFIG.coupons = { ...defaultCoupons, ...cloudCfg.coupons };
            }
          }
        } else {
          window.NofentraStore.applySavedOverrides();
        }
        this._loaded = true;
      } catch (err) {
        console.error('Failed to load catalog:', err);
      }
      return { products: window.PRODUCTS, meta: window.CATALOG_META };
    })();

    return this._promise;
  }
};

window.NofentraStore = {
  CATALOG_KEY: 'nofentra_catalog_v4',
  CONFIG_KEY: 'nofentra_config_v1',

  init() {
    if (window.NofentraCloud?.isEnabled()) return;
    try {
      const savedCfg = localStorage.getItem(this.CONFIG_KEY);
      if (savedCfg) {
        const parsed = JSON.parse(savedCfg);
        if (parsed && typeof parsed === 'object') {
          const defaultCoupons = { ...window.PDP_CONFIG.coupons };
          Object.assign(window.PDP_CONFIG, parsed);
          if (parsed.coupons) {
            window.PDP_CONFIG.coupons = { ...defaultCoupons, ...parsed.coupons };
          }
        }
      }
    } catch {
      /* ignore corrupt config storage */
    }
  },

  applySavedOverrides() {
    if (window.NofentraCatalog?.source === 'firestore') return;
    try {
      const savedCat = localStorage.getItem(this.CATALOG_KEY);
      if (savedCat) {
        const list = JSON.parse(savedCat);
        if (Array.isArray(list) && list.length) {
          window.PRODUCTS = list;
        }
      }
    } catch {
      /* ignore corrupt catalog override */
    }
  },

  async saveProduct(product) {
    const list = [...(window.PRODUCTS || [])];
    const idx = list.findIndex((x) => x.id === product.id);
    if (idx >= 0) list[idx] = product;
    else list.unshift(product);
    window.PRODUCTS = list;

    if (window.NofentraCloud?.isEnabled()) {
      await window.NofentraCloud.saveProduct(product);
      window.NofentraCatalog.source = 'firestore';
    } else {
      localStorage.setItem(this.CATALOG_KEY, JSON.stringify(list));
    }
    return product;
  },

  async deleteProduct(productId) {
    const list = (window.PRODUCTS || []).filter((x) => x.id !== productId);
    window.PRODUCTS = list;

    if (window.NofentraCloud?.isEnabled()) {
      await window.NofentraCloud.deleteProduct(productId);
    } else {
      localStorage.setItem(this.CATALOG_KEY, JSON.stringify(list));
    }
    return list;
  },

  saveCatalog(list) {
    if (!Array.isArray(list)) return;
    window.PRODUCTS = list;
    if (!window.NofentraCloud?.isEnabled()) {
      localStorage.setItem(this.CATALOG_KEY, JSON.stringify(list));
    }
  },

  resetCatalog() {
    localStorage.removeItem(this.CATALOG_KEY);
    window.PRODUCTS = JSON.parse(JSON.stringify(window.NOFENTRA_DEFAULT_PRODUCTS));
    return window.PRODUCTS;
  },

  async saveConfig(next) {
    Object.assign(window.PDP_CONFIG, next);
    if (window.NofentraCloud?.isEnabled()) {
      await window.NofentraCloud.saveConfig(window.PDP_CONFIG);
    } else {
      localStorage.setItem(this.CONFIG_KEY, JSON.stringify(window.PDP_CONFIG));
    }
    return window.PDP_CONFIG;
  },

  resetConfig() {
    localStorage.removeItem(this.CONFIG_KEY);
    window.PDP_CONFIG = JSON.parse(JSON.stringify(window.NOFENTRA_DEFAULT_CONFIG));
    return window.PDP_CONFIG;
  }
};

window.NofentraStore.init();

window.NofentraOrders = {
  KEY: 'nofentra_orders_v1',

  _seed() {
    return [
      {
        ref: 'NOF-841920',
        createdAt: new Date(Date.now() - 86400000 * 2).toISOString(),
        name: 'Arjun Menon',
        phone: '+91 98470 42118',
        address: 'Panampilly Nagar, Kochi, Kerala (682036)',
        payment: 'UPI',
        status: 'Engraving',
        total: 14990,
        items: [{ id: 'knife-century-block', title: 'Century Chef Block', variant: 'Obsidian Polycarbonate', size: '8" Chef', engraving: 'Chef Arjun', qty: 1, price: 14990 }]
      }
    ];
  },

  list() {
    try {
      const raw = localStorage.getItem(this.KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) return parsed;
      }
      const seeded = this._seed();
      localStorage.setItem(this.KEY, JSON.stringify(seeded));
      return seeded;
    } catch {
      return [];
    }
  },

  save(orders) {
    localStorage.setItem(this.KEY, JSON.stringify(orders || []));
  },

  record({ ref, name, phone, address, payment, status, razorpayPaymentId = '', items, totals }) {
    const orders = this.list();
    orders.unshift({
      ref,
      createdAt: new Date().toISOString(),
      name,
      phone,
      address,
      payment,
      status: status || (totals?.hasQuoteItems ? 'Quote Requested' : 'Pending'),
      razorpayPaymentId,
      total: totals?.total || 0,
      hasQuoteItems: Boolean(totals?.hasQuoteItems),
      items: (items || []).map((i) => ({
        id: i.id,
        title: i.title,
        variant: i.variant || '',
        size: i.size || '',
        engraving: i.engraving || '',
        qty: i.qty || 1,
        price: i.price ?? null
      }))
    });
    this.save(orders);
    return orders;
  },

  updateStatus(ref, status) {
    const orders = this.list().map((o) => (o.ref === ref ? { ...o, status } : o));
    this.save(orders);
    return orders;
  },

  remove(ref) {
    const orders = this.list().filter((o) => o.ref !== ref);
    this.save(orders);
    return orders;
  }
};

window.NofentraAccount = {
  PROFILE_KEY: 'nofentra_profile_v1',
  WISHLIST_KEY: 'nofentra_wishlist_v1',

  getProfile() {
    try {
      return JSON.parse(localStorage.getItem(this.PROFILE_KEY) || '{}') || {};
    } catch {
      return {};
    }
  },

  saveProfile(profile) {
    localStorage.setItem(this.PROFILE_KEY, JSON.stringify(profile || {}));
    return profile;
  },

  getWishlist() {
    try {
      const list = JSON.parse(localStorage.getItem(this.WISHLIST_KEY) || '[]');
      return Array.isArray(list) ? list : [];
    } catch {
      return [];
    }
  },

  toggleWishlist(id) {
    const set = new Set(this.getWishlist());
    if (set.has(id)) set.delete(id);
    else set.add(id);
    const arr = [...set];
    localStorage.setItem(this.WISHLIST_KEY, JSON.stringify(arr));
    return arr;
  }
};

window.NofentraCart = {
  KEY: 'nofentra_cart_v4',
  COUPON_KEY: 'nofentra_coupon_v1',
  ENGRAVING_KEY: 'nofentra_engraving_v1',

  get() {
    try {
      const byId = new Map(window.PRODUCTS.map((p) => [p.id, p]));
      const raw = localStorage.getItem(this.KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      if (!Array.isArray(parsed)) return [];
      // When products haven't loaded yet keep stored items; once loaded sync prices cleanly
      if (!byId.size) return parsed;
      return parsed
        .filter((item) => byId.has(item.id))
        .map((item) => {
          const prod = byId.get(item.id);
          const resolved = window.NofentraFormat.resolveOption(prod, item.size || '', item.variant || '');
          return { ...item, price: resolved.price, serialNumber: resolved.serialNumber || item.serialNumber || '' };
        });
    } catch {
      return [];
    }
  },

  save(items) {
    localStorage.setItem(this.KEY, JSON.stringify(items));
  },

  add({ product, variant = '', size = '', engraving = '' }) {
    const items = this.get();
    const isKnife = product.category === 'knives-tools';
    const cleanEngraving = isKnife ? (engraving || this.getSavedEngraving() || '').trim() : '';
    const key = `${product.id}::${variant}::${size}::${cleanEngraving}`;
    const existing = items.find((i) => i.key === key);
    if (existing) {
      existing.qty = (existing.qty || 1) + 1;
    } else {
      const resolved = window.NofentraFormat.resolveOption(product, size, variant);
      const variantImg = product.variants?.find((v) => v.label === variant)?.image;
      items.push({
        key,
        id: product.id,
        title: product.shortTitle || product.title,
        series: product.series || product.subcategory,
        image: resolved.image || product.thumb || variantImg || product.image,
        variant,
        size,
        serialNumber: resolved.serialNumber,
        engraving: cleanEngraving,
        price: resolved.price,
        qty: 1
      });
    }
    this.save(items);
    return items;
  },

  remove(key) {
    const items = this.get().filter((i) => i.key !== key);
    this.save(items);
    return items;
  },

  updateQty(key, delta) {
    const items = this.get()
      .map((i) => (i.key === key ? { ...i, qty: (i.qty || 1) + delta } : i))
      .filter((i) => (i.qty || 0) > 0);
    this.save(items);
    return items;
  },

  clear() {
    this.save([]);
    return [];
  },

  subtotal() {
    return this.get().reduce((sum, i) => sum + ((typeof i.price === 'number' ? i.price : 0) * (i.qty || 1)), 0);
  },

  getSavedEngraving() {
    return localStorage.getItem(this.ENGRAVING_KEY) || '';
  },

  setSavedEngraving(text) {
    const clean = (text || '').trim().slice(0, 18);
    if (clean) localStorage.setItem(this.ENGRAVING_KEY, clean);
    else localStorage.removeItem(this.ENGRAVING_KEY);
    return clean;
  },

  getCoupon() {
    const code = (localStorage.getItem(this.COUPON_KEY) || '').toUpperCase().trim();
    return window.PDP_CONFIG?.coupons?.[code] || null;
  },

  applyCoupon(rawCode) {
    const code = (rawCode || '').toUpperCase().trim();
    if (!code) {
      localStorage.removeItem(this.COUPON_KEY);
      return { ok: true, message: '' };
    }
    const cfg = window.PDP_CONFIG?.coupons?.[code];
    if (!cfg) return { ok: false, message: 'Invalid code. Try LAUNCH10, BRAZIL10, or CHEF15.' };
    const sub = this.subtotal();
    if (cfg.minSubtotal && sub < cfg.minSubtotal) {
      return { ok: false, message: `${code} applies to priced subtotal of ₹${cfg.minSubtotal.toLocaleString('en-IN')}+.` };
    }
    localStorage.setItem(this.COUPON_KEY, code);
    return { ok: true, coupon: cfg, message: `${code} applied (${cfg.percent}% off priced items)` };
  },

  totals() {
    const items = this.get();
    const pricedItems = items.filter((i) => typeof i.price === 'number' && i.price > 0);
    const quoteItems = items.filter((i) => !(typeof i.price === 'number' && i.price > 0));
    const sub = pricedItems.reduce((sum, i) => sum + i.price * (i.qty || 1), 0);
    const c = this.getCoupon();
    let discount = 0;
    if (c && (!c.minSubtotal || sub >= c.minSubtotal) && sub > 0) {
      discount = Math.round((sub * c.percent) / 100);
    }
    const afterDiscount = Math.max(0, sub - discount);
    const threshold = window.PDP_CONFIG?.freeShippingThreshold || 2500;
    const shipping = afterDiscount === 0 || afterDiscount >= threshold ? 0 : 199;
    return {
      subtotal: sub,
      discount,
      coupon: discount > 0 ? c : null,
      shipping,
      total: afterDiscount + shipping,
      freeRemaining: Math.max(0, threshold - afterDiscount),
      threshold,
      pricedCount: pricedItems.reduce((s, i) => s + (i.qty || 1), 0),
      quoteCount: quoteItems.reduce((s, i) => s + (i.qty || 1), 0),
      hasQuoteItems: quoteItems.length > 0,
      hasPricedItems: pricedItems.length > 0
    };
  }
};
