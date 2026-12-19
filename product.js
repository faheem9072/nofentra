(() => {
  const products = window.PRODUCTS || [];
  const cfg = window.PDP_CONFIG || {};
  const params = new URLSearchParams(window.location.search);
  const id = params.get('id');
  const product = products.find((p) => p.id === id) || products[0];
  if (!product) return;

  const formatInr = (n) => `₹${Number(n || 0).toLocaleString('en-IN')}`;
  document.title = `${product.shortTitle || product.title} — Nofentra`;
  document.getElementById('crumbCurrent').textContent = product.shortTitle || product.title;

  // Dynamic JSON-LD SEO Product Schema
  const schemaEl = document.getElementById('productJsonLd');
  if (schemaEl) {
    schemaEl.textContent = JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'Product',
      name: product.title,
      image: product.image,
      description: product.desc,
      brand: { '@type': 'Brand', name: 'Nofentra' },
      offers: {
        '@type': 'Offer',
        priceCurrency: 'INR',
        price: product.price,
        availability: 'https://schema.org/InStock'
      }
    });
  }

  let selectedVariant = product.variants && product.variants.length ? product.variants[0] : null;
  const hasMultipleSizes = Array.isArray(product.sizes) && product.sizes.length > 1;
  let selectedSize = Array.isArray(product.sizes) && product.sizes.length === 1 ? product.sizes[0] : null;
  let slideIndex = 0;
  let activeGallery = [];
  let zoomed = false;

  const galleryStage = document.getElementById('galleryStage');
  const galleryTrack = document.getElementById('galleryTrack');
  const galleryDots = document.getElementById('galleryDots');
  const zoomToggleBtn = document.getElementById('zoomToggleBtn');
  const sizeError = document.getElementById('sizeError');

  // Core Info
  document.getElementById('pdpSeries').textContent = product.series;
  document.getElementById('pdpTitle').textContent = product.shortTitle || product.title;
  document.getElementById('pdpPrice').textContent = formatInr(product.price);
  document.getElementById('specSteel').textContent = product.steelType || 'DIN High-Carbon Steel';
  document.getElementById('specLength').textContent = product.bladeLength || product.spec;
  document.getElementById('specHandle').textContent = product.handleMaterial || 'Ergonomic Riveted';
  document.getElementById('specHardness').textContent = product.hardness || '56 HRC';

  document.getElementById('stickyTitle').textContent = product.shortTitle || product.title;
  document.getElementById('stickyPrice').textContent = formatInr(product.price);
  document.getElementById('deliveryNote').textContent = cfg.deliveryNote || '';

  const consultLink = document.getElementById('consultLink');
  consultLink.textContent = cfg.consultationText || '';
  consultLink.href = `https://wa.me/910000000000?text=${encodeURIComponent(`Hello Nofentra Team, I need help with ${product.title}.`)}`;

  // Gallery + 2x Zoom
  function buildGallery(primary) {
    const base = Array.isArray(product.gallery) && product.gallery.length ? product.gallery : [product.image];
    const dedup = [];
    if (primary) dedup.push(primary);
    base.forEach((s) => { if (s && !dedup.includes(s)) dedup.push(s); });
    activeGallery = dedup;

    galleryTrack.innerHTML = activeGallery
      .map((src, i) => `
      <div class="gallery-slide ${product.studio ? 'is-studio' : ''}">
        <img src="${src}" alt="${product.shortTitle || product.title} view ${i + 1}" decoding="async">
      </div>`)
      .join('');

    galleryDots.innerHTML = activeGallery.length > 1
      ? activeGallery.map((_, i) => `<button class="gallery-dot" type="button" aria-label="View image ${i + 1}" aria-current="${i === 0}" data-slide="${i}"></button>`).join('')
      : '';

    galleryDots.querySelectorAll('.gallery-dot').forEach((d) => d.addEventListener('click', () => goToSlide(Number(d.dataset.slide))));
    goToSlide(0);
  }

  function goToSlide(index) {
    slideIndex = ((index % activeGallery.length) + activeGallery.length) % activeGallery.length;
    galleryTrack.style.transform = `translateX(-${slideIndex * 100}%)`;
    galleryDots.querySelectorAll('.gallery-dot').forEach((d, i) => d.setAttribute('aria-current', String(i === slideIndex)));
    setZoom(false);
  }

  function setZoom(on) {
    zoomed = on;
    zoomToggleBtn.setAttribute('aria-pressed', String(zoomed));
    zoomToggleBtn.textContent = zoomed ? 'Reset 1×' : '2× HD Zoom';
    galleryTrack.querySelectorAll('img').forEach((img) => img.style.setProperty('--zscale', zoomed ? '2' : '1'));
  }

  zoomToggleBtn.addEventListener('click', () => setZoom(!zoomed));
  galleryStage.addEventListener('pointermove', (e) => {
    if (!zoomed) return;
    const r = galleryStage.getBoundingClientRect();
    const x = ((e.clientX - r.left) / r.width) * 100;
    const y = ((e.clientY - r.top) / r.height) * 100;
    galleryTrack.querySelectorAll('img').forEach((img) => {
      img.style.setProperty('--zx', `${x}%`);
      img.style.setProperty('--zy', `${y}%`);
    });
  });

  document.getElementById('prevSlide').addEventListener('click', () => goToSlide(slideIndex - 1));
  document.getElementById('nextSlide').addEventListener('click', () => goToSlide(slideIndex + 1));

  let touchStartX = 0;
  galleryStage.addEventListener('touchstart', (e) => { touchStartX = e.touches[0].clientX; }, { passive: true });
  galleryStage.addEventListener('touchend', (e) => {
    const dx = e.changedTouches[0].clientX - touchStartX;
    if (Math.abs(dx) > 40 && activeGallery.length > 1) goToSlide(dx < 0 ? slideIndex + 1 : slideIndex - 1);
  });

  // Variants
  const variantBlock = document.getElementById('variantBlock');
  const variantLabel = document.getElementById('variantLabel');
  const swatchRow = document.getElementById('swatchRow');
  if (Array.isArray(product.variants) && product.variants.length) {
    const lbl = product.variantLabel || 'Finish';
    const syncLbl = () => { variantLabel.innerHTML = `${lbl}: <strong>${selectedVariant.label}</strong>`; };
    syncLbl();
    swatchRow.innerHTML = product.variants.map((v, i) => `
      <button class="swatch-btn" type="button" aria-label="${lbl}: ${v.label}" aria-pressed="${i === 0}" data-v="${i}">
        <span class="swatch-dot" style="background:${v.color};"></span>
      </button>`).join('');
    swatchRow.querySelectorAll('.swatch-btn').forEach((btn) => btn.addEventListener('click', () => {
      selectedVariant = product.variants[Number(btn.dataset.v)];
      swatchRow.querySelectorAll('.swatch-btn').forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
      syncLbl();
      if (selectedVariant.image) buildGallery(selectedVariant.image);
    }));
  } else {
    variantBlock.hidden = true;
  }

  // Sizes
  const sizeBlock = document.getElementById('sizeBlock');
  const selectedSizeText = document.getElementById('selectedSizeText');
  const sizeRow = document.getElementById('sizeRow');
  if (Array.isArray(product.sizes) && product.sizes.length) {
    selectedSizeText.textContent = selectedSize || 'Select';
    sizeRow.innerHTML = product.sizes.map((s) => `<button class="size-pill" type="button" aria-pressed="${s === selectedSize}" data-sz="${s}">${s}</button>`).join('');
    sizeRow.querySelectorAll('.size-pill').forEach((btn) => btn.addEventListener('click', () => {
      selectedSize = btn.dataset.sz;
      selectedSizeText.textContent = selectedSize;
      sizeError.hidden = true;
      sizeRow.querySelectorAll('.size-pill').forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
    }));
  } else {
    sizeBlock.hidden = true;
  }

  // Visual Blade Size Comparison
  const inches = product.bladeLengthInches || 8;
  document.getElementById('rulerActiveText').textContent = product.bladeLength || `${inches}"`;
  const rulerSteps = [
    { label: '3.5" Paring', min: 0, max: 4 },
    { label: '5" Utility', min: 4.1, max: 5.5 },
    { label: '6" Boning', min: 5.6, max: 7 },
    { label: '8" Chef', min: 7.1, max: 8.4 },
    { label: '9"+ Slicer', min: 8.5, max: 15 }
  ];
  document.getElementById('rulerBar').innerHTML = rulerSteps
    .map((r) => `<div class="ruler-seg ${inches >= r.min && inches <= r.max ? 'is-match' : ''}">${r.label}</div>`)
    .join('');

  // What's in the Box
  const boxList = document.getElementById('boxContentsList');
  if (Array.isArray(product.boxContents) && product.boxContents.length) {
    boxList.innerHTML = product.boxContents.map((b) => `<li>${b}</li>`).join('');
  } else {
    document.getElementById('boxContentsWrap').hidden = true;
  }

  // Accordions
  document.getElementById('accDetailsDesc').textContent = `${product.title}. ${product.desc || ''}`.trim();
  document.getElementById('accDetailsSpecs').innerHTML = product.specs
    ? Object.entries(product.specs).map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')
    : '';
  document.getElementById('accWarrantyText').textContent = product.warranty || '';
  document.getElementById('accShippingText').textContent = cfg.shippingPolicy || '';
  document.getElementById('accCareText').textContent = product.care || '';

  document.querySelectorAll('.acc-trigger').forEach((tr) => tr.addEventListener('click', () => {
    const exp = tr.getAttribute('aria-expanded') === 'true';
    tr.setAttribute('aria-expanded', String(!exp));
    tr.nextElementSibling.hidden = exp;
  }));

  // Reviews & Upsells
  const reviewsGrid = document.getElementById('pdpReviewsGrid');
  if (Array.isArray(product.reviews) && product.reviews.length) {
    reviewsGrid.innerHTML = product.reviews.map((r) => `
      <article class="pdp-review-card">
        <div style="color:var(--gold);font-size:13px;margin-bottom:8px;">★★★★★</div>
        <p style="font-family:var(--serif);font-size:21px;line-height:1.35;margin-bottom:10px;">“${r.comment}”</p>
        <span style="font-size:12px;color:var(--muted);">${r.author} • ${r.role}</span>
      </article>`).join('');
  } else {
    document.getElementById('pdpReviewsWrap').hidden = true;
  }

  const upsellGrid = document.getElementById('pdpUpsellsGrid');
  const upsellList = (product.upsells || []).map((uid) => products.find((p) => p.id === uid)).filter(Boolean);
  if (upsellList.length) {
    upsellGrid.innerHTML = upsellList.map((u) => `
      <div class="upsell-card">
        <img src="${u.image}" alt="${u.shortTitle}">
        <div style="flex:1;min-width:0;">
          <a href="product.html?id=${encodeURIComponent(u.id)}" style="font-family:var(--serif);font-size:20px;display:block;">${u.shortTitle}</a>
          <span style="font-size:13px;color:var(--gold-bright);font-weight:600;">${formatInr(u.price)}</span>
        </div>
        <button class="add-btn" style="width:auto;padding:0 16px;min-height:38px;font-size:11px;" type="button" data-up-add="${u.id}">+ Add</button>
      </div>`).join('');
    upsellGrid.querySelectorAll('[data-up-add]').forEach((b) => b.addEventListener('click', () => {
      const up = products.find((x) => x.id === b.dataset.upAdd);
      if (up) {
        window.NofentraCart.add({ product: up, variant: up.variants?.[0]?.label || '', size: up.sizes?.[0] || '' });
        renderCart();
        openOverlay(cartDrawer);
      }
    }));
  } else {
    document.getElementById('pdpUpsellWrap').hidden = true;
  }

  // Wishlist toggle
  const pdpWishBtn = document.getElementById('pdpWishBtn');
  function syncWishBtn() {
    const saved = window.NofentraCart.getWishlist().includes(product.id);
    pdpWishBtn.classList.toggle('is-saved', saved);
    pdpWishBtn.textContent = saved ? '♥ Saved' : '♥ Save';
  }
  pdpWishBtn.addEventListener('click', () => {
    window.NofentraCart.toggleWishlist(product.id);
    syncWishBtn();
  });
  syncWishBtn();

  // Add to Cart + Sticky ATC Bar
  const addToCartBtn = document.getElementById('addToCartBtn');
  const stickyAddBtn = document.getElementById('stickyAddBtn');
  const stickyAtcBar = document.getElementById('stickyAtcBar');

  function handleAdd() {
    if (hasMultipleSizes && !selectedSize) {
      sizeError.textContent = cfg.selectSizePrompt || 'Please select a size';
      sizeError.hidden = false;
      sizeBlock.scrollIntoView({ behavior: 'smooth', block: 'center' });
      return;
    }
    window.NofentraCart.add({
      product,
      variant: selectedVariant ? selectedVariant.label : '',
      size: selectedSize || ''
    });
    renderCart();
    openOverlay(cartDrawer);
  }
  addToCartBtn.addEventListener('click', handleAdd);
  stickyAddBtn.addEventListener('click', handleAdd);

  window.addEventListener('scroll', () => {
    const rect = addToCartBtn.getBoundingClientRect();
    stickyAtcBar.classList.toggle('is-visible', rect.bottom < 0);
  }, { passive: true });

  // Cart Drawer
  const cartBadge = document.getElementById('cartBadge');
  const cartList = document.getElementById('cartList');
  const cartSubtotal = document.getElementById('cartSubtotal');
  const checkoutWaBtn = document.getElementById('checkoutWaBtn');
  const pdpShipMsg = document.getElementById('pdpShipMsg');

  function renderCart() {
    const items = window.NofentraCart.get();
    const totalCount = items.reduce((s, i) => s + (i.qty || 1), 0);
    cartBadge.textContent = String(totalCount);
    cartBadge.hidden = totalCount === 0;
    const totals = window.NofentraCart.totals();
    pdpShipMsg.textContent = totals.freeRemaining === 0 && totals.subtotal > 0
      ? 'Unlocked: Complimentary insured express shipping!'
      : `Add ${formatInr(totals.freeRemaining || totals.threshold)} for complimentary shipping.`;

    if (!items.length) {
      cartList.innerHTML = '<p style="font-size:13px;color:var(--muted);padding:24px 0;">Your bag is empty.</p>';
      cartSubtotal.textContent = '₹0';
      checkoutWaBtn.href = 'https://wa.me/910000000000';
      return;
    }

    cartList.innerHTML = items.map((item) => `
      <div class="cart-row">
        <img src="${item.image}" alt="${item.title}">
        <div class="cart-row-info">
          <strong>${item.title}</strong>
          <span>${[item.variant, item.size].filter(Boolean).join(' • ')}</span>
          <span style="color:var(--gold-bright);">${formatInr((item.price || 0) * (item.qty || 1))}</span>
          <div class="cart-qty">
            <button type="button" data-pqty="${item.key}" data-delta="-1">−</button>
            <span>${item.qty || 1}</span>
            <button type="button" data-pqty="${item.key}" data-delta="1">+</button>
          </div>
        </div>
        <button class="cart-row-rm" type="button" data-rm="${item.key}">Remove</button>
      </div>`).join('');

    cartList.querySelectorAll('[data-pqty]').forEach((b) => b.addEventListener('click', () => {
      window.NofentraCart.updateQty(b.dataset.pqty, Number(b.dataset.delta));
      renderCart();
    }));
    cartList.querySelectorAll('[data-rm]').forEach((b) => b.addEventListener('click', () => {
      window.NofentraCart.remove(b.dataset.rm);
      renderCart();
    }));

    cartSubtotal.textContent = formatInr(totals.subtotal);
    const summary = items.map((i, idx) => `${idx + 1}. ${i.title} (${[i.variant, i.size].filter(Boolean).join(', ')}) x${i.qty}`).join('\n');
    checkoutWaBtn.href = `https://wa.me/910000000000?text=${encodeURIComponent(`Hello Nofentra Team, I would like to order:\n${summary}\nTotal: ${formatInr(totals.total)}`)}`;
  }

  // Size Guide Modal & Overlays
  document.getElementById('guideTitle').textContent = cfg.sizeGuideTitle || 'Size Guide';
  document.getElementById('guideRows').innerHTML = (cfg.sizeGuideRows || [])
    .map((r) => `<div class="guide-row"><strong>${r.size}</strong><span>${r.ideal}</span></div>`).join('');

  const menuDrawer = document.getElementById('menuDrawer');
  const cartDrawer = document.getElementById('cartDrawer');
  const guideModal = document.getElementById('guideModal');

  function openOverlay(el) { el.classList.add('is-open'); el.setAttribute('aria-hidden', 'false'); }
  function closeOverlay(el) { el.classList.remove('is-open'); el.setAttribute('aria-hidden', 'true'); }

  document.getElementById('menuBtn').addEventListener('click', () => openOverlay(menuDrawer));
  document.getElementById('closeMenuBtn').addEventListener('click', () => closeOverlay(menuDrawer));
  document.getElementById('cartBtn').addEventListener('click', () => openOverlay(cartDrawer));
  document.getElementById('closeCartBtn').addEventListener('click', () => closeOverlay(cartDrawer));
  document.getElementById('openGuideBtn').addEventListener('click', () => openOverlay(guideModal));
  document.getElementById('closeGuideBtn').addEventListener('click', () => closeOverlay(guideModal));
  [menuDrawer, cartDrawer, guideModal].forEach((ov) => ov.addEventListener('click', (e) => { if (e.target === ov) closeOverlay(ov); }));
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') [menuDrawer, cartDrawer, guideModal].forEach(closeOverlay); });

  buildGallery(selectedVariant?.image || product.image);
  renderCart();
})();
