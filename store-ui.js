// ==========================================================================
// Nofentra — Shared Storefront UI (Mega-Menu, Live Search, Cart, Account & Checkout)
// Zero external dependencies; clean Manrope + White/Blue Nofentra design system
// ==========================================================================

window.NofentraUI = (() => {
  const escHtml = (str) => String(str || '').replace(/[&<>"']/g, (c) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[c]));

  function formatPrice(p) {
    return window.NofentraFormat.price(p);
  }

  function openOverlay(el) {
    if (!el) return;
    el.classList.add('is-open');
    el.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeOverlay(el) {
    if (!el) return;
    el.classList.remove('is-open');
    el.setAttribute('aria-hidden', 'true');
    if (!document.querySelector('.drawer-overlay.is-open, .modal-overlay.is-open')) {
      document.body.style.overflow = '';
    }
  }

  function closeAll() {
    document.querySelectorAll('.drawer-overlay.is-open, .modal-overlay.is-open').forEach(closeOverlay);
  }

  function buildProductCard(p) {
    const thumbSrc = window.NofentraFormat.hdImage(p);
    const secondThumb = (Array.isArray(p.gallery) && p.gallery[1]) ? p.gallery[1] : '';
    const isPriced = window.NofentraFormat.isPriced(p.price);
    const wishSet = new Set(window.NofentraAccount.getWishlist());
    const inWish = wishSet.has(p.id);
    const variantList = Array.isArray(p.variants) && p.variants.length ? p.variants : null;
    const variantColorMap = {
      'forest green': '#227B3D',
      'crimson red': '#9E2121',
      'cobalt blue': '#202E62',
      'sand cream': '#E3D1B0',
      'sea blue': '#9DC0D3',
      'charcoal grey': '#545353',
      'charcoal black': '#33332E',
      'sage green': '#89A2A8',
      'blue': '#3B82F6',
      'red': '#C12733',
      'green': '#15803D',
      'grey': '#64748B',
      'black': '#111827',
      'white': '#E5E7EB',
      'yellow': '#CA8A04',
      'brown': '#78350F'
    };
    const singleVariantText = (!variantList && p.variant) ? String(p.variant).trim() : '';
    const singleVarHex = singleVariantText ? (variantColorMap[singleVariantText.replace(/^Handle:\s*/i, '').toLowerCase()] || '#195DEE') : '#195DEE';
    const colourMeta = variantList
      ? `<div class="card-swatches">${variantList.slice(0, 3).map((v) => `<span class="card-swatch" style="background:${escHtml(v.color)};" title="${escHtml(v.label)}"></span>`).join('')}<span class="card-swatch-label">${variantList.length} ${variantList.length === 1 ? 'colour' : 'colours'}</span></div>`
      : (singleVariantText
          ? `<div class="card-swatches"><span class="card-swatch" style="background:${singleVarHex};" title="${escHtml(singleVariantText)}"></span><span class="card-swatch-label">${escHtml(singleVariantText)}</span></div>`
          : `<div class="card-swatches"><span class="card-swatch" style="background:#195DEE;"></span><span class="card-swatch-label">Signature</span></div>`);
    const catTagMap = {
      'cookware': 'COOKWARE',
      'knives-tools': 'KNIVES & TOOLS',
      'pressure-cookers': 'PRESSURE COOKER',
      'home-organisation': 'STEP BIN',
      'hospitality-horeca': 'HORECA'
    };
    const catTag = catTagMap[p.category] || (p.subcategory || 'COLLECTION').toUpperCase();
    const sizeBits = Array.isArray(p.sizes) && p.sizes.length ? p.sizes.slice(0, 2) : [];
    if (p.capacity && !sizeBits.some((s) => s.toLowerCase() === String(p.capacity).toLowerCase())) {
      sizeBits.push(p.capacity);
    }
    const specLine = [p.series ? `Nofentra ${p.series.replace(/^The\s+/i, '')}` : '', sizeBits.join(' • ')].filter(Boolean).join(' • ');
    const skuLine = (p.serialNumber || '').trim()
      ? `<div class="product-sku-line">SKU: <strong>${escHtml(p.serialNumber.trim())}</strong>${Array.isArray(p.sizeOptions) && p.sizeOptions.length > 1 ? ` <span>(${p.sizeOptions.length} sizes)</span>` : ''}</div>`
      : '';
    const cardPriceText = (isPriced && Array.isArray(p.sizeOptions) && p.sizeOptions.length > 1 && p.priceLabel && /^From\s/i.test(p.priceLabel))
      ? window.NofentraFormat.mrp(p.price, p, p.priceLabel)
      : window.NofentraFormat.mrp(p.price, p);
    const pillLabel = p.featured ? 'BEST SELLER' : (p.badge || p.subcategory || 'NOFENTRA');

    const card = document.createElement('article');
    card.className = 'product-card';
    card.innerHTML = `
      <div class="product-media is-studio">
        <button class="wish-trigger ${inWish ? 'is-active' : ''}" type="button" data-wish="${escHtml(p.id)}" aria-label="${inWish ? 'Remove from saved' : 'Save item'}">
          <svg viewBox="0 0 24 24" fill="${inWish ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="1.8"><path d="M12 21s-7-4.5-9.5-8.5C.6 9.4 2.2 5 6.3 5c2.2 0 3.7 1.2 4.7 2.6C12 6.2 13.5 5 15.7 5 19.8 5 21.4 9.4 19.5 12.5 17 16.5 12 21 12 21z"/></svg>
        </button>
        <a href="product.html?id=${encodeURIComponent(p.id)}" aria-label="View ${escHtml(p.shortTitle || p.title)}">
          <img class="img-primary" src="${escHtml(thumbSrc)}" alt="${escHtml(p.shortTitle || p.title)}" loading="lazy" decoding="async">
        </a>
      </div>
      <div class="product-body">
        <div class="product-meta-top">
          <span class="product-series">${escHtml(catTag)}</span>
          ${colourMeta}
        </div>
        <h3 class="product-title"><a href="product.html?id=${encodeURIComponent(p.id)}">${escHtml(p.shortTitle || p.title)}</a></h3>
        <p class="product-spec">${escHtml(specLine || 'Nofentra Signature Culinary Collection')}</p>
        ${skuLine}
        <div class="product-price-row">
          <span class="product-price ${isPriced ? '' : 'is-quote'}">${escHtml(cardPriceText)}</span>
        </div>
        <div class="product-launch-row">
          <span class="launch-badge">${escHtml(pillLabel)}</span>
        </div>
        <div class="product-card-actions">
          <button class="btn-quick-view" type="button" data-qv="${escHtml(p.id)}">QUICK VIEW</button>
          <button class="atc-pill" type="button" data-add="${escHtml(p.id)}" title="${isPriced ? 'Add to Cart' : 'Add to Quote Bag'}" aria-label="${isPriced ? 'Add to Cart' : 'Add to Quote Bag'}">+</button>
        </div>
      </div>
    `;

    if (secondThumb && secondThumb !== thumbSrc) {
      const link = card.querySelector('.product-media a');
      const loadHover = () => {
        if (!link || link.querySelector('.img-secondary')) return;
        const secEl = document.createElement('img');
        secEl.className = 'img-secondary';
        secEl.src = secondThumb;
        secEl.alt = `${p.shortTitle || p.title} alternate view`;
        secEl.decoding = 'async';
        link.appendChild(secEl);
      };
      card.addEventListener('pointerenter', loadHover, { once: true });
      card.addEventListener('focusin', loadHover, { once: true });
    }

    card.querySelector('[data-add]')?.addEventListener('click', () => addToCart(p.id));
    card.querySelector('[data-qv]')?.addEventListener('click', () => openQuickView(p.id));
    card.querySelector('[data-wish]')?.addEventListener('click', (e) => {
      const btn = e.currentTarget;
      const arr = window.NofentraAccount.toggleWishlist(p.id);
      const active = arr.includes(p.id);
      btn.classList.toggle('is-active', active);
      const svg = btn.querySelector('svg');
      if (svg) svg.setAttribute('fill', active ? 'currentColor' : 'none');
      renderAccountDrawer();
    });
    return card;
  }

  function injectSharedChrome() {
    if (document.getElementById('nofentraSharedShell')) return;

    const cats = window.CATALOG_META?.categories || [];
    const navHtml = cats.map((cat) => {
      const links = (cat.subcategories || []).map((sub) =>
        `<a class="mega-sub-link" href="category.html?cat=${encodeURIComponent(cat.id)}&sub=${encodeURIComponent(sub)}">${escHtml(sub)}</a>`
      ).join('');
      return `
        <div class="nav-drop-item">
          <a class="nav-trigger" href="category.html?cat=${encodeURIComponent(cat.id)}">
            <span>${escHtml(cat.shortName || cat.name)}</span>
            <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4 6l4 4 4-4"/></svg>
          </a>
          <div class="mega-panel" role="region" aria-label="${escHtml(cat.name)} menu">
            <div class="mega-inner">
              <div class="mega-links-col">
                <div class="mega-head-row">
                  <strong>${escHtml(cat.name)}</strong>
                  <a href="category.html?cat=${encodeURIComponent(cat.id)}" class="mega-view-all">View All →</a>
                </div>
                <p class="mega-desc">${escHtml(cat.tagline || '')}</p>
                <div class="mega-sub-grid">${links}</div>
              </div>
              <a class="mega-feature-card" href="category.html?cat=${encodeURIComponent(cat.id)}">
                <img src="${escHtml(cat.heroImage || 'assets/images/knives-range.webp')}" alt="${escHtml(cat.name)}" loading="lazy">
                <span>Explore ${escHtml(cat.shortName || cat.name)} →</span>
              </a>
            </div>
          </div>
        </div>
      `;
    }).join('');

    const headerMount = document.getElementById('siteChromeMount');
    if (headerMount) {
      headerMount.innerHTML = `
        <div id="nofentraSharedShell">
          <div class="utility-bar">
            <div class="wrap utility-inner">
              <span class="utility-welcome">Welcome to Nofentra — Precision Kitchenware &amp; Forged Cutlery</span>
              <div class="utility-links">
                <a href="category.html?cat=hospitality-horeca">Hospitality &amp; HORECA</a>
                <a href="category.html">All Categories</a>
                <a href="https://wa.me/917902777500" target="_blank" rel="noopener">Support</a>
              </div>
            </div>
          </div>
          <div class="top-shell">
            <header class="site-header">
              <div class="wrap nav">
                <div class="nav-left">
                  <button class="mobile-menu-btn" id="mobileMenuBtn" type="button" aria-label="Open menu">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><line x1="3" y1="7" x2="21" y2="7"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="17" x2="21" y2="17"/></svg>
                  </button>
                  <a class="brand-logo" href="index.html" aria-label="Nofentra Home">
                    <img class="brand-logo-img" src="assets/images/nofentra-logo.png?v=21" alt="nofentra — Premium Kitchenware" width="136" height="67">
                  </a>
                </div>

                <nav class="nav-links" aria-label="Main Categories">
                  ${navHtml}
                </nav>

                <div class="nav-actions">
                  <button class="icon-circle" id="openGlobalSearchBtn" type="button" aria-label="Search store">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/></svg>
                  </button>
                  <button class="icon-circle" id="openAccountBtn" type="button" aria-label="Account & Wishlist">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
                  </button>
                  <button class="cart-btn" id="openBagBtn" type="button" aria-label="Open shopping cart">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M6 8h12l1 12H5L6 8z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/></svg>
                    <span class="cart-label">Cart</span>
                    <span class="cart-count" id="bagCount">0</span>
                  </button>
                </div>
              </div>
            </header>
            <div class="announce-bar">
              Offer • Code <strong>LAUNCH10</strong> or <strong>BRAZIL10</strong> for 10% Off Priced Cutlery &nbsp;•&nbsp; Complimentary Insured Delivery Over ₹2,500
            </div>
          </div>
        </div>
      `;
    }

    // Shared Footer Mount (optional when page includes <div id="siteFooterMount"></div>)
    const footerMount = document.getElementById('siteFooterMount');
    if (footerMount) {
      footerMount.innerHTML = `
        <footer class="site-footer" id="footer">
          <div class="wrap">
            <div class="footer-grid">
              <div class="footer-col">
                <a class="footer-logo-badge" href="index.html" aria-label="Nofentra Back to Top">
                  <img class="brand-logo-img" src="assets/images/nofentra-logo.png?v=21" alt="nofentra — Premium Kitchenware" width="136" height="67" loading="lazy">
                </a>
                <p style="margin-top:14px;font-size:13.5px;max-width:300px;">Complete kitchenware, pressure cookers, forged blades, stainless step bins, and HORECA commercial cookware.</p>
                <p style="margin-top:10px;font-size:12.5px;color:var(--text-muted);line-height:1.5;max-width:300px;">
                  PKS Tower, NH 66 Bypass, Service Road, Ramanattukara, Kozhikode, Kerala - 673633<br>
                  <a href="tel:+917902777500">+91 79027 77500</a> &bull; <a href="mailto:md@almaedha.com">md@almaedha.com</a>
                </p>
                <div class="social-row">
                  <a class="social-icon" href="https://www.instagram.com/nofentra?fqnt=MXFmOWtjcXk5bWFrYQ==" target="_blank" rel="noopener" aria-label="Instagram">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor"/></svg>
                  </a>
                  <a class="social-icon" href="https://www.facebook.com/share/1FuVWCeNst/" target="_blank" rel="noopener" aria-label="Facebook">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M15 3h-3a5 5 0 0 0-5 5v3H4v4h3v6h4v-6h3.2l.8-4H11V8a1 1 0 0 1 1-1h3z"/></svg>
                  </a>
                  <a class="social-icon" href="https://youtube.com" target="_blank" rel="noopener" aria-label="YouTube">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="2" y="5" width="20" height="14" rx="4"/><polygon points="10,9 16,12 10,15" fill="currentColor"/></svg>
                  </a>
                  <a class="social-icon" href="https://wa.me/917902777500" target="_blank" rel="noopener" aria-label="WhatsApp">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M21 15a4 4 0 0 1-4 4H8l-5 3V7a4 4 0 0 1 4-4h10a4 4 0 0 1 4 4v8z"/></svg>
                  </a>
                </div>
              </div>

              <div class="footer-col">
                <h4>Categories</h4>
                <ul>
                  ${cats.map((c) => `<li><a href="category.html?cat=${encodeURIComponent(c.id)}">${escHtml(c.name)}</a></li>`).join('')}
                </ul>
              </div>

              <div class="footer-col">
                <h4>Featured Series</h4>
                <ul>
                  <li><a href="category.html?cat=cookware&sub=Bestow">Bestow Cast Iron</a></li>
                  <li><a href="category.html?cat=cookware&sub=Heritage%20Iron%20Alloy">Heritage Iron Alloy</a></li>
                  <li><a href="category.html?cat=cookware&sub=Aeion">Aeion Tri-Ply Steel</a></li>
                  <li><a href="category.html?cat=cookware&sub=Velo">Velo Cold-Forged</a></li>
                  <li><a href="category.html?cat=knives-tools&sub=Profissional%20Master">Profissional Master</a></li>
                </ul>
              </div>

              <div class="footer-col">
                <h4>Policies &amp; Support</h4>
                <ul>
                  <li><a href="privacy-policy.html">Privacy Policy</a></li>
                  <li><a href="terms-and-conditions.html">Terms &amp; Conditions</a></li>
                  <li><a href="refund-policy.html">Refund &amp; Cancellation Policy</a></li>
                  <li><a href="contact-us.html">Contact Us</a></li>
                  <li><a href="https://wa.me/917902777500" target="_blank" rel="noopener">WhatsApp Support</a></li>
                  <li><a href="admin.html">Store Admin Console</a></li>
                </ul>
              </div>

              <div class="footer-col">
                <h4>Nofentra Dispatch</h4>
                <p style="font-size:13px;">Receive updates on new collections and 10% welcome savings on priced cutlery (<strong>BRAZIL10</strong>).</p>
                <form class="footer-news" id="newsletterForm">
                  <input type="email" id="newsletterEmail" placeholder="Email address" required>
                  <button type="submit">Join</button>
                </form>
              </div>
            </div>

            <div class="footer-bottom">
              <div class="footer-bottom-meta">
                <span>© 2027 Nofentra — Premium Kitchenware. All rights reserved.</span>
                <nav class="footer-legal-links" aria-label="Legal and policy pages">
                  <a href="privacy-policy.html">Privacy Policy</a>
                  <span aria-hidden="true">•</span>
                  <a href="terms-and-conditions.html">Terms &amp; Conditions</a>
                  <span aria-hidden="true">•</span>
                  <a href="refund-policy.html">Refund &amp; Cancellation Policy</a>
                  <span aria-hidden="true">•</span>
                  <a href="contact-us.html">Contact Us</a>
                </nav>
              </div>
              <div class="pay-badges">
                <span class="pay-badge">UPI QR</span>
                <span class="pay-badge">RAZORPAY</span>
                <span class="pay-badge">UPI</span>
                <span class="pay-badge">VISA</span>
                <span class="pay-badge">MASTERCARD</span>
                <span class="pay-badge">COD</span>
              </div>
            </div>
          </div>
        </footer>
      `;
    }

    // Shared Interactive Modals & Drawers
    const overlaysRoot = document.createElement('div');
    overlaysRoot.id = 'nofentraSharedModals';
    overlaysRoot.innerHTML = `
      <!-- Mobile Navigation Drawer -->
      <div class="drawer-overlay" id="mobileNavDrawer" aria-hidden="true">
        <div class="drawer-panel">
          <div class="modal-head">
            <img class="brand-logo-img" style="height:34px;" src="assets/images/nofentra-logo.png?v=21" alt="nofentra">
            <button class="close-circle" id="closeMobileNavBtn" type="button" aria-label="Close menu">×</button>
          </div>
          <div class="mob-acc-list">
            ${cats.map((c) => `
              <details class="mob-cat-details">
                <summary>${escHtml(c.name)} <span>(${(window.PRODUCTS || []).filter((p) => p.category === c.id).length})</span></summary>
                <div class="mob-sub-links">
                  <a href="category.html?cat=${encodeURIComponent(c.id)}"><strong>View All ${escHtml(c.shortName)} →</strong></a>
                  ${(c.subcategories || []).map((s) => `<a href="category.html?cat=${encodeURIComponent(c.id)}&sub=${encodeURIComponent(s)}">${escHtml(s)}</a>`).join('')}
                </div>
              </details>
            `).join('')}
            <a class="mob-direct-link" href="category.html">Browse Full Catalog (${(window.PRODUCTS || []).length} Products)</a>
          </div>
        </div>
      </div>

      <!-- Global Live Search Modal -->
      <div class="modal-overlay" id="globalSearchModal" aria-hidden="true">
        <div class="modal-box modal-search-box">
          <div class="modal-head">
            <h3>Search Nofentra Store</h3>
            <button class="close-circle" id="closeSearchBtn" type="button" aria-label="Close search">×</button>
          </div>
          <div class="search-bar-row">
            <input class="field-input search-big-input" id="globalSearchInput" type="search" placeholder="Search cookware, knives, Aeion, Bestow, step bins, model codes...">
            <a class="btn-primary" id="globalSearchGoBtn" href="category.html">View All</a>
          </div>
          <div class="search-quick-tags">
            <span>Popular:</span>
            ${['Bestow', 'Heritage', 'Aeion', 'Velo', 'Century', 'Pressure Cooker', 'Step Bin', 'HORECA', 'Softta'].map((tag) =>
              `<button type="button" class="quick-tag" data-search-tag="${tag}">${tag}</button>`
            ).join('')}
          </div>
          <div class="global-search-results" id="globalSearchResults"></div>
        </div>
      </div>

      <!-- Customer Account & Saved Items Drawer -->
      <div class="drawer-overlay" id="accountDrawer" aria-hidden="true">
        <div class="drawer-panel">
          <div class="modal-head">
            <h3>Account &amp; Saved</h3>
            <button class="close-circle" id="closeAccountBtn" type="button" aria-label="Close account">×</button>
          </div>
          <div id="accountContent" class="account-scroll"></div>
        </div>
      </div>

      <!-- Slide-in Cart & Quote Bag Drawer -->
      <div class="drawer-overlay" id="bagDrawer" aria-hidden="true">
        <div class="drawer-panel">
          <div class="modal-head">
            <h3>Your Bag</h3>
            <button class="close-circle" id="closeBagBtn" type="button" aria-label="Close bag">×</button>
          </div>

          <div class="ship-bar-wrap">
            <span id="shippingMsg" style="font-weight:500;color:var(--text);">Add ₹2,500 in priced items for complimentary shipping</span>
            <div class="ship-bar"><span id="shippingFill"></span></div>
          </div>

          <div class="bag-list" id="bagItems"></div>

          <div class="bag-footer">
            <div class="promo-chips" aria-label="Available promo codes">
              <button class="promo-chip" type="button" data-promo-chip="LAUNCH10">LAUNCH10 • 10% Off</button>
              <button class="promo-chip" type="button" data-promo-chip="BRAZIL10">BRAZIL10 • 10% Off</button>
              <button class="promo-chip" type="button" data-promo-chip="CHEF15">CHEF15 • 15% Off ₹5k+</button>
            </div>
            <div class="coupon-row">
              <input id="couponInput" type="text" placeholder="Promo code (priced items)">
              <button id="applyCouponBtn" type="button">Apply</button>
            </div>
            <div id="couponFeedback" style="font-size:12px;color:var(--primary);margin-bottom:4px;"></div>
            <div class="total-line"><span>Priced Subtotal</span><span id="bagSubtotal">₹0</span></div>
            <div class="total-line" id="bagQuoteLine" style="display:none;"><span>Quote Items ("Price on request")</span><strong id="bagQuoteCount" style="color:var(--primary);">0</strong></div>
            <div class="total-line" id="discountRow" style="display:none;"><span>Discount</span><span id="bagDiscount">-₹0</span></div>
            <div class="total-line"><span>Shipping</span><span id="bagShipCost">Free</span></div>
            <div class="total-line grand"><span>Payable Total</span><span id="bagTotal">₹0</span></div>
            <button class="btn-primary" style="width:100%;margin-top:8px;" id="openCheckoutBtn" type="button">Proceed to Checkout / Request Quote</button>
          </div>
        </div>
      </div>

      <!-- Quick View Modal -->
      <div class="modal-overlay" id="quickViewModal" aria-hidden="true">
        <div class="modal-box">
          <div class="modal-head" style="justify-content:flex-end;">
            <button class="close-circle" id="closeQvBtn" type="button" aria-label="Close quick view">×</button>
          </div>
          <div id="qvContent" style="margin-top:10px;"></div>
        </div>
      </div>

      <!-- One-Page Guest Checkout & Quote Request Modal -->
      <div class="modal-overlay" id="checkoutModal" aria-hidden="true">
        <div class="modal-box">
          <div class="modal-head">
            <h3 id="coTitle">Express Checkout &amp; Quote Request</h3>
            <button class="close-circle" id="closeCheckoutBtn" type="button" aria-label="Close checkout">×</button>
          </div>

          <form id="checkoutForm" class="checkout-grid">
            <div style="display:grid;gap:11px;">
              <input class="field-input" id="coName" type="text" placeholder="Full Name" autocomplete="name" required>
              <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;">
                <input class="field-input" id="coPhone" type="tel" placeholder="Mobile / WhatsApp" autocomplete="tel" required>
                <input class="field-input" id="coPin" type="text" placeholder="PIN / Postal Code" autocomplete="postal-code" required>
              </div>
              <input class="field-input" id="coEmail" type="email" placeholder="Email Address (optional — for payment receipt)" autocomplete="email">
              <input class="field-input" id="coAddress" type="text" placeholder="Street Address, City &amp; State" autocomplete="street-address" required>

              <div class="pay-tabs" role="group" aria-label="Payment or inquiry method">
                <button class="pay-tab" id="coOnlinePayTab" type="button" aria-pressed="true" data-pay="UPIQR"><span id="coOnlineTabTitle">Scan &amp; Pay (UPI QR)</span><small id="coOnlineTabSub">AL MAEDHA ENTERPRISES</small></button>
                <button class="pay-tab" type="button" aria-pressed="false" data-pay="COD"><span>Cash on Delivery</span><small>Pay on Delivery</small></button>
                <button class="pay-tab" type="button" aria-pressed="false" data-pay="Quote"><span>Request Quote</span><small>Custom / B2B Inquiry</small></button>
              </div>
              <div class="co-upi-box" id="coUpiQrBox" hidden>
                <div class="co-upi-head">
                  <div>
                    <span class="co-upi-badge">Temporary UPI QR • Scan &amp; Pay</span>
                    <strong class="co-upi-merchant">AL MAEDHA ENTERPRISES</strong>
                  </div>
                  <strong class="co-upi-amount" id="coUpiAmount">₹0</strong>
                </div>
                <div class="co-upi-body">
                  <div class="co-upi-qr-wrap">
                    <img src="assets/images/upi-al-maedha-qr.jpg?v=38" alt="UPI QR Scanner for AL MAEDHA ENTERPRISES" width="180" height="180" loading="lazy" decoding="async">
                  </div>
                  <div class="co-upi-steps">
                    <p>Scan with Google Pay, PhonePe, Paytm, or any UPI app to pay <strong>AL MAEDHA ENTERPRISES</strong>.</p>
                    <input class="field-input" id="coUpiRef" type="text" maxlength="40" placeholder="Optional: Enter UPI UTR / Ref ID after payment">
                  </div>
                </div>
              </div>
              <p id="coQuoteNotice" style="display:none;font-size:12.5px;color:var(--primary);background:var(--primary-soft);padding:10px 12px;border-radius:10px;">Your cart contains <strong>Price on request</strong> items. Our specialist will confirm exact pricing and availability right after submission.</p>
              <div id="coErrorMsg" hidden role="alert" style="font-size:12.5px;color:#b42318;background:#fef3f2;border:1px solid #fecdca;padding:10px 12px;border-radius:10px;"></div>
            </div>

            <div style="background:var(--surface);padding:18px;border-radius:16px;border:1px solid var(--line);display:flex;flex-direction:column;justify-content:space-between;gap:12px;">
              <div id="coSummaryList" style="display:grid;gap:8px;font-size:13px;max-height:190px;overflow-y:auto;"></div>
              <div style="border-top:1px solid var(--line);padding-top:12px;display:grid;gap:6px;font-size:13.5px;">
                <div class="total-line" id="coDiscountRow" style="display:none;"><span>Promo Discount</span><strong id="coDiscountFee" style="color:var(--primary);">-₹0</strong></div>
                <div class="total-line"><span>Shipping</span><span id="coShipFee">Free</span></div>
                <div style="display:flex;justify-content:space-between;font-size:17px;font-weight:700;color:var(--text);margin-top:4px;"><span>Payable Total</span><span id="coTotal">₹0</span></div>
                <button class="btn-primary" id="coSubmitBtn" style="width:100%;margin-top:8px;" type="submit">Pay Securely / Submit</button>
                <p id="coPayFootnote" style="font-size:11px;color:var(--text-muted);text-align:center;margin-top:2px;">Merchant UPI QR: AL MAEDHA ENTERPRISES &bull; Razorpay coming soon</p>
              </div>
            </div>
          </form>

          <div id="coSuccess" hidden style="padding:28px 12px;text-align:center;">
            <div class="co-check-circle">✓</div>
            <span class="eyebrow">Request Confirmed</span>
            <h3 class="section-heading" style="font-size:30px;">Thank you for choosing Nofentra.</h3>
            <p id="coReceiptText" style="margin:12px auto 20px;max-width:460px;font-size:14px;"></p>
            <div style="display:flex;justify-content:center;gap:10px;flex-wrap:wrap;">
              <a class="btn-primary" id="coWaReceipt" href="https://wa.me/917902777500" target="_blank" rel="noopener">Confirm via WhatsApp</a>
              <button class="btn-outline" id="coDoneBtn" type="button">Continue Browsing</button>
            </div>
          </div>
        </div>
      </div>

      <!-- Sticky Mobile Bottom Bar -->
      <div class="mobile-bottom-bar" aria-label="Mobile quick actions">
        <a href="category.html"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/></svg><span>Shop</span></a>
        <button type="button" id="mobSearchBtn"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/></svg><span>Search</span></button>
        <button type="button" id="mobAccountBtn"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg><span>Account</span></button>
        <a href="https://wa.me/917902777500" target="_blank" rel="noopener"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15a4 4 0 0 1-4 4H8l-5 3V7a4 4 0 0 1 4-4h10a4 4 0 0 1 4 4v8z"/></svg><span>Chat</span></a>
        <button type="button" id="mobBagBtn"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 8h12l1 12H5L6 8z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/></svg><span id="mobBagLabel">Cart (0)</span></button>
      </div>
    `;
    document.body.appendChild(overlaysRoot);
    bindChromeEvents();
    syncBag();
    renderAccountDrawer();
  }

  let selectedPay = 'UPIQR';
  let razorpayLoadPromise = null;

  function loadRazorpayScript() {
    if (window.Razorpay) return Promise.resolve(true);
    if (razorpayLoadPromise) return razorpayLoadPromise;
    razorpayLoadPromise = new Promise((resolve, reject) => {
      const s = document.createElement('script');
      s.src = 'https://checkout.razorpay.com/v1/checkout.js';
      s.async = true;
      s.onload = () => resolve(true);
      s.onerror = () => {
        razorpayLoadPromise = null;
        reject(new Error('Could not load Razorpay Checkout SDK.'));
      };
      document.head.appendChild(s);
    });
    return razorpayLoadPromise;
  }

  function showCoError(msg) {
    const el = document.getElementById('coErrorMsg');
    if (!el) return;
    el.textContent = msg || '';
    el.hidden = !msg;
  }

  function syncCheckoutButtonLabel() {
    const btn = document.getElementById('coSubmitBtn');
    const upiBox = document.getElementById('coUpiQrBox');
    const totals = window.NofentraCart.totals();
    const showQr = selectedPay === 'UPIQR' && !totals.hasQuoteItems && totals.total > 0;
    if (upiBox) upiBox.hidden = !showQr;
    if (!btn || btn.disabled) return;
    if (selectedPay === 'Razorpay') btn.textContent = 'Pay Securely Online';
    else if (selectedPay === 'UPIQR') btn.textContent = 'Confirm Paid Order';
    else if (selectedPay === 'COD') btn.textContent = 'Place COD Order';
    else btn.textContent = 'Submit Quote Request';
  }

  function bindChromeEvents() {
    const mobileNavDrawer = document.getElementById('mobileNavDrawer');
    const searchModal = document.getElementById('globalSearchModal');
    const accountDrawer = document.getElementById('accountDrawer');
    const bagDrawer = document.getElementById('bagDrawer');
    const quickViewModal = document.getElementById('quickViewModal');
    const checkoutModal = document.getElementById('checkoutModal');

    document.getElementById('mobileMenuBtn')?.addEventListener('click', () => openOverlay(mobileNavDrawer));
    document.getElementById('closeMobileNavBtn')?.addEventListener('click', () => closeOverlay(mobileNavDrawer));

    const triggerSearch = () => {
      openOverlay(searchModal);
      renderSearchResults('');
      setTimeout(() => document.getElementById('globalSearchInput')?.focus(), 120);
    };
    document.getElementById('openGlobalSearchBtn')?.addEventListener('click', triggerSearch);
    document.getElementById('mobSearchBtn')?.addEventListener('click', triggerSearch);
    document.getElementById('closeSearchBtn')?.addEventListener('click', () => closeOverlay(searchModal));

    const searchInp = document.getElementById('globalSearchInput');
    const searchGoBtn = document.getElementById('globalSearchGoBtn');
    searchInp?.addEventListener('input', () => {
      const q = searchInp.value.trim();
      if (searchGoBtn) searchGoBtn.href = q ? `category.html?q=${encodeURIComponent(q)}` : 'category.html';
      renderSearchResults(q);
    });
    document.querySelectorAll('[data-search-tag]').forEach((b) => b.addEventListener('click', () => {
      if (searchInp) searchInp.value = b.dataset.searchTag;
      if (searchGoBtn) searchGoBtn.href = `category.html?q=${encodeURIComponent(b.dataset.searchTag)}`;
      renderSearchResults(b.dataset.searchTag);
    }));

    document.getElementById('openAccountBtn')?.addEventListener('click', () => { renderAccountDrawer(); openOverlay(accountDrawer); });
    document.getElementById('mobAccountBtn')?.addEventListener('click', () => { renderAccountDrawer(); openOverlay(accountDrawer); });
    document.getElementById('closeAccountBtn')?.addEventListener('click', () => closeOverlay(accountDrawer));

    document.getElementById('openBagBtn')?.addEventListener('click', () => openOverlay(bagDrawer));
    document.getElementById('mobBagBtn')?.addEventListener('click', () => openOverlay(bagDrawer));
    document.getElementById('closeBagBtn')?.addEventListener('click', () => closeOverlay(bagDrawer));

    document.getElementById('closeQvBtn')?.addEventListener('click', () => closeOverlay(quickViewModal));
    document.getElementById('closeCheckoutBtn')?.addEventListener('click', () => closeOverlay(checkoutModal));

    document.getElementById('applyCouponBtn')?.addEventListener('click', () => {
      const inp = document.getElementById('couponInput');
      const res = window.NofentraCart.applyCoupon(inp?.value);
      const fb = document.getElementById('couponFeedback');
      if (fb) fb.textContent = res.message;
      syncBag();
    });

    document.querySelectorAll('[data-promo-chip]').forEach((chip) => chip.addEventListener('click', () => {
      const code = chip.dataset.promoChip;
      const inp = document.getElementById('couponInput');
      if (inp) inp.value = code;
      const res = window.NofentraCart.applyCoupon(code);
      const fb = document.getElementById('couponFeedback');
      if (fb) fb.textContent = res.message;
      document.querySelectorAll('[data-promo-chip]').forEach((c) => c.setAttribute('aria-pressed', String(c === chip && res.ok)));
      syncBag();
    }));

    document.querySelectorAll('.pay-tab').forEach((b) => b.addEventListener('click', () => {
      selectedPay = b.dataset.pay;
      document.querySelectorAll('.pay-tab').forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
      showCoError('');
      syncCheckoutButtonLabel();
    }));

    document.getElementById('openCheckoutBtn')?.addEventListener('click', openCheckout);
    document.getElementById('coDoneBtn')?.addEventListener('click', () => closeOverlay(checkoutModal));

    function finalizeOrderUI({ ref, name, phone, address, paymentLabel, status, razorpayPaymentId = '', items, totals }) {
      const lines = items.map((i, idx) =>
        `${idx + 1}. ${i.title}${i.variant ? ` [${i.variant}]` : ''}${i.size ? ` (${i.size})` : ''} x${i.qty} — ${formatPrice(i.price)}`
      ).join('\n');
      const totalLabel = totals.hasQuoteItems && !totals.hasPricedItems
        ? 'Quote Requested'
        : `${formatPrice(totals.total)}${totals.hasQuoteItems ? ` + ${totals.quoteCount} quote item(s)` : ''}`;

      const payDetail = razorpayPaymentId ? ` | Payment ID: ${razorpayPaymentId}` : '';
      document.getElementById('coReceiptText').textContent =
        `Reference ${ref} (${status}${payDetail}) recorded for ${name} (${totalLabel}). Save this confirmation or message our specialist on WhatsApp for priority dispatch.`;
      document.getElementById('coWaReceipt').href =
        `https://wa.me/917902777500?text=${encodeURIComponent(`New Nofentra Order (${ref})\nStatus: ${status}${payDetail}\nCustomer: ${name} (${phone})\nShip to: ${address}\nPayment: ${paymentLabel}\nTotal: ${totalLabel}\n\n${lines}`)}`;

      window.NofentraOrders.record({
        ref,
        name,
        phone,
        address,
        payment: paymentLabel,
        status,
        razorpayPaymentId,
        items,
        totals
      });
      window.NofentraCart.clear();
      syncBag();
      renderAccountDrawer();
      document.getElementById('checkoutForm').hidden = true;
      document.getElementById('coSuccess').hidden = false;
    }

    document.getElementById('checkoutForm')?.addEventListener('submit', async (e) => {
      e.preventDefault();
      showCoError('');
      const items = window.NofentraCart.get();
      if (!items.length) return;
      const totals = window.NofentraCart.totals();
      const name = document.getElementById('coName').value.trim();
      const phone = document.getElementById('coPhone').value.trim();
      const pin = document.getElementById('coPin').value.trim();
      const email = (document.getElementById('coEmail')?.value || '').trim();
      const addrRaw = document.getElementById('coAddress').value.trim();
      const couponCode = (localStorage.getItem(window.NofentraCart.COUPON_KEY) || '').trim();
      window.NofentraAccount.saveProfile({ name, phone, pin, email, address: addrRaw });

      const address = `${addrRaw} (${pin})`;
      const btn = document.getElementById('coSubmitBtn');
      const setBusy = (busy, label) => {
        if (!btn) return;
        btn.disabled = busy;
        if (busy && label) btn.textContent = label;
        else if (!busy) syncCheckoutButtonLabel();
      };

      const wantOnlinePay = selectedPay === 'Razorpay' && !totals.hasQuoteItems && totals.total > 0;
      const payloadItems = items.map((i) => ({
        id: i.id,
        qty: i.qty || 1,
        variant: i.variant || '',
        size: i.size || '',
        engraving: i.engraving || ''
      }));

      if (wantOnlinePay) {
        setBusy(true, 'Securing payment session...');
        try {
          const [orderResp] = await Promise.all([
            fetch('/api/create-razorpay-order', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({
                customer: { name, phone, pin, email, address: addrRaw },
                items: payloadItems,
                couponCode
              })
            }),
            loadRazorpayScript()
          ]);

          const orderData = await orderResp.json().catch(() => ({}));
          if (!orderResp.ok || !orderData.razorpayOrderId) {
            throw new Error(orderData.error || 'Online payment server is not available yet. Try Cash on Delivery or Quote Request.');
          }

          setBusy(true, 'Waiting for Razorpay...');
          const rzp = new window.Razorpay({
            key: orderData.keyId,
            amount: orderData.amount,
            currency: orderData.currency || 'INR',
            name: 'Nofentra Premium Kitchenware',
            description: `Order ${orderData.orderRef}`,
            order_id: orderData.razorpayOrderId,
            prefill: { name, contact: phone, email: email || undefined },
            theme: { color: '#195DEE' },
            modal: {
              ondismiss: () => {
                setBusy(false);
                showCoError('Payment was cancelled before completion. You can retry or switch to COD / Quote.');
              }
            },
            handler: async (response) => {
              setBusy(true, 'Verifying payment signature...');
              try {
                const verifyResp = await fetch('/api/verify-razorpay-payment', {
                  method: 'POST',
                  headers: { 'Content-Type': 'application/json' },
                  body: JSON.stringify({
                    orderRef: orderData.orderRef,
                    razorpay_order_id: response.razorpay_order_id,
                    razorpay_payment_id: response.razorpay_payment_id,
                    razorpay_signature: response.razorpay_signature
                  })
                });
                const verifyData = await verifyResp.json().catch(() => ({}));
                if (!verifyResp.ok || !verifyData.ok) {
                  throw new Error(verifyData.error || 'Payment verification failed on server.');
                }
                setBusy(false);
                finalizeOrderUI({
                  ref: verifyData.orderRef,
                  name,
                  phone,
                  address,
                  paymentLabel: 'Razorpay (Verified)',
                  status: 'Paid',
                  razorpayPaymentId: verifyData.razorpayPaymentId,
                  items,
                  totals: orderData.breakdown || totals
                });
              } catch (vErr) {
                setBusy(false);
                showCoError(vErr.message || 'Verification failed. Contact support with your payment ID.');
              }
            }
          });
          rzp.on('payment.failed', (resp) => {
            setBusy(false);
            showCoError(resp?.error?.description || 'Payment failed in Razorpay.');
          });
          rzp.open();
          return;
        } catch (err) {
          setBusy(false);
          showCoError(err.message || 'Could not start online checkout.');
          return;
        }
      }

      // UPI QR, COD, or Quote Request path
      const upiRef = (document.getElementById('coUpiRef')?.value || '').trim();
      const paymentMode = (totals.hasQuoteItems || selectedPay === 'Quote')
        ? 'Quote'
        : (selectedPay === 'UPIQR' ? 'UPI QR' : 'COD');
      const paymentDisplay = paymentMode === 'Quote'
        ? 'Quote Request'
        : (paymentMode === 'UPI QR'
          ? `UPI QR — AL MAEDHA ENTERPRISES${upiRef ? ` (Ref: ${upiRef})` : ''}`
          : 'Cash on Delivery');
      const statusDisplay = paymentMode === 'Quote'
        ? 'Quote Requested'
        : (paymentMode === 'UPI QR' ? 'Pending UPI Verification' : 'Pending');

      setBusy(true, 'Submitting order...');
      try {
        const resp = await fetch('/api/submit-order', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            customer: { name, phone, pin, email, address: addrRaw },
            items: payloadItems,
            couponCode,
            paymentMode,
            upiRef,
            merchantName: paymentMode === 'UPI QR' ? 'AL MAEDHA ENTERPRISES' : ''
          })
        });

        if (resp.ok) {
          const data = await resp.json();
          setBusy(false);
          finalizeOrderUI({
            ref: data.orderRef,
            name,
            phone,
            address,
            paymentLabel: paymentDisplay,
            status: data.status || statusDisplay,
            razorpayPaymentId: upiRef,
            items,
            totals: data.breakdown || totals
          });
          return;
        }

        // Only allow offline local WhatsApp quote fallback when running without live serverless backend (404 / 501 / 503)
        if (resp.status !== 404 && resp.status !== 501 && resp.status !== 503) {
          const errJson = await resp.json().catch(() => ({}));
          throw new Error(errJson.error || 'Failed to submit order.');
        }
      } catch (netErr) {
        if (netErr && netErr.name !== 'TypeError' && !/Failed to fetch/i.test(netErr.message)) {
          setBusy(false);
          showCoError(netErr.message);
          return;
        }
      }

      // Direct WhatsApp confirmation fallback when serverless DB isn't attached yet
      setBusy(false);
      const ref = `NOF-${Math.floor(100000 + Math.random() * 900000)}`;
      finalizeOrderUI({
        ref,
        name,
        phone,
        address,
        paymentLabel: paymentDisplay,
        status: statusDisplay,
        razorpayPaymentId: upiRef,
        items,
        totals
      });
    });

    document.getElementById('newsletterForm')?.addEventListener('submit', (e) => {
      e.preventDefault();
      window.NofentraCart.applyCoupon('BRAZIL10');
      const inp = document.getElementById('newsletterEmail');
      if (inp) { inp.value = ''; inp.placeholder = 'Subscribed • Code BRAZIL10 active'; }
      syncBag();
    });

    [mobileNavDrawer, searchModal, accountDrawer, bagDrawer, quickViewModal, checkoutModal].forEach((ov) => {
      ov?.addEventListener('click', (e) => { if (e.target === ov) closeOverlay(ov); });
    });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeAll(); });

    window.addEventListener('storage', (e) => {
      if (e.key === window.NofentraStore?.CATALOG_KEY || e.key === window.NofentraStore?.CONFIG_KEY) {
        window.NofentraStore.init();
        window.NofentraStore.applySavedOverrides();
        syncBag();
        window.dispatchEvent(new CustomEvent('nofentra:catalog-updated'));
      }
    });
  }

  function renderSearchResults(q) {
    const out = document.getElementById('globalSearchResults');
    if (!out) return;
    const products = window.PRODUCTS || [];
    const term = q.trim().toLowerCase();
    const matches = term
      ? products.filter((p) => {
          const optSkus = (p.sizeOptions || []).map((o) => o.sku || '').join(' ');
          const varSkus = (p.variants || []).map((v) => v.sku || '').join(' ');
          return `${p.title} ${p.shortTitle} ${p.officialName || ''} ${p.serialNumber || ''} ${optSkus} ${varSkus} ${p.variant || ''} ${p.capacity || ''} ${p.category} ${p.subcategory} ${p.series} ${p.id} ${p.desc || ''}`.toLowerCase().includes(term);
        }).slice(0, 12)
      : products.filter((p) => p.featured).slice(0, 8);

    if (!matches.length) {
      out.innerHTML = `<div class="search-empty">No products found for "<strong>${escHtml(q)}</strong>". Try searching cookware, Aeion, Bestow, knives, step bin, or HORECA.</div>`;
      return;
    }

    out.innerHTML = matches.map((p) => {
      let dispSku = (p.serialNumber || '').trim();
      let dispPrice = (isNaN(Number(p.price)) || !window.NofentraFormat.isPriced(p.price))
        ? formatPrice(p.price)
        : ((Array.isArray(p.sizeOptions) && p.sizeOptions.length > 1 && p.priceLabel)
            ? window.NofentraFormat.mrp(p.price, p, p.priceLabel)
            : window.NofentraFormat.mrp(p.price, p));
      let dispHref = `product.html?id=${encodeURIComponent(p.id)}`;
      if (term) {
        const mv = (p.variants || []).find((v) => String(v.sku || '').toLowerCase().includes(term));
        const mo = (p.sizeOptions || []).find((o) => String(o.sku || '').toLowerCase().includes(term));
        const matched = mv || mo;
        if (matched && matched.sku) {
          dispSku = matched.sku;
          if (window.NofentraFormat.isPriced(matched.price)) dispPrice = window.NofentraFormat.mrp(matched.price, p);
          dispHref += `&sku=${encodeURIComponent(matched.sku)}`;
        }
      }
      return `
      <a class="search-hit" href="${dispHref}">
        <img src="${escHtml(window.NofentraFormat.thumb(p))}" alt="${escHtml(p.shortTitle)}" loading="lazy">
        <div>
          <strong>${escHtml(p.shortTitle || p.title)}</strong>
          <span>${escHtml([p.subcategory, dispSku ? `SKU ${dispSku}` : '', dispPrice].filter(Boolean).join(' • '))}</span>
        </div>
      </a>
    `;
    }).join('');
  }

  function renderAccountDrawer() {
    const box = document.getElementById('accountContent');
    if (!box) return;
    const profile = window.NofentraAccount.getProfile();
    const wishIds = window.NofentraAccount.getWishlist();
    const wishProducts = wishIds.map((id) => (window.PRODUCTS || []).find((p) => p.id === id)).filter(Boolean);
    const orders = window.NofentraOrders.list();

    box.innerHTML = `
      <div class="acc-section">
        <h4>Customer Profile</h4>
        <form id="accProfileForm" class="acc-form">
          <input class="field-input" id="accName" type="text" placeholder="Full Name" value="${escHtml(profile.name || '')}">
          <input class="field-input" id="accPhone" type="tel" placeholder="Phone / WhatsApp" value="${escHtml(profile.phone || '')}">
          <input class="field-input" id="accAddress" type="text" placeholder="Delivery Address" value="${escHtml(profile.address || '')}">
          <input class="field-input" id="accPin" type="text" placeholder="PIN / Postal Code" value="${escHtml(profile.pin || '')}">
          <button class="btn-primary" type="submit" style="width:100%;">Save Details</button>
          <span id="accSavedMsg" style="font-size:12px;color:var(--primary);min-height:16px;"></span>
        </form>
      </div>

      <div class="acc-section">
        <h4>Saved Wishlist (${wishProducts.length})</h4>
        ${wishProducts.length
          ? `<div class="acc-list">${wishProducts.map((p) => `
              <div class="acc-row">
                <a href="product.html?id=${encodeURIComponent(p.id)}" class="acc-row-link">
                  <img src="${escHtml(window.NofentraFormat.thumb(p))}" alt="${escHtml(p.shortTitle)}" loading="lazy">
                  <div><strong>${escHtml(p.shortTitle)}</strong><span>${escHtml(formatPrice(p.price))}</span></div>
                </a>
                <button class="atc-pill" type="button" data-acc-add="${escHtml(p.id)}">+ Bag</button>
              </div>`).join('')}</div>`
          : `<p class="acc-empty">Tap the heart icon on any product to save it here.</p>`}
      </div>

      <div class="acc-section">
        <h4>Recent Orders &amp; Quotes (${orders.length})</h4>
        ${orders.length
          ? `<div class="acc-list">${orders.slice(0, 6).map((o) => `
              <div class="acc-order-card">
                <div class="acc-order-head"><strong>${escHtml(o.ref)}</strong><span class="acc-status">${escHtml(o.status)}</span></div>
                <div class="acc-order-meta">${new Date(o.createdAt).toLocaleDateString()} • ${(o.items || []).length} item(s) • ${o.total > 0 ? escHtml(formatPrice(o.total)) : 'Quote'}</div>
              </div>`).join('')}</div>`
          : `<p class="acc-empty">No orders submitted yet.</p>`}
      </div>
    `;

    document.getElementById('accProfileForm')?.addEventListener('submit', (e) => {
      e.preventDefault();
      window.NofentraAccount.saveProfile({
        name: document.getElementById('accName').value.trim(),
        phone: document.getElementById('accPhone').value.trim(),
        address: document.getElementById('accAddress').value.trim(),
        pin: document.getElementById('accPin').value.trim()
      });
      const m = document.getElementById('accSavedMsg');
      if (m) m.textContent = 'Profile saved for express checkout.';
    });
    box.querySelectorAll('[data-acc-add]').forEach((b) => b.addEventListener('click', () => addToCart(b.dataset.accAdd)));
  }

  function syncBag() {
    const items = window.NofentraCart.get();
    const count = items.reduce((s, i) => s + (i.qty || 1), 0);
    const bagCount = document.getElementById('bagCount');
    const mobBagLabel = document.getElementById('mobBagLabel');
    if (bagCount) bagCount.textContent = String(count);
    if (mobBagLabel) mobBagLabel.textContent = `Cart (${count})`;

    const totals = window.NofentraCart.totals();
    const pct = Math.min(100, Math.round((totals.subtotal / totals.threshold) * 100));
    const fill = document.getElementById('shippingFill');
    const msg = document.getElementById('shippingMsg');
    if (fill) fill.style.width = `${pct}%`;
    if (msg) {
      if (totals.subtotal >= totals.threshold) {
        msg.innerHTML = `<strong style="color:var(--primary);font-weight:700;">Unlocked!</strong> Free insured shipping on priced cutlery`;
      } else if (totals.hasQuoteItems && !totals.hasPricedItems) {
        msg.innerHTML = `Quote bag ready — submit for pricing &amp; shipping quote`;
      } else {
        msg.innerHTML = `Add <strong style="color:var(--primary);font-weight:700;">₹${(totals.freeRemaining || totals.threshold).toLocaleString('en-IN')}</strong> in priced items for free shipping`;
      }
    }

    const bagItems = document.getElementById('bagItems');
    if (bagItems) {
      if (!items.length) {
        bagItems.innerHTML = '<div style="padding:36px 14px;text-align:center;color:var(--text-muted);border:1px dashed var(--line);border-radius:14px;">Your bag is empty.</div>';
      } else {
        bagItems.innerHTML = items.map((item) => {
          const unitPrice = window.NofentraFormat.isPriced(item.price)
            ? formatPrice(item.price * (item.qty || 1))
            : 'Price on Request';
          return `
            <div class="bag-item">
              <img src="${escHtml(item.image)}" alt="${escHtml(item.title)}" loading="lazy">
              <div style="flex:1;min-width:0;">
                <strong style="display:block;font-size:13.5px;font-weight:700;color:var(--text);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${escHtml(item.title)}</strong>
                <span style="font-size:11.5px;color:var(--text-muted);display:block;">${[item.serialNumber ? `SKU ${item.serialNumber}` : '', item.variant, item.size, item.engraving ? `Engrave: "${item.engraving}"` : ''].filter(Boolean).map(escHtml).join(' • ')}</span>
                <div style="display:flex;align-items:center;justify-content:space-between;margin-top:6px;gap:8px;">
                  <div class="qty-pill">
                    <button type="button" data-qty="${escHtml(item.key)}" data-d="-1">−</button>
                    <span>${item.qty || 1}</span>
                    <button type="button" data-qty="${escHtml(item.key)}" data-d="1">+</button>
                  </div>
                  <span style="font-size:12.5px;font-weight:700;color:var(--text);white-space:nowrap;">${escHtml(unitPrice)}</span>
                  <button style="font-size:11.5px;font-weight:500;color:var(--text-muted);text-decoration:underline;" type="button" data-rm="${escHtml(item.key)}">Remove</button>
                </div>
              </div>
            </div>
          `;
        }).join('');

        bagItems.querySelectorAll('[data-qty]').forEach((b) => b.addEventListener('click', () => {
          window.NofentraCart.updateQty(b.dataset.qty, Number(b.dataset.d));
          syncBag();
        }));
        bagItems.querySelectorAll('[data-rm]').forEach((b) => b.addEventListener('click', () => {
          window.NofentraCart.remove(b.dataset.rm);
          syncBag();
        }));
      }
    }

    const qRow = document.getElementById('bagQuoteLine');
    if (qRow) {
      qRow.style.display = totals.hasQuoteItems ? 'flex' : 'none';
      document.getElementById('bagQuoteCount').textContent = `${totals.quoteCount} item(s)`;
    }
    const subEl = document.getElementById('bagSubtotal');
    if (subEl) subEl.textContent = totals.subtotal > 0 ? formatPrice(totals.subtotal) : (totals.hasQuoteItems ? 'Price on Request' : '₹0');

    const discRow = document.getElementById('discountRow');
    if (discRow) {
      discRow.style.display = totals.discount > 0 ? 'flex' : 'none';
      document.getElementById('bagDiscount').textContent = `-${formatPrice(totals.discount)}`;
    }
    const shipEl = document.getElementById('bagShipCost');
    if (shipEl) shipEl.textContent = totals.shipping === 0 ? 'Free / Quoted' : formatPrice(totals.shipping);

    const totEl = document.getElementById('bagTotal');
    if (totEl) totEl.textContent = totals.total > 0 ? formatPrice(totals.total) : (totals.hasQuoteItems ? 'Quote Request' : '₹0');

    const badgeEvent = new CustomEvent('nofentra:cart-updated', { detail: { count, totals } });
    window.dispatchEvent(badgeEvent);
  }

  function addToCart(id, overrideOpts = {}) {
    const p = (window.PRODUCTS || []).find((x) => x.id === id);
    if (!p) return;
    window.NofentraCart.add({
      product: p,
      variant: overrideOpts.variant !== undefined ? overrideOpts.variant : (p.variants?.[0]?.label || ''),
      size: overrideOpts.size !== undefined ? overrideOpts.size : (p.sizes?.[0] || '')
    });
    syncBag();
    openOverlay(document.getElementById('bagDrawer'));
  }

  function openQuickView(id) {
    const p = (window.PRODUCTS || []).find((x) => x.id === id);
    const qvContent = document.getElementById('qvContent');
    if (!p || !qvContent) return;
    let qvVariant = Array.isArray(p.variants) && p.variants.length ? p.variants[0].label : '';
    let qvSize = Array.isArray(p.sizes) && p.sizes.length ? p.sizes[0] : '';

    const variantHtml = Array.isArray(p.variants) && p.variants.length
      ? `<div class="qv-opt-group">
           <span class="qv-opt-label">${escHtml(p.variantLabel || 'Finish')}: <strong id="qvVarText">${escHtml(qvVariant)}</strong></span>
           <div class="qv-pill-row">${p.variants.map((v, i) =>
             `<button class="qv-swatch" type="button" data-qv-var="${escHtml(v.label)}" aria-pressed="${i === 0}"><span class="qv-swatch-dot" style="background:${escHtml(v.color || '#195DEE')};"></span><span>${escHtml(v.label)}</span></button>`
           ).join('')}</div>
         </div>`
      : (p.variant ? `<p style="font-size:12.5px;color:var(--text-muted);margin-bottom:8px;">Variant: <strong>${escHtml(p.variant)}</strong></p>` : '');

    const sizeHtml = Array.isArray(p.sizes) && p.sizes.length
      ? `<div class="qv-opt-group">
           <span class="qv-opt-label">Size / Option: <strong id="qvSizeText">${escHtml(qvSize)}</strong></span>
           <div class="qv-pill-row">${p.sizes.map((s, i) =>
             `<button class="qv-pill" type="button" data-qv-sz="${escHtml(s)}" aria-pressed="${i === 0}">${escHtml(s)}</button>`
           ).join('')}</div>
         </div>`
      : '';

    qvContent.innerHTML = `
      <div class="checkout-grid" style="margin-top:0;align-items:center;">
        <div style="border-radius:16px;overflow:hidden;background:var(--surface);aspect-ratio:4/3;">
          <img id="qvImg" src="${escHtml(p.image)}" alt="${escHtml(p.title)}" style="width:100%;height:100%;object-fit:contain;padding:12px;">
        </div>
        <div>
          <span class="eyebrow">${escHtml(p.subcategory || p.series)}</span>
          <h3 id="qvTitle" style="font-family:var(--font);font-weight:700;letter-spacing:-0.02em;font-size:26px;color:var(--text);line-height:1.18;">${escHtml(p.title)}</h3>
          <p id="qvSku" style="font-size:12.5px;color:var(--text-muted);margin:6px 0 0;" hidden></p>
          <p id="qvPrice" style="font-size:19px;font-weight:700;color:var(--primary);margin:10px 0;"></p>
          <p style="font-size:14px;color:var(--text-body);margin-bottom:10px;">${escHtml(p.desc || '')}</p>
          ${p.capacity ? `<p id="qvCapLine" style="font-size:12.5px;color:var(--text-muted);margin-bottom:6px;">Capacity: ${escHtml(p.capacity)}</p>` : ''}
          ${variantHtml}
          ${sizeHtml}
          <div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:14px;">
            <button class="btn-primary" type="button" id="qvAddBtn">Add to Cart</button>
            <a id="qvFullLink" class="btn-outline" href="product.html?id=${encodeURIComponent(p.id)}">Full Product Page →</a>
          </div>
        </div>
      </div>
    `;

    const syncQuickViewOption = () => {
      const res = window.NofentraFormat.resolveOption(p, qvSize, qvVariant);
      const activeSku = res.serialNumber || (p.serialNumber || '').trim();
      const activePriced = window.NofentraFormat.isPriced(res.price);
      const qvTitleEl = document.getElementById('qvTitle');
      if (qvTitleEl) {
        if (res.officialName && p.officialName && res.officialName !== p.officialName) {
          const seriesPrefix = p.series && !res.officialName.toLowerCase().includes(p.series.toLowerCase().split(' ')[0]) ? `${p.series} ` : '';
          qvTitleEl.textContent = `${seriesPrefix}${res.officialName}`;
        } else {
          qvTitleEl.textContent = p.title || p.shortTitle;
        }
      }
      const skuEl = document.getElementById('qvSku');
      if (skuEl) {
        if (activeSku) {
          skuEl.innerHTML = `SKU / Product Code: <strong>${escHtml(activeSku)}</strong>`;
          skuEl.hidden = false;
        } else {
          skuEl.hidden = true;
        }
      }
      const priceEl = document.getElementById('qvPrice');
      if (priceEl) {
        priceEl.textContent = window.NofentraFormat.mrp(res.price, p);
        priceEl.classList.toggle('is-quote', !activePriced);
      }
      const imgEl = document.getElementById('qvImg');
      if (imgEl && res.image) imgEl.src = res.image;
      const addBtn = document.getElementById('qvAddBtn');
      if (addBtn) addBtn.textContent = activePriced ? 'Add to Cart' : 'Add to Quote Bag';
      const linkEl = document.getElementById('qvFullLink');
      if (linkEl) linkEl.href = activeSku ? `product.html?id=${encodeURIComponent(p.id)}&sku=${encodeURIComponent(activeSku)}` : `product.html?id=${encodeURIComponent(p.id)}`;
    };

    qvContent.querySelectorAll('[data-qv-var]').forEach((btn) => btn.addEventListener('click', () => {
      qvVariant = btn.dataset.qvVar;
      qvContent.querySelectorAll('[data-qv-var]').forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
      const t = document.getElementById('qvVarText');
      if (t) t.textContent = qvVariant;
      syncQuickViewOption();
    }));

    qvContent.querySelectorAll('[data-qv-sz]').forEach((btn) => btn.addEventListener('click', () => {
      qvSize = btn.dataset.qvSz;
      qvContent.querySelectorAll('[data-qv-sz]').forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
      const t = document.getElementById('qvSizeText');
      if (t) t.textContent = qvSize;
      syncQuickViewOption();
    }));

    syncQuickViewOption();

    document.getElementById('qvAddBtn')?.addEventListener('click', () => {
      closeOverlay(document.getElementById('quickViewModal'));
      addToCart(p.id, { variant: qvVariant, size: qvSize });
    });
    openOverlay(document.getElementById('quickViewModal'));
  }

  function openCheckout() {
    const items = window.NofentraCart.get();
    if (!items.length) return;
    closeOverlay(document.getElementById('bagDrawer'));
    const form = document.getElementById('checkoutForm');
    const succ = document.getElementById('coSuccess');
    if (form) form.hidden = false;
    if (succ) succ.hidden = true;

    const prof = window.NofentraAccount.getProfile();
    if (prof.name && document.getElementById('coName')) document.getElementById('coName').value = prof.name;
    if (prof.phone && document.getElementById('coPhone')) document.getElementById('coPhone').value = prof.phone;
    if (prof.pin && document.getElementById('coPin')) document.getElementById('coPin').value = prof.pin;
    if (prof.email && document.getElementById('coEmail')) document.getElementById('coEmail').value = prof.email;
    if (prof.address && document.getElementById('coAddress')) document.getElementById('coAddress').value = prof.address;

    const totals = window.NofentraCart.totals();
    const razorpayLive = Boolean(window.NofentraCloud?.isRazorpayReady());
    const onlineTab = document.getElementById('coOnlinePayTab');
    const onlineTitle = document.getElementById('coOnlineTabTitle');
    const onlineSub = document.getElementById('coOnlineTabSub');
    const footnote = document.getElementById('coPayFootnote');

    if (onlineTab) {
      onlineTab.dataset.pay = razorpayLive ? 'Razorpay' : 'UPIQR';
    }
    if (onlineTitle) onlineTitle.textContent = razorpayLive ? 'Pay Online' : 'Scan & Pay (UPI QR)';
    if (onlineSub) onlineSub.textContent = razorpayLive ? 'UPI / Card / NetBanking' : 'AL MAEDHA ENTERPRISES';
    if (footnote) {
      footnote.textContent = razorpayLive
        ? 'Secured by Razorpay • Totals verified server-side'
        : 'Temporary UPI QR: AL MAEDHA ENTERPRISES • Razorpay coming soon';
    }

    showCoError('');
    if (totals.hasQuoteItems) selectedPay = 'Quote';
    else selectedPay = razorpayLive ? 'Razorpay' : 'UPIQR';

    const upiRefInp = document.getElementById('coUpiRef');
    if (upiRefInp) upiRefInp.value = '';
    const upiAmtEl = document.getElementById('coUpiAmount');
    if (upiAmtEl) upiAmtEl.textContent = totals.total > 0 ? formatPrice(totals.total) : '₹0';

    document.querySelectorAll('.pay-tab').forEach((tab) => {
      const isOnlineOption = tab.dataset.pay === 'Razorpay' || tab.dataset.pay === 'UPIQR';
      tab.disabled = isOnlineOption && totals.hasQuoteItems;
      tab.style.opacity = tab.disabled ? '0.45' : '';
      tab.setAttribute('aria-pressed', String(tab.dataset.pay === selectedPay));
    });
    syncCheckoutButtonLabel();
    const listEl = document.getElementById('coSummaryList');
    if (listEl) {
      listEl.innerHTML = items.map((i) => `
        <div style="display:flex;justify-content:space-between;gap:8px;">
          <span>${escHtml(i.title)} × ${i.qty}</span>
          <strong>${window.NofentraFormat.isPriced(i.price) ? escHtml(formatPrice(i.price * (i.qty || 1))) : 'Quote'}</strong>
        </div>
      `).join('');
    }
    const qNote = document.getElementById('coQuoteNotice');
    if (qNote) qNote.style.display = totals.hasQuoteItems ? 'block' : 'none';
    const dRow = document.getElementById('coDiscountRow');
    if (dRow) {
      dRow.style.display = totals.discount > 0 ? 'flex' : 'none';
      document.getElementById('coDiscountFee').textContent = `-${formatPrice(totals.discount)}`;
    }
    document.getElementById('coShipFee').textContent = totals.shipping === 0 ? 'Free / Quoted' : formatPrice(totals.shipping);
    document.getElementById('coTotal').textContent = totals.total > 0 ? formatPrice(totals.total) : 'Price on Request';
    openOverlay(document.getElementById('checkoutModal'));
  }

  return {
    injectSharedChrome,
    buildProductCard,
    syncBag,
    addToCart,
    openQuickView,
    openOverlay,
    closeOverlay,
    openCheckout,
    escHtml
  };
})();
