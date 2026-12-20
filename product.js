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

  // Dynamic SEO Schema (no ratings/reviews)
  const schemaEl = document.getElementById('productJsonLd');
  if (schemaEl) {
    schemaEl.textContent = JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'Product',
      name: product.title,
      image: product.image,
      description: product.desc,
      brand: { '@type': 'Brand', name: 'Nofentra' },
      offers: { '@type': 'Offer', priceCurrency: 'INR', price: product.price, availability: 'https://schema.org/InStock' }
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
  const pdpEngraving = document.getElementById('pdpEngraving');

  if (pdpEngraving) {
    pdpEngraving.value = window.NofentraCart.getSavedEngraving();
  }

  document.getElementById('pdpSeries').textContent = product.series;
  document.getElementById('pdpTitle').textContent = product.shortTitle || product.title;
  document.getElementById('pdpPrice').textContent = formatInr(product.price);
  document.getElementById('specSteel').textContent = product.steelType || 'DIN High-Carbon Steel';
  document.getElementById('specLength').textContent = product.bladeLength || product.spec;
  document.getElementById('specHandle').textContent = product.handleMaterial || 'Riveted';
  document.getElementById('specWeight').textContent = product.weight || 'Balanced';

  document.getElementById('stickyTitle').textContent = product.shortTitle || product.title;
  document.getElementById('stickyPrice').textContent = formatInr(product.price);
  document.getElementById('deliveryNote').textContent = cfg.deliveryNote || '';

  const consultLink = document.getElementById('consultLink');
  consultLink.textContent = cfg.consultationText || '';
  consultLink.href = `https://wa.me/910000000000?text=${encodeURIComponent(`Hello Nofentra Team, I need help with ${product.title}.`)}`;

  function buildGallery(primary) {
    const base = Array.isArray(product.gallery) && product.gallery.length ? product.gallery : [product.image];
    const dedup = [];
    if (primary) dedup.push(primary);
    base.forEach((s) => { if (s && !dedup.includes(s)) dedup.push(s); });
    activeGallery = dedup;

    galleryTrack.innerHTML = activeGallery.map((src, i) => `
      <div class="gallery-slide ${product.studio ? 'is-studio' : ''}">
        <img src="${src}" alt="${product.shortTitle || product.title} view ${i + 1}" decoding="async">
      </div>`).join('');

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
    galleryTrack.querySelectorAll('img').forEach((img) => {
      img.style.setProperty('--zx', `${((e.clientX - r.left) / r.width) * 100}%`);
      img.style.setProperty('--zy', `${((e.clientY - r.top) / r.height) * 100}%`);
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

  // Variants & Sizes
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

  // Box contents & Accordions
  const boxList = document.getElementById('boxContentsList');
  if (Array.isArray(product.boxContents) && product.boxContents.length) {
    boxList.innerHTML = product.boxContents.map((b) => `<li>${b}</li>`).join('');
  } else {
    document.getElementById('boxContentsWrap').hidden = true;
  }

  document.getElementById('accDetailsDesc').textContent = `${product.title}. ${product.desc || ''}`.trim();
  document.getElementById('accWarrantyText').textContent = product.warranty || '';
  document.getElementById('accShippingText').textContent = cfg.shippingPolicy || '';
  document.getElementById('accCareText').textContent = product.care || '';

  document.querySelectorAll('.acc-trigger').forEach((tr) => tr.addEventListener('click', () => {
    const exp = tr.getAttribute('aria-expanded') === 'true';
    tr.setAttribute('aria-expanded', String(!exp));
    tr.nextElementSibling.hidden = exp;
  }));

  // Complete the Set Upsells
  const upsellGrid = document.getElementById('pdpUpsellsGrid');
  const upsellList = (product.upsells || []).map((uid) => products.find((p) => p.id === uid)).filter(Boolean);
  if (upsellList.length) {
    upsellGrid.innerHTML = upsellList.map((u) => `
      <div class="upsell-card">
        <img src="${u.image}" alt="${u.shortTitle}">
        <div style="flex:1;min-width:0;">
          <a href="product.html?id=${encodeURIComponent(u.id)}" style="font-family:var(--serif);font-size:20px;color:var(--navy);display:block;">${u.shortTitle}</a>
          <span style="font-size:13px;color:var(--blue);font-weight:700;">${formatInr(u.price)}</span>
        </div>
        <button class="add-btn" style="margin-top:0;width:auto;padding:0 16px;min-height:38px;font-size:11px;" type="button" data-up-add="${u.id}">+ Add</button>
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

  // Add to Cart + Buy Now + Sticky Bar
  const addToCartBtn = document.getElementById('addToCartBtn');
  const buyNowBtn = document.getElementById('buyNowBtn');
  const stickyAddBtn = document.getElementById('stickyAddBtn');
  const stickyAtcBar = document.getElementById('stickyAtcBar');

  function addCurrentPdpItem() {
    if (hasMultipleSizes && !selectedSize) {
      sizeError.textContent = cfg.selectSizePrompt || 'Please select a size';
      sizeError.hidden = false;
      sizeBlock.scrollIntoView({ behavior: 'smooth', block: 'center' });
      return false;
    }
    const eng = pdpEngraving ? window.NofentraCart.setSavedEngraving(pdpEngraving.value) : '';
    window.NofentraCart.add({
      product,
      variant: selectedVariant ? selectedVariant.label : '',
      size: selectedSize || '',
      engraving: eng
    });
    renderCart();
    return true;
  }
  addToCartBtn.addEventListener('click', () => { if (addCurrentPdpItem()) openOverlay(cartDrawer); });
  stickyAddBtn.addEventListener('click', () => { if (addCurrentPdpItem()) openOverlay(cartDrawer); });
  buyNowBtn?.addEventListener('click', () => {
    if (addCurrentPdpItem()) openPdpCheckout();
  });

  window.addEventListener('scroll', () => {
    stickyAtcBar.classList.toggle('is-visible', addToCartBtn.getBoundingClientRect().bottom < 0);
  }, { passive: true });

  // Cart Drawer & Express Checkout
  const cartBadge = document.getElementById('cartBadge');
  const cartList = document.getElementById('cartList');
  const cartSubtotal = document.getElementById('cartSubtotal');
  const cartTotalVal = document.getElementById('cartTotalVal');
  const pdpDiscRow = document.getElementById('pdpDiscRow');
  const pdpDiscVal = document.getElementById('pdpDiscVal');
  const checkoutWaBtn = document.getElementById('checkoutWaBtn');
  const pdpShipMsg = document.getElementById('pdpShipMsg');
  const pdpShipFill = document.getElementById('pdpShipFill');
  const pdpCouponInput = document.getElementById('pdpCouponInput');
  const pdpCouponMsg = document.getElementById('pdpCouponMsg');

  function renderCart() {
    const items = window.NofentraCart.get();
    const totalCount = items.reduce((s, i) => s + (i.qty || 1), 0);
    cartBadge.textContent = String(totalCount);
    cartBadge.hidden = totalCount === 0;
    const totals = window.NofentraCart.totals();
    const pct = Math.min(100, Math.round((totals.subtotal / totals.threshold) * 100));
    if (pdpShipFill) pdpShipFill.style.width = `${pct}%`;
    pdpShipMsg.textContent = totals.freeRemaining === 0 && totals.subtotal > 0
      ? 'Unlocked: Complimentary insured shipping!'
      : `Add ${formatInr(totals.freeRemaining || totals.threshold)} for complimentary shipping.`;

    if (!items.length) {
      cartList.innerHTML = '<p style="font-size:13px;color:var(--muted);padding:24px 0;">Your cart is empty.</p>';
      cartSubtotal.textContent = '₹0';
      if (cartTotalVal) cartTotalVal.textContent = '₹0';
      if (pdpDiscRow) pdpDiscRow.style.display = 'none';
      checkoutWaBtn.href = 'https://wa.me/910000000000';
      return;
    }

    cartList.innerHTML = items.map((item) => `
      <div class="cart-row">
        <img src="${item.image}" alt="${item.title}">
        <div class="cart-row-info">
          <strong>${item.title}</strong>
          <span>${[item.variant, item.size, item.engraving ? `Engrave: "${item.engraving}"` : ''].filter(Boolean).join(' • ')}</span>
          <span style="color:var(--blue);font-weight:700;">${formatInr((item.price || 0) * (item.qty || 1))}</span>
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
    if (pdpDiscRow) {
      pdpDiscRow.style.display = totals.discount > 0 ? 'flex' : 'none';
      if (pdpDiscVal) pdpDiscVal.textContent = `-${formatInr(totals.discount)}`;
    }
    if (cartTotalVal) cartTotalVal.textContent = formatInr(totals.total);
    const summary = items.map((i, idx) => `${idx + 1}. ${i.title} (${[i.variant, i.size, i.engraving].filter(Boolean).join(', ')}) x${i.qty}`).join('\n');
    checkoutWaBtn.href = `https://wa.me/910000000000?text=${encodeURIComponent(`Hello Nofentra Team, I would like to order:\n${summary}\nTotal: ${formatInr(totals.total)}`)}`;
  }

  document.getElementById('pdpApplyCouponBtn')?.addEventListener('click', () => {
    const res = window.NofentraCart.applyCoupon(pdpCouponInput?.value);
    if (pdpCouponMsg) pdpCouponMsg.textContent = res.message;
    renderCart();
  });

  document.querySelectorAll('[data-pdp-promo]').forEach((chip) => {
    chip.addEventListener('click', () => {
      const code = chip.dataset.pdpPromo;
      if (pdpCouponInput) pdpCouponInput.value = code;
      const res = window.NofentraCart.applyCoupon(code);
      if (pdpCouponMsg) pdpCouponMsg.textContent = res.message;
      document.querySelectorAll('[data-pdp-promo]').forEach((c) => c.setAttribute('aria-pressed', String(c === chip && res.ok)));
      renderCart();
    });
  });

  const pdpCheckoutModal = document.getElementById('pdpCheckoutModal');
  const pdpCheckoutForm = document.getElementById('pdpCheckoutForm');
  const pdpCoSuccess = document.getElementById('pdpCoSuccess');
  let pdpPay = 'UPI';

  document.querySelectorAll('[data-pdp-pay]').forEach((b) => b.addEventListener('click', () => {
    pdpPay = b.dataset.pdpPay;
    document.querySelectorAll('[data-pdp-pay]').forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
    const upi = document.getElementById('pdpCoUpiId');
    if (upi) upi.hidden = pdpPay !== 'UPI';
  }));

  function openPdpCheckout() {
    const items = window.NofentraCart.get();
    if (!items.length || !pdpCheckoutModal) return;
    closeOverlay(cartDrawer);
    pdpCheckoutForm.hidden = false;
    pdpCoSuccess.hidden = true;
    document.getElementById('pdpCoStep3')?.classList.remove('is-active');
    const totals = window.NofentraCart.totals();
    document.getElementById('pdpCoSummary').innerHTML = items.map((i) => `
      <div style="display:flex;justify-content:space-between;gap:8px;">
        <span>${i.title} × ${i.qty}${i.engraving ? ` <em style="color:var(--blue);font-style:normal;">("${i.engraving}")</em>` : ''}</span>
        <strong>${formatInr((i.price || 0) * (i.qty || 1))}</strong>
      </div>`).join('');
    document.getElementById('pdpCoShip').textContent = totals.shipping === 0 ? 'Free' : formatInr(totals.shipping);
    document.getElementById('pdpCoTotal').textContent = formatInr(totals.total);
    document.getElementById('pdpDeliveryEst').textContent = new Date(Date.now() + 4 * 86400000).toLocaleDateString('en-IN', { weekday: 'short', month: 'short', day: 'numeric' });
    openOverlay(pdpCheckoutModal);
  }

  document.getElementById('pdpOpenCheckoutBtn')?.addEventListener('click', openPdpCheckout);
  document.getElementById('pdpCloseCoBtn')?.addEventListener('click', () => closeOverlay(pdpCheckoutModal));
  document.getElementById('pdpCoDoneBtn')?.addEventListener('click', () => closeOverlay(pdpCheckoutModal));

  pdpCheckoutForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const items = window.NofentraCart.get();
    const totals = window.NofentraCart.totals();
    const name = document.getElementById('pdpCoName').value.trim();
    const phone = document.getElementById('pdpCoPhone').value.trim();
    const address = `${document.getElementById('pdpCoAddress').value.trim()} (${document.getElementById('pdpCoPin').value.trim()})`;
    const ref = `NOF-${Math.floor(100000 + Math.random() * 900000)}`;
    const lines = items.map((i, idx) => `${idx + 1}. ${i.title} (${[i.variant, i.size, i.engraving].filter(Boolean).join(', ')}) x${i.qty}`).join('\n');
    document.getElementById('pdpCoReceiptText').textContent = `Order ${ref} for ${name} via ${pdpPay} (${formatInr(totals.total)}). Your Brazilian blades dispatch within 48 hours in insured archival packaging.`;
    document.getElementById('pdpCoWaReceipt').href = `https://wa.me/910000000000?text=${encodeURIComponent(`New Nofentra Order (${ref})\nCustomer: ${name} (${phone})\nShip to: ${address}\nPayment: ${pdpPay}\nTotal: ${formatInr(totals.total)}\n\n${lines}`)}`;
    window.NofentraCart.clear();
    renderCart();
    document.getElementById('pdpCoStep3')?.classList.add('is-active');
    pdpCheckoutForm.hidden = true;
    pdpCoSuccess.hidden = false;
  });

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
  [menuDrawer, cartDrawer, guideModal, pdpCheckoutModal].forEach((ov) => ov?.addEventListener('click', (e) => { if (e.target === ov) closeOverlay(ov); }));
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') [menuDrawer, cartDrawer, guideModal, pdpCheckoutModal].forEach(closeOverlay); });

  buildGallery(selectedVariant?.image || product.image);
  renderCart();
})();
