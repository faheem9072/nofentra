(() => {
  const PRODUCTS = window.PRODUCTS || [];
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const formatInr = (n) => `₹${Number(n || 0).toLocaleString('en-IN')}`;
  const cardThumb = (p) => (p && p.startsWith('assets/images/') && !p.includes('/cards/'))
    ? p.replace('assets/images/', 'assets/images/cards/')
    : p;

  // Hero Desktop Mouse Tilt Parallax (60fps transform-only)
  const heroTilt = document.getElementById('heroKnifeTilt');
  const finePointer = window.matchMedia('(pointer: fine)').matches;
  if (heroTilt && finePointer && !reducedMotion) {
    let rafId = 0;
    let tx = 0;
    let ty = 0;
    const applyTilt = () => {
      rafId = 0;
      heroTilt.style.transform = `translate3d(${(tx * 12).toFixed(2)}px, ${(ty * 8).toFixed(2)}px, 0) rotateY(${(tx * 5).toFixed(2)}deg) rotateX(${(-ty * 4).toFixed(2)}deg)`;
    };
    document.getElementById('hero')?.addEventListener('mousemove', (e) => {
      const r = e.currentTarget.getBoundingClientRect();
      tx = ((e.clientX - r.left) / r.width - 0.5) * 2;
      ty = ((e.clientY - r.top) / r.height - 0.5) * 2;
      if (!rafId) rafId = requestAnimationFrame(applyTilt);
    }, { passive: true });
    document.getElementById('hero')?.addEventListener('mouseleave', () => {
      tx = 0;
      ty = 0;
      if (!rafId) rafId = requestAnimationFrame(applyTilt);
    }, { passive: true });
  }

  // Card Renderer (lightweight lazy thumbs + on-hover secondary image prefetch + zero star ratings)
  function buildProductCard(p) {
    const secondImg = (Array.isArray(p.gallery) && p.gallery[1]) ? p.gallery[1] : p.image;
    const primarySrc = cardThumb(p.image);
    const secondarySrc = cardThumb(secondImg);
    const card = document.createElement('article');
    card.className = 'product-card';
    card.innerHTML = `
      <div class="product-media ${p.studio ? 'is-studio' : ''}">
        <span class="badge-blue">${p.badge}</span>
        <button class="qv-trigger" type="button" data-qv="${p.id}">Quick View</button>
        <a href="product.html?id=${encodeURIComponent(p.id)}" aria-label="View ${p.shortTitle || p.title}">
          <img class="img-primary" src="${primarySrc}" alt="${p.shortTitle || p.title}" loading="lazy" decoding="async">
          ${secondImg !== p.image ? `<img class="img-secondary" data-hover-src="${secondarySrc}" alt="${p.shortTitle || p.title} alternate view" decoding="async">` : ''}
        </a>
      </div>
      <div class="product-body">
        <span class="product-series">${p.series}</span>
        <h3 class="product-title"><a href="product.html?id=${encodeURIComponent(p.id)}">${p.shortTitle || p.title}</a></h3>
        <p class="product-spec">${p.bladeLength || p.spec}</p>
        <div class="product-foot">
          <span class="product-price">${formatInr(p.price)}</span>
          <button class="atc-pill" type="button" data-add="${p.id}">Add to Cart</button>
        </div>
      </div>
    `;
    const secEl = card.querySelector('.img-secondary');
    if (secEl) {
      const loadHover = () => {
        if (!secEl.getAttribute('src') && secEl.dataset.hoverSrc) {
          secEl.setAttribute('src', secEl.dataset.hoverSrc);
        }
      };
      card.addEventListener('pointerenter', loadHover, { once: true });
      card.addEventListener('focusin', loadHover, { once: true });
    }
    card.querySelector('[data-add]').addEventListener('click', () => addToCart(p.id));
    card.querySelector('[data-qv]').addEventListener('click', () => openQuickView(p.id));
    return card;
  }

  // 4. Customer Favorites Carousel
  const favTrack = document.getElementById('favTrack');
  if (favTrack) {
    PRODUCTS.filter((p) => p.bestSeller).forEach((p) => favTrack.appendChild(buildProductCard(p)));
  }
  document.getElementById('favPrev')?.addEventListener('click', () => favTrack?.scrollBy({ left: -320, behavior: 'smooth' }));
  document.getElementById('favNext')?.addEventListener('click', () => favTrack?.scrollBy({ left: 320, behavior: 'smooth' }));

  // 6A. Side-by-Side Compare Tool (2-3 Knives)
  const cmpSelects = [
    document.getElementById('cmpSelect0'),
    document.getElementById('cmpSelect1'),
    document.getElementById('cmpSelect2')
  ];
  const compareTableWrap = document.getElementById('compareTableWrap');

  cmpSelects.forEach((sel, idx) => {
    if (!sel) return;
    if (idx === 2) sel.innerHTML = '<option value="">+ Add 3rd Knife</option>';
    PRODUCTS.forEach((p) => {
      const opt = document.createElement('option');
      opt.value = p.id;
      opt.textContent = p.shortTitle || p.title;
      sel.appendChild(opt);
    });
    if (idx === 0) sel.value = 'knife-century-block';
    if (idx === 1) sel.value = 'knife-polywood-red';
    sel.addEventListener('change', renderCompareTable);
  });

  function renderCompareTable() {
    const chosen = cmpSelects
      .map((s) => PRODUCTS.find((p) => p.id === s?.value))
      .filter(Boolean);
    if (!compareTableWrap || !chosen.length) return;
    compareTableWrap.innerHTML = `
      <table class="compare-table">
        <tr><th>Blade</th>${chosen.map((p) => `<td><a href="product.html?id=${encodeURIComponent(p.id)}" style="color:var(--navy);font-weight:700;">${p.shortTitle}</a><div style="color:var(--blue);font-weight:700;">${formatInr(p.price)}</div></td>`).join('')}</tr>
        <tr><th>Blade Steel</th>${chosen.map((p) => `<td>${p.steelType}</td>`).join('')}</tr>
        <tr><th>Length</th>${chosen.map((p) => `<td>${p.bladeLength}</td>`).join('')}</tr>
        <tr><th>Handle</th>${chosen.map((p) => `<td>${p.handleMaterial}</td>`).join('')}</tr>
        <tr><th>Weight</th>${chosen.map((p) => `<td>${p.weight}</td>`).join('')}</tr>
        <tr><th>Best Use</th>${chosen.map((p) => `<td>${p.bestUse}</td>`).join('')}</tr>
        <tr><th>Action</th>${chosen.map((p) => `<td><button class="atc-pill" type="button" data-cmp-add="${p.id}">Add to Cart</button></td>`).join('')}</tr>
      </table>
    `;
    compareTableWrap.querySelectorAll('[data-cmp-add]').forEach((b) => b.addEventListener('click', () => addToCart(b.dataset.cmpAdd)));
  }
  renderCompareTable();

  // 6B. 3-Question Quiz
  const quizState = { style: 'allround', budget: 'all', hand: 'medium' };
  const quizMatchBox = document.getElementById('quizMatchBox');

  function renderQuiz() {
    if (!quizMatchBox) return;
    const match = PRODUCTS.map((p) => {
      let s = 0;
      if (p.quizTags?.style?.includes(quizState.style)) s += 4;
      if (p.quizTags?.hand?.includes(quizState.hand)) s += 2;
      if (quizState.budget === 'under2500' && p.price <= 2500) s += 3;
      else if (quizState.budget === '2500to8000' && p.price > 2500 && p.price <= 8000) s += 3;
      else if (quizState.budget === 'over8000' && p.price > 8000) s += 3;
      else if (quizState.budget === 'all') s += 1;
      return { p, s };
    }).sort((a, b) => b.s - a.s)[0]?.p;

    if (!match) return;
    quizMatchBox.innerHTML = `
      <img src="${cardThumb(match.image)}" alt="${match.shortTitle}" loading="lazy" decoding="async">
      <div style="flex:1;min-width:0;">
        <span style="font-size:10.5px;font-weight:700;letter-spacing:0.1em;text-transform:uppercase;color:var(--blue);">Recommended For You</span>
        <strong style="display:block;font-family:var(--serif);font-size:20px;color:var(--navy);">${match.shortTitle}</strong>
        <span style="font-size:13px;color:var(--body);">${formatInr(match.price)} • ${match.bestUse}</span>
      </div>
      <button class="atc-pill" type="button" id="quizAddBtn">Add</button>
    `;
    document.getElementById('quizAddBtn').addEventListener('click', () => addToCart(match.id));
  }

  document.querySelectorAll('.quiz-pills').forEach((g) => {
    const k = g.dataset.quiz;
    g.querySelectorAll('button').forEach((btn) => btn.addEventListener('click', () => {
      quizState[k] = btn.dataset.val;
      g.querySelectorAll('button').forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
      renderQuiz();
    }));
  });
  renderQuiz();

  // Collection Catalog Filter + Sort + Search
  const catalogGrid = document.getElementById('catalogGrid');
  const catalogCount = document.getElementById('catalogCount');
  const catalogSearch = document.getElementById('catalogSearch');
  const materialFilter = document.getElementById('materialFilter');
  const priceFilter = document.getElementById('priceFilter');
  const catalogSort = document.getElementById('catalogSort');
  const catBtns = [...document.querySelectorAll('#categoryFilterBar button')];
  let activeCat = 'all';

  function renderCatalog() {
    if (!catalogGrid) return;
    const q = (catalogSearch?.value || '').trim().toLowerCase();
    const mat = materialFilter?.value || 'all';
    const maxP = priceFilter?.value === 'all' ? Infinity : Number(priceFilter?.value || Infinity);
    const sort = catalogSort?.value || 'featured';

    let list = PRODUCTS.filter((p) => {
      if (activeCat !== 'all' && p.category !== activeCat) return false;
      if (p.price > maxP) return false;
      if (mat === 'wood') {
        const hm = (p.handleMaterial || '').toLowerCase();
        if (!hm.includes('wood') && !hm.includes('walnut') && !hm.includes('beech') && !hm.includes('ash') && !hm.includes('teak') && !hm.includes('timber')) return false;
      } else if (mat === 'poly') {
        const hm = (p.handleMaterial || '').toLowerCase();
        if (!hm.includes('polycarbonate') && !hm.includes('polymer')) return false;
      }
      if (q) {
        const txt = `${p.title} ${p.shortTitle} ${p.series} ${p.steelType} ${p.handleMaterial} ${p.bestUse}`.toLowerCase();
        if (!txt.includes(q)) return false;
      }
      return true;
    });

    if (sort === 'price-asc') list = [...list].sort((a, b) => a.price - b.price);
    else if (sort === 'price-desc') list = [...list].sort((a, b) => b.price - a.price);

    if (catalogCount) catalogCount.textContent = `(${list.length})`;
    catalogGrid.innerHTML = '';
    if (!list.length) {
      catalogGrid.innerHTML = '<div style="grid-column:1/-1;padding:40px;text-align:center;color:var(--muted);border:1px solid var(--line);border-radius:16px;">No knives match those filters.</div>';
      return;
    }
    list.forEach((p) => catalogGrid.appendChild(buildProductCard(p)));
  }

  function setCat(cat) {
    activeCat = cat;
    catBtns.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.filter === cat)));
    renderCatalog();
  }
  catBtns.forEach((b) => b.addEventListener('click', () => setCat(b.dataset.filter)));
  document.querySelectorAll('[data-cat-jump]').forEach((a) => a.addEventListener('click', () => {
    setCat(a.dataset.catJump);
    closeOverlay(mobileNavDrawer);
    closeOverlay(craftVideoModal);
  }));
  [catalogSearch, materialFilter, priceFilter, catalogSort].forEach((el) => el?.addEventListener('input', renderCatalog));
  catalogSort?.addEventListener('change', renderCatalog);

  const focusSearch = () => {
    document.getElementById('catalog')?.scrollIntoView({ behavior: 'smooth' });
    setTimeout(() => catalogSearch?.focus(), 350);
  };
  document.getElementById('searchJumpBtn')?.addEventListener('click', focusSearch);
  document.getElementById('mobSearchBtn')?.addEventListener('click', focusSearch);

  // Slide-in Mini Cart + Free Shipping + Upsell + Coupons
  const bagDrawer = document.getElementById('bagDrawer');
  const bagItems = document.getElementById('bagItems');
  const bagUpsells = document.getElementById('bagUpsells');
  const bagCount = document.getElementById('bagCount');
  const mobBagLabel = document.getElementById('mobBagLabel');
  const shippingMsg = document.getElementById('shippingMsg');
  const shippingFill = document.getElementById('shippingFill');
  const couponInput = document.getElementById('couponInput');
  const couponFeedback = document.getElementById('couponFeedback');

  function syncBag() {
    const items = window.NofentraCart.get();
    const count = items.reduce((s, i) => s + (i.qty || 1), 0);
    if (bagCount) bagCount.textContent = String(count);
    if (mobBagLabel) mobBagLabel.textContent = `Cart (${count})`;

    const totals = window.NofentraCart.totals();
    const pct = Math.min(100, Math.round((totals.subtotal / totals.threshold) * 100));
    if (shippingFill) shippingFill.style.width = `${pct}%`;
    if (shippingMsg) {
      shippingMsg.innerHTML = totals.freeRemaining === 0 && totals.subtotal > 0
        ? `<strong style="color:var(--blue);">Unlocked!</strong> Free insured express shipping`
        : `Add <strong style="color:var(--blue);">${formatInr(totals.freeRemaining || totals.threshold)}</strong> for free insured shipping`;
    }

    if (!items.length) {
      bagItems.innerHTML = '<div style="padding:36px 14px;text-align:center;color:var(--muted);border:1px dashed var(--line);border-radius:14px;">Your cart is empty.</div>';
    } else {
      bagItems.innerHTML = items.map((item) => `
        <div class="bag-item">
          <img src="${cardThumb(item.image)}" alt="${item.title}" loading="lazy" decoding="async">
          <div style="flex:1;min-width:0;">
            <strong style="display:block;font-size:13.5px;color:var(--navy);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${item.title}</strong>
            <span style="font-size:11.5px;color:var(--muted);display:block;">${[item.variant, item.size, item.engraving ? `Engrave: "${item.engraving}"` : ''].filter(Boolean).join(' • ')}</span>
            <div style="display:flex;align-items:center;justify-content:space-between;margin-top:6px;">
              <div class="qty-pill">
                <button type="button" data-qty="${item.key}" data-d="-1">−</button>
                <span>${item.qty || 1}</span>
                <button type="button" data-qty="${item.key}" data-d="1">+</button>
              </div>
              <span style="font-size:13px;font-weight:700;color:var(--navy);">${formatInr((item.price || 0) * (item.qty || 1))}</span>
              <button style="font-size:11.5px;color:var(--muted);text-decoration:underline;" type="button" data-rm="${item.key}">Remove</button>
            </div>
          </div>
        </div>
      `).join('');

      bagItems.querySelectorAll('[data-qty]').forEach((b) => b.addEventListener('click', () => {
        window.NofentraCart.updateQty(b.dataset.qty, Number(b.dataset.d));
        syncBag();
      }));
      bagItems.querySelectorAll('[data-rm]').forEach((b) => b.addEventListener('click', () => {
        window.NofentraCart.remove(b.dataset.rm);
        syncBag();
      }));
    }

    const inIds = new Set(items.map((i) => i.id));
    const upsells = PRODUCTS.filter((p) => !inIds.has(p.id) && p.price <= 2500).slice(0, 2);
    bagUpsells.innerHTML = upsells.length
      ? `<span style="font-size:11px;font-weight:700;letter-spacing:0.1em;text-transform:uppercase;color:var(--navy);">Complete Your Set</span>` +
        upsells.map((u) => `
          <div class="upsell-row">
            <span>${u.shortTitle} • <strong>${formatInr(u.price)}</strong></span>
            <button class="atc-pill" style="height:28px;padding:0 12px;font-size:11px;" type="button" data-up="${u.id}">+ Add</button>
          </div>`).join('')
      : '';
    bagUpsells.querySelectorAll('[data-up]').forEach((b) => b.addEventListener('click', () => addToCart(b.dataset.up)));

    document.getElementById('bagSubtotal').textContent = formatInr(totals.subtotal);
    const discRow = document.getElementById('discountRow');
    if (totals.discount > 0 && discRow) {
      discRow.style.display = 'flex';
      document.getElementById('bagDiscount').textContent = `-${formatInr(totals.discount)}`;
    } else if (discRow) discRow.style.display = 'none';
    document.getElementById('bagTotal').textContent = formatInr(totals.total);
  }

  document.getElementById('applyCouponBtn')?.addEventListener('click', () => {
    const res = window.NofentraCart.applyCoupon(couponInput?.value);
    if (couponFeedback) couponFeedback.textContent = res.message;
    syncBag();
  });

  function addToCart(id) {
    const p = PRODUCTS.find((x) => x.id === id);
    if (!p) return;
    window.NofentraCart.add({ product: p, variant: p.variants?.[0]?.label || '', size: p.sizes?.[0] || '' });
    syncBag();
    openOverlay(bagDrawer);
  }

  // Personalization Modal
  const personalizeModal = document.getElementById('personalizeModal');
  const engravingInput = document.getElementById('engravingInput');
  const engravingPreview = document.getElementById('engravingPreview');
  if (engravingInput) {
    engravingInput.value = window.NofentraCart.getSavedEngraving();
    engravingPreview.textContent = engravingInput.value || 'Your Name';
    engravingInput.addEventListener('input', () => {
      engravingPreview.textContent = engravingInput.value.trim() || 'Your Name';
    });
  }
  document.getElementById('personalizeForm')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const saved = window.NofentraCart.setSavedEngraving(engravingInput.value);
    const btn = document.getElementById('openPersonalizeBtn');
    if (btn) btn.textContent = saved ? `✦ Engraved: ${saved}` : '✦ Free Personalization';
    closeOverlay(personalizeModal);
  });

  // Quick View Modal
  const quickViewModal = document.getElementById('quickViewModal');
  const qvContent = document.getElementById('qvContent');
  function openQuickView(id) {
    const p = PRODUCTS.find((x) => x.id === id);
    if (!p || !qvContent) return;
    qvContent.innerHTML = `
      <div class="checkout-grid" style="margin-top:0;align-items:center;">
        <div style="border-radius:16px;overflow:hidden;background:var(--grey-card);aspect-ratio:4/3;">
          <img src="${p.image}" alt="${p.title}" style="width:100%;height:100%;object-fit:${p.studio ? 'contain' : 'cover'};padding:${p.studio ? '16px' : '0'};background:${p.studio ? '#fff' : 'transparent'};">
        </div>
        <div>
          <span class="eyebrow">${p.series}</span>
          <h3 id="qvTitle" style="font-family:var(--serif);font-size:30px;color:var(--navy);line-height:1.1;">${p.title}</h3>
          <p style="font-size:20px;font-weight:700;color:var(--blue);margin:10px 0;">${formatInr(p.price)}</p>
          <p style="font-size:14px;margin-bottom:14px;">${p.desc}</p>
          <p style="font-size:12.5px;color:var(--muted);margin-bottom:18px;">Steel: ${p.steelType} • Weight: ${p.weight}</p>
          <div style="display:flex;gap:10px;flex-wrap:wrap;">
            <button class="btn-primary" type="button" id="qvAddBtn">Add to Cart</button>
            <a class="btn-outline" href="product.html?id=${encodeURIComponent(p.id)}">Product Page →</a>
          </div>
        </div>
      </div>`;
    document.getElementById('qvAddBtn').addEventListener('click', () => { closeOverlay(quickViewModal); addToCart(p.id); });
    openOverlay(quickViewModal);
  }

  // Checkout Modal
  const checkoutModal = document.getElementById('checkoutModal');
  const checkoutForm = document.getElementById('checkoutForm');
  const coSuccess = document.getElementById('coSuccess');
  let selectedPay = 'UPI';

  document.querySelectorAll('.pay-tab').forEach((b) => b.addEventListener('click', () => {
    selectedPay = b.dataset.pay;
    document.querySelectorAll('.pay-tab').forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
  }));

  document.getElementById('openCheckoutBtn')?.addEventListener('click', () => {
    const items = window.NofentraCart.get();
    if (!items.length) return;
    closeOverlay(bagDrawer);
    checkoutForm.hidden = false;
    coSuccess.hidden = true;
    const totals = window.NofentraCart.totals();
    document.getElementById('coSummaryList').innerHTML = items.map((i) => `<div style="display:flex;justify-content:space-between;"><span>${i.title} × ${i.qty}</span><strong>${formatInr((i.price || 0) * (i.qty || 1))}</strong></div>`).join('');
    document.getElementById('coShipFee').textContent = totals.shipping === 0 ? 'Free' : formatInr(totals.shipping);
    document.getElementById('coTotal').textContent = formatInr(totals.total);
    document.getElementById('deliveryEst').textContent = new Date(Date.now() + 4 * 86400000).toLocaleDateString('en-IN', { weekday: 'short', month: 'short', day: 'numeric' });
    openOverlay(checkoutModal);
  });

  checkoutForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const items = window.NofentraCart.get();
    const totals = window.NofentraCart.totals();
    const name = document.getElementById('coName').value.trim();
    const phone = document.getElementById('coPhone').value.trim();
    const address = `${document.getElementById('coAddress').value.trim()} (${document.getElementById('coPin').value.trim()})`;
    const ref = `NOF-${Math.floor(100000 + Math.random() * 900000)}`;
    const lines = items.map((i, idx) => `${idx + 1}. ${i.title} (${[i.variant, i.size, i.engraving].filter(Boolean).join(', ')}) x${i.qty}`).join('\n');
    document.getElementById('coReceiptText').textContent = `Order ${ref} for ${name} via ${selectedPay} (${formatInr(totals.total)}). Your Brazilian blades dispatch within 48 hours.`;
    document.getElementById('coWaReceipt').href = `https://wa.me/910000000000?text=${encodeURIComponent(`New Nofentra Order (${ref})\nCustomer: ${name} (${phone})\nShip to: ${address}\nPayment: ${selectedPay}\nTotal: ${formatInr(totals.total)}\n\n${lines}`)}`;
    window.NofentraCart.clear();
    syncBag();
    checkoutForm.hidden = true;
    coSuccess.hidden = false;
  });

  document.getElementById('newsletterForm')?.addEventListener('submit', (e) => {
    e.preventDefault();
    window.NofentraCart.applyCoupon('BRAZIL10');
    if (couponInput) couponInput.value = 'BRAZIL10';
    const inp = document.getElementById('newsletterEmail');
    inp.value = '';
    inp.placeholder = 'BRAZIL10 unlocked!';
    syncBag();
  });

  // Overlays
  const mobileNavDrawer = document.getElementById('mobileNavDrawer');
  const craftVideoModal = document.getElementById('craftVideoModal');
  function openOverlay(el) { if (el) { el.classList.add('is-open'); el.setAttribute('aria-hidden', 'false'); } }
  function closeOverlay(el) { if (el) { el.classList.remove('is-open'); el.setAttribute('aria-hidden', 'true'); } }

  document.getElementById('mobileMenuBtn')?.addEventListener('click', () => openOverlay(mobileNavDrawer));
  document.getElementById('closeMobileNavBtn')?.addEventListener('click', () => closeOverlay(mobileNavDrawer));
  document.getElementById('openBagBtn')?.addEventListener('click', () => openOverlay(bagDrawer));
  document.getElementById('mobBagBtn')?.addEventListener('click', () => openOverlay(bagDrawer));
  document.getElementById('closeBagBtn')?.addEventListener('click', () => closeOverlay(bagDrawer));
  document.getElementById('openPersonalizeBtn')?.addEventListener('click', () => openOverlay(personalizeModal));
  document.getElementById('closePersonalizeBtn')?.addEventListener('click', () => closeOverlay(personalizeModal));
  document.getElementById('openCraftVideoBtn')?.addEventListener('click', () => openOverlay(craftVideoModal));
  document.getElementById('closeCraftVideoBtn')?.addEventListener('click', () => closeOverlay(craftVideoModal));
  document.getElementById('closeQvBtn')?.addEventListener('click', () => closeOverlay(quickViewModal));
  document.getElementById('closeCheckoutBtn')?.addEventListener('click', () => closeOverlay(checkoutModal));

  [mobileNavDrawer, bagDrawer, personalizeModal, quickViewModal, craftVideoModal, checkoutModal].forEach((ov) => {
    ov?.addEventListener('click', (e) => { if (e.target === ov) closeOverlay(ov); });
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') [mobileNavDrawer, bagDrawer, personalizeModal, quickViewModal, craftVideoModal, checkoutModal].forEach(closeOverlay);
  });

  // Lenis Smooth Scroll + GSAP ScrollTrigger Signature Anatomy Experience
  function initSignatureExperience() {
    const anatomySec = document.getElementById('anatomy');
    const camera = document.getElementById('anatomyCamera');
    const progressFill = document.getElementById('anatomyProgressFill');
    const buyCard = document.getElementById('anatomyBuyCard');
    const callouts = [...document.querySelectorAll('.anat-callout')];
    const stepTabs = [...document.querySelectorAll('.anat-tab')];
    const flagship = PRODUCTS.find((p) => p.id === 'knife-century-block') || PRODUCTS[0];

    // Configure Inline Instant-Buy Card inside Anatomy
    let selectedAnatSize = '8" Chef';
    const sizeBtns = [...document.querySelectorAll('.anat-size-pill')];
    const addBtn = document.getElementById('anatAddToCartBtn');
    const engInput = document.getElementById('anatEngravingInput');
    if (engInput && window.NofentraCart?.getSavedEngraving) {
      engInput.value = window.NofentraCart.getSavedEngraving();
    }
    sizeBtns.forEach((btn) => btn.addEventListener('click', () => {
      selectedAnatSize = btn.dataset.anatSize || '8" Chef';
      sizeBtns.forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
    }));
    addBtn?.addEventListener('click', () => {
      if (!flagship) return;
      const eng = engInput ? window.NofentraCart.setSavedEngraving(engInput.value) : '';
      window.NofentraCart.add({
        product: flagship,
        variant: flagship.variants?.[0]?.label || '',
        size: selectedAnatSize,
        engraving: eng
      });
      syncBag();
      openOverlay(bagDrawer);
    });

    // Subtle Scroll Reveal for Below-the-Fold Sections
    const reveals = [...document.querySelectorAll('.reveal')];
    if (reducedMotion || !('IntersectionObserver' in window)) {
      reveals.forEach((el) => el.classList.add('is-revealed'));
    } else {
      const io = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-revealed');
            io.unobserve(entry.target);
          }
        });
      }, { threshold: 0.08 });
      reveals.forEach((el) => io.observe(el));
    }

    const setAnatomyUI = (progress) => {
      const p = Math.max(0, Math.min(1, progress));
      if (progressFill) progressFill.style.transform = `scaleX(${p.toFixed(4)})`;

      let step = 0;
      if (p >= 0.88) step = 4;
      else if (p >= 0.72) step = 3;
      else if (p >= 0.52) step = 2;
      else if (p >= 0.30) step = 1;

      callouts.forEach((el, idx) => el.classList.toggle('is-active', step < 4 && idx === step));
      stepTabs.forEach((tab, idx) => tab.setAttribute('aria-selected', String(idx === step)));
      buyCard?.classList.toggle('is-visible', step === 4);
    };

    if (reducedMotion) {
      setAnatomyUI(1);
      return;
    }

    // Initialize Lenis Smooth Scroll if available
    let lenis = null;
    if (window.Lenis) {
      lenis = new window.Lenis({ duration: 1.1, smoothWheel: true, wheelMultiplier: 0.92 });
      if (window.gsap && window.ScrollTrigger) {
        lenis.on('scroll', window.ScrollTrigger.update);
        window.gsap.ticker.add((t) => lenis.raf(t * 1000));
        window.gsap.ticker.lagSmoothing(0);
      } else {
        const raf = (t) => { lenis.raf(t); requestAnimationFrame(raf); };
        requestAnimationFrame(raf);
      }
    }

    // Tap/click jump navigation across Anatomy stops
    const stopTargets = [0.20, 0.42, 0.62, 0.80, 0.97];
    stepTabs.forEach((tab) => tab.addEventListener('click', () => {
      if (!anatomySec) return;
      const idx = Number(tab.dataset.anatStep || 0);
      const maxDist = Math.max(1, anatomySec.offsetHeight - window.innerHeight);
      const y = anatomySec.offsetTop + maxDist * (stopTargets[idx] ?? 0);
      if (lenis) lenis.scrollTo(y, { duration: 0.9 });
      else window.scrollTo({ top: y, behavior: 'smooth' });
    }));

    // Hero Magnetic Subtle Hover
    if (finePointer) {
      document.querySelectorAll('.magnetic').forEach((btn) => {
        btn.addEventListener('mousemove', (e) => {
          const r = btn.getBoundingClientRect();
          const dx = (e.clientX - r.left - r.width / 2) * 0.16;
          const dy = (e.clientY - r.top - r.height / 2) * 0.16;
          btn.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0)`;
        });
        btn.addEventListener('mouseleave', () => { btn.style.transform = ''; });
      });
    }

    // Scrubbed Camera Keyframes (GSAP ScrollTrigger + MatchMedia)
    if (anatomySec && camera && window.gsap && window.ScrollTrigger) {
      const { gsap, ScrollTrigger } = window;
      gsap.registerPlugin(ScrollTrigger);
      const mm = gsap.matchMedia();

      mm.add('(min-width: 641px)', () => {
        const tl = gsap.timeline({
          defaults: { ease: 'power1.inOut', force3D: true },
          scrollTrigger: {
            trigger: anatomySec,
            start: 'top top',
            end: 'bottom bottom',
            scrub: 0.6,
            onUpdate: (self) => setAnatomyUI(self.progress)
          }
        });
        tl.fromTo(camera, { xPercent: 0, yPercent: 0, scale: 0.9, rotation: 0 }, { xPercent: 18, yPercent: -2, scale: 1.5, rotation: 21, duration: 0.22 })
          .to(camera, { xPercent: 28, yPercent: -14, scale: 1.85, rotation: 21, duration: 0.22 })
          .to(camera, { xPercent: -24, yPercent: 0, scale: 2.05, rotation: 21, duration: 0.20 })
          .to(camera, { xPercent: -42, yPercent: 6, scale: 1.9, rotation: 21, duration: 0.18 })
          .to(camera, { xPercent: -14, yPercent: 0, scale: 0.84, rotation: 8, duration: 0.18 });
      });

      mm.add('(max-width: 640px)', () => {
        const tlMob = gsap.timeline({
          defaults: { ease: 'power1.inOut', force3D: true },
          scrollTrigger: {
            trigger: anatomySec,
            start: 'top top',
            end: 'bottom bottom',
            scrub: 0.45,
            onUpdate: (self) => setAnatomyUI(self.progress)
          }
        });
        tlMob.fromTo(camera, { xPercent: 0, yPercent: -16, scale: 0.9, rotation: 0 }, { xPercent: 12, yPercent: -18, scale: 1.24, rotation: 21, duration: 0.22 })
          .to(camera, { xPercent: 18, yPercent: -24, scale: 1.38, rotation: 21, duration: 0.22 })
          .to(camera, { xPercent: -15, yPercent: -18, scale: 1.42, rotation: 21, duration: 0.20 })
          .to(camera, { xPercent: -24, yPercent: -16, scale: 1.35, rotation: 21, duration: 0.18 })
          .to(camera, { xPercent: 0, yPercent: -35, scale: 0.72, rotation: 10, duration: 0.18 });
      });
      setAnatomyUI(0);
      return;
    }

    // Native Scroll Fallback (identical scrubbed keyframes when CDN scripts are offline)
    if (anatomySec && camera) {
      const deskFrames = [
        [0.00, 0, 0, 0.9, 0],
        [0.22, 18, -2, 1.5, 21],
        [0.44, 28, -14, 1.85, 21],
        [0.64, -24, 0, 2.05, 21],
        [0.82, -42, 6, 1.9, 21],
        [1.00, -14, 0, 0.84, 8]
      ];
      const mobFrames = [
        [0.00, 0, -16, 0.9, 0],
        [0.22, 12, -18, 1.24, 21],
        [0.44, 18, -24, 1.38, 21],
        [0.64, -15, -18, 1.42, 21],
        [0.82, -24, -16, 1.35, 21],
        [1.00, 0, -35, 0.72, 10]
      ];
      const lerp = (a, b, t) => a + (b - a) * t;
      const onScrollFallback = () => {
        const rect = anatomySec.getBoundingClientRect();
        const maxDist = Math.max(1, anatomySec.offsetHeight - window.innerHeight);
        const p = Math.max(0, Math.min(1, -rect.top / maxDist));
        const frames = window.innerWidth <= 640 ? mobFrames : deskFrames;
        let i = 0;
        while (i < frames.length - 2 && p > frames[i + 1][0]) i++;
        const f0 = frames[i];
        const f1 = frames[i + 1];
        const lt = Math.max(0, Math.min(1, (p - f0[0]) / Math.max(0.0001, f1[0] - f0[0])));
        const xp = lerp(f0[1], f1[1], lt);
        const yp = lerp(f0[2], f1[2], lt);
        const sc = lerp(f0[3], f1[3], lt);
        const rot = lerp(f0[4], f1[4], lt);
        camera.style.transform = `translate3d(${xp.toFixed(2)}%, ${yp.toFixed(2)}%, 0) scale(${sc.toFixed(3)}) rotate(${rot.toFixed(2)}deg)`;
        setAnatomyUI(p);
      };
      window.addEventListener('scroll', onScrollFallback, { passive: true });
      window.addEventListener('resize', onScrollFallback, { passive: true });
      onScrollFallback();

      // Upgrade silently to Lenis + GSAP ScrollTrigger after initial fast paint (never blocks load)
      const loadScript = (src) => new Promise((res, rej) => {
        const sc = document.createElement('script');
        sc.src = src;
        sc.async = true;
        sc.onload = res;
        sc.onerror = rej;
        document.body.appendChild(sc);
      });
      setTimeout(() => {
        Promise.all([
          loadScript('https://cdn.jsdelivr.net/npm/lenis@1.1.18/dist/lenis.min.js'),
          loadScript('https://cdn.jsdelivr.net/npm/gsap@3.12.5/dist/gsap.min.js').then(() =>
            loadScript('https://cdn.jsdelivr.net/npm/gsap@3.12.5/dist/ScrollTrigger.min.js')
          )
        ]).then(() => {
          if (window.Lenis) {
            lenis = new window.Lenis({ duration: 1.05, smoothWheel: true, wheelMultiplier: 0.92 });
            if (window.gsap && window.ScrollTrigger) {
              lenis.on('scroll', window.ScrollTrigger.update);
              window.gsap.ticker.add((t) => lenis.raf(t * 1000));
              window.gsap.ticker.lagSmoothing(0);
            }
          }
        }).catch(() => {});
      }, 250);
    }
  }

  initSignatureExperience();
  renderCatalog();
  syncBag();
})();
