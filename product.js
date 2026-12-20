(() => {
  const products = window.PRODUCTS || [];
  const cfg = window.PDP_CONFIG || {};
  const params = new URLSearchParams(window.location.search);
  const id = params.get('id');
  const product = products.find((p) => p.id === id) || products[0];
  if (!product) return;

  const formatInr = (n) => `₹${Number(n || 0).toLocaleString('en-IN')}`;
  const displayName = product.shortTitle || product.title;
  document.title = `${displayName} — ${cfg.brandName || 'Nofentra'}`;

  const wordmark = document.getElementById('brandWordmark');
  if (wordmark && cfg.brandName) wordmark.textContent = cfg.brandName;

  // Product JSON-LD (no review/rating schema)
  const schemaEl = document.getElementById('productJsonLd');
  if (schemaEl) {
    schemaEl.textContent = JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'Product',
      name: displayName,
      image: product.image,
      description: product.desc || product.title,
      brand: { '@type': 'Brand', name: cfg.brandName || 'Nofentra' },
      offers: { '@type': 'Offer', priceCurrency: 'INR', price: product.price, availability: 'https://schema.org/InStock' }
    });
  }

  let selectedVariant = Array.isArray(product.variants) && product.variants.length ? product.variants[0] : null;
  const hasMultipleSizes = Array.isArray(product.sizes) && product.sizes.length > 1;
  let selectedSize = Array.isArray(product.sizes) && product.sizes.length === 1 ? product.sizes[0] : null;
  let slideIndex = 0;
  let activeGallery = [];

  const galleryStage = document.getElementById('galleryStage');
  const galleryTrack = document.getElementById('galleryTrack');
  const galleryDots = document.getElementById('galleryDots');
  const sizeError = document.getElementById('sizeError');

  // 3 & 4. Short 1-line serif name & single clear price
  document.getElementById('pdpTitle').textContent = displayName;
  document.getElementById('pdpPrice').textContent = formatInr(product.price);

  // 8. Editable Config Delivery Note & Subtle Underlined Consultation Link
  const deliveryEl = document.getElementById('deliveryNote');
  const consultEl = document.getElementById('consultLink');
  if (cfg.deliveryNote) deliveryEl.textContent = cfg.deliveryNote;
  else deliveryEl.hidden = true;

  if (cfg.consultationText) {
    consultEl.textContent = cfg.consultationText;
    consultEl.href = `https://wa.me/910000000000?text=${encodeURIComponent(`Hello Nofentra Team, I would like advice on ${displayName}.`)}`;
  } else {
    consultEl.hidden = true;
  }

  // 2. Clean Swipeable Gallery (Whole Product, Dots Below, Nothing On Image)
  function buildGallery(primary) {
    const base = Array.isArray(product.gallery) && product.gallery.length ? product.gallery : [product.image];
    const dedup = [];
    if (primary) dedup.push(primary);
    base.forEach((s) => { if (s && !dedup.includes(s)) dedup.push(s); });
    activeGallery = dedup.filter(Boolean);

    galleryTrack.innerHTML = activeGallery.map((src, i) => `
      <div class="gallery-slide">
        <img src="${src}" alt="${displayName} view ${i + 1}" ${i > 0 ? 'loading="lazy"' : ''} decoding="async">
      </div>`).join('');

    galleryDots.innerHTML = activeGallery.length > 1
      ? activeGallery.map((_, i) => `<button class="gallery-dot" type="button" aria-label="Show image ${i + 1}" aria-current="${i === 0}" data-slide="${i}"></button>`).join('')
      : '';

    galleryDots.querySelectorAll('.gallery-dot').forEach((d) => {
      d.addEventListener('click', () => goToSlide(Number(d.dataset.slide)));
    });
    goToSlide(0);
  }

  function goToSlide(index) {
    if (!activeGallery.length) return;
    slideIndex = ((index % activeGallery.length) + activeGallery.length) % activeGallery.length;
    galleryTrack.style.transform = `translate3d(-${slideIndex * 100}%, 0, 0)`;
    galleryDots.querySelectorAll('.gallery-dot').forEach((d, i) => d.setAttribute('aria-current', String(i === slideIndex)));
  }

  let touchStartX = 0;
  galleryStage.addEventListener('touchstart', (e) => { touchStartX = e.touches[0].clientX; }, { passive: true });
  galleryStage.addEventListener('touchend', (e) => {
    const dx = e.changedTouches[0].clientX - touchStartX;
    if (Math.abs(dx) > 40 && activeGallery.length > 1) goToSlide(dx < 0 ? slideIndex + 1 : slideIndex - 1);
  });

  // 5. Metal / Colour Round Swatches (hide cleanly if missing)
  const variantBlock = document.getElementById('variantBlock');
  const variantLabel = document.getElementById('variantLabel');
  const swatchRow = document.getElementById('swatchRow');
  if (Array.isArray(product.variants) && product.variants.length) {
    const lbl = product.variantLabel || 'Metal';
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

  // 6. Size Pills + Guide Link (hide cleanly if missing)
  const sizeBlock = document.getElementById('sizeBlock');
  const selectedSizeText = document.getElementById('selectedSizeText');
  const sizeRow = document.getElementById('sizeRow');
  if (Array.isArray(product.sizes) && product.sizes.length) {
    selectedSizeText.textContent = selectedSize || 'Select';
    sizeRow.innerHTML = product.sizes.map((s, idx) => `<button class="size-pill" type="button" aria-pressed="${s === selectedSize}" data-sz-idx="${idx}">${s}</button>`).join('');
    sizeRow.querySelectorAll('.size-pill').forEach((btn) => btn.addEventListener('click', () => {
      selectedSize = product.sizes[Number(btn.dataset.szIdx)];
      selectedSizeText.textContent = selectedSize;
      sizeError.hidden = true;
      sizeRow.querySelectorAll('.size-pill').forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
    }));
  } else {
    sizeBlock.hidden = true;
  }

  // 9. Accordions (hide cleanly when data is missing; all collapsed by default)
  const detailsItem = document.getElementById('accDetailsItem');
  const detailsText = [product.title, product.desc].filter(Boolean).join('. ');
  const specLines = [
    product.steelType ? `Steel: ${product.steelType}` : '',
    product.bladeLength ? `Blade Length: ${product.bladeLength}` : '',
    product.handleMaterial ? `Handle: ${product.handleMaterial}` : '',
    product.weight ? `Weight: ${product.weight}` : '',
    ...(Array.isArray(product.boxContents) ? product.boxContents.map((b) => `Included: ${b}`) : [])
  ].filter(Boolean);

  if (detailsText || specLines.length) {
    document.getElementById('accDetailsDesc').textContent = detailsText;
    document.getElementById('accDetailsSpecs').innerHTML = specLines.map((line) => `<li>${line}</li>`).join('');
  } else {
    detailsItem.hidden = true;
  }

  const warrantyItem = document.getElementById('accWarrantyItem');
  if (product.warranty) document.getElementById('accWarrantyText').textContent = product.warranty;
  else warrantyItem.hidden = true;

  const shippingItem = document.getElementById('accShippingItem');
  if (cfg.shippingPolicy) document.getElementById('accShippingText').textContent = cfg.shippingPolicy;
  else shippingItem.hidden = true;

  const careItem = document.getElementById('accCareItem');
  if (product.care) document.getElementById('accCareText').textContent = product.care;
  else careItem.hidden = true;

  document.querySelectorAll('.acc-trigger').forEach((tr) => tr.addEventListener('click', () => {
    const exp = tr.getAttribute('aria-expanded') === 'true';
    tr.setAttribute('aria-expanded', String(!exp));
    tr.nextElementSibling.hidden = exp;
  }));

  // 7. Solid Black Add to Cart Button + Inline Size Check
  const addToCartBtn = document.getElementById('addToCartBtn');
  addToCartBtn.addEventListener('click', () => {
    if (hasMultipleSizes && !selectedSize) {
      sizeError.textContent = cfg.selectSizePrompt || 'Please select a size';
      sizeError.hidden = false;
      return;
    }
    window.NofentraCart.add({
      product,
      variant: selectedVariant ? selectedVariant.label : '',
      size: selectedSize || '',
      engraving: window.NofentraCart.getSavedEngraving ? window.NofentraCart.getSavedEngraving() : ''
    });
    renderCart();
    openOverlay(cartDrawer);
  });

  // Cart Drawer & Existing Checkout Flow
  const cartBadge = document.getElementById('cartBadge');
  const cartList = document.getElementById('cartList');
  const cartSubtotal = document.getElementById('cartSubtotal');
  const cartTotalVal = document.getElementById('cartTotalVal');
  const pdpDiscRow = document.getElementById('pdpDiscRow');
  const pdpDiscVal = document.getElementById('pdpDiscVal');
  const checkoutWaBtn = document.getElementById('checkoutWaBtn');

  function renderCart() {
    const items = window.NofentraCart.get();
    const totalCount = items.reduce((s, i) => s + (i.qty || 1), 0);
    cartBadge.textContent = String(totalCount);
    cartBadge.hidden = totalCount === 0;
    const totals = window.NofentraCart.totals();

    if (!items.length) {
      cartList.innerHTML = '<p style="font-size:13px;color:var(--muted);padding:24px 0;">Your cart is empty.</p>';
      cartSubtotal.textContent = '₹0';
      cartTotalVal.textContent = '₹0';
      pdpDiscRow.style.display = 'none';
      checkoutWaBtn.href = 'https://wa.me/910000000000';
      return;
    }

    cartList.innerHTML = items.map((item) => `
      <div class="cart-row">
        <img src="${item.image}" alt="${item.title}" loading="lazy">
        <div class="cart-row-info">
          <strong>${item.title}</strong>
          <span>${[item.variant, item.size].filter(Boolean).join(' • ')}</span>
          <span style="color:var(--ink);font-weight:500;">${formatInr((item.price || 0) * (item.qty || 1))}</span>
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
    if (totals.discount > 0) {
      pdpDiscRow.style.display = 'flex';
      pdpDiscVal.textContent = `-${formatInr(totals.discount)}`;
    } else {
      pdpDiscRow.style.display = 'none';
    }
    cartTotalVal.textContent = formatInr(totals.total);
    const summary = items.map((i, idx) => `${idx + 1}. ${i.title} (${[i.variant, i.size].filter(Boolean).join(', ')}) x${i.qty}`).join('\n');
    checkoutWaBtn.href = `https://wa.me/910000000000?text=${encodeURIComponent(`Hello Nofentra Team, I would like to order:\n${summary}\nTotal: ${formatInr(totals.total)}`)}`;
  }

  // Size Guide Modal
  document.getElementById('guideTitle').textContent = cfg.sizeGuideTitle || 'Size Guide';
  document.getElementById('guideRows').innerHTML = (cfg.sizeGuideRows || [])
    .map((r) => `<div class="guide-row"><strong>${r.size}</strong><span>${r.ideal}</span></div>`).join('');

  // Shared Checkout Modal
  const pdpCheckoutModal = document.getElementById('pdpCheckoutModal');
  const pdpCheckoutForm = document.getElementById('pdpCheckoutForm');
  const pdpCoSuccess = document.getElementById('pdpCoSuccess');
  let pdpPay = 'UPI';

  document.querySelectorAll('[data-pdp-pay]').forEach((b) => b.addEventListener('click', () => {
    pdpPay = b.dataset.pdpPay;
    document.querySelectorAll('[data-pdp-pay]').forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
  }));

  document.getElementById('pdpOpenCheckoutBtn')?.addEventListener('click', () => {
    const items = window.NofentraCart.get();
    if (!items.length) return;
    closeOverlay(cartDrawer);
    pdpCheckoutForm.hidden = false;
    pdpCoSuccess.hidden = true;
    const totals = window.NofentraCart.totals();
    document.getElementById('pdpCoSummary').innerHTML = items.map((i) => `
      <div style="display:flex;justify-content:space-between;gap:8px;">
        <span>${i.title} × ${i.qty}</span>
        <strong>${formatInr((i.price || 0) * (i.qty || 1))}</strong>
      </div>`).join('');
    document.getElementById('pdpCoShip').textContent = totals.shipping === 0 ? 'Free' : formatInr(totals.shipping);
    document.getElementById('pdpCoTotal').textContent = formatInr(totals.total);
    openOverlay(pdpCheckoutModal);
  });

  pdpCheckoutForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const items = window.NofentraCart.get();
    const totals = window.NofentraCart.totals();
    const name = document.getElementById('pdpCoName').value.trim();
    const phone = document.getElementById('pdpCoPhone').value.trim();
    const address = `${document.getElementById('pdpCoAddress').value.trim()} (${document.getElementById('pdpCoPin').value.trim()})`;
    const ref = `NOF-${Math.floor(100000 + Math.random() * 900000)}`;
    const lines = items.map((i, idx) => `${idx + 1}. ${i.title} (${[i.variant, i.size].filter(Boolean).join(', ')}) x${i.qty}`).join('\n');
    document.getElementById('pdpCoReceiptText').textContent = `Order ${ref} for ${name} via ${pdpPay} (${formatInr(totals.total)}).`;
    document.getElementById('pdpCoWaReceipt').href = `https://wa.me/910000000000?text=${encodeURIComponent(`New Nofentra Order (${ref})\nCustomer: ${name} (${phone})\nShip to: ${address}\nPayment: ${pdpPay}\nTotal: ${formatInr(totals.total)}\n\n${lines}`)}`;
    window.NofentraCart.clear();
    renderCart();
    pdpCheckoutForm.hidden = true;
    pdpCoSuccess.hidden = false;
  });

  // Overlays
  const menuDrawer = document.getElementById('menuDrawer');
  const cartDrawer = document.getElementById('cartDrawer');
  const guideModal = document.getElementById('guideModal');

  function openOverlay(el) { if (el) { el.classList.add('is-open'); el.setAttribute('aria-hidden', 'false'); } }
  function closeOverlay(el) { if (el) { el.classList.remove('is-open'); el.setAttribute('aria-hidden', 'true'); } }

  document.getElementById('menuBtn').addEventListener('click', () => openOverlay(menuDrawer));
  document.getElementById('closeMenuBtn').addEventListener('click', () => closeOverlay(menuDrawer));
  document.getElementById('cartBtn').addEventListener('click', () => openOverlay(cartDrawer));
  document.getElementById('closeCartBtn').addEventListener('click', () => closeOverlay(cartDrawer));
  document.getElementById('openGuideBtn').addEventListener('click', () => openOverlay(guideModal));
  document.getElementById('closeGuideBtn').addEventListener('click', () => closeOverlay(guideModal));
  document.getElementById('pdpCloseCoBtn')?.addEventListener('click', () => closeOverlay(pdpCheckoutModal));
  [menuDrawer, cartDrawer, guideModal, pdpCheckoutModal].forEach((ov) => ov?.addEventListener('click', (e) => { if (e.target === ov) closeOverlay(ov); }));
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') [menuDrawer, cartDrawer, guideModal, pdpCheckoutModal].forEach(closeOverlay); });

  buildGallery(selectedVariant?.image || product.image);
  renderCart();
})();
