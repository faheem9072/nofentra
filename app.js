// ==========================================================================
// Nofentra — Interactive E-Commerce Storefront Logic
// ==========================================================================
(() => {
  const PRODUCTS = window.PRODUCTS || [];
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = window.matchMedia('(pointer: fine)').matches;

  const formatInr = (n) => `₹${Number(n || 0).toLocaleString('en-IN')}`;

  // ---------- 1. Preloader ----------
  const preloader = document.getElementById('preloader');
  const hidePreloader = () => preloader && preloader.classList.add('is-done');
  if (reducedMotion) {
    hidePreloader();
  } else {
    window.addEventListener('load', () => setTimeout(hidePreloader, 420));
    setTimeout(hidePreloader, 1200);
  }

  // ---------- 2. Header Scroll & Mobile Navigation ----------
  const header = document.getElementById('siteHeader');
  const syncHeader = () => header && header.classList.toggle('is-scrolled', window.scrollY > 36);
  window.addEventListener('scroll', syncHeader, { passive: true });
  syncHeader();

  // ---------- 3. Custom Cursor & Magnetic Buttons ----------
  const cursorEl = document.getElementById('customCursor');
  if (finePointer && !reducedMotion && cursorEl) {
    document.addEventListener('pointermove', (e) => {
      cursorEl.classList.add('is-active');
      cursorEl.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`;
    }, { passive: true });

    document.addEventListener('pointerover', (e) => {
      const target = e.target.closest('a, button, select, input, .col-card');
      cursorEl.classList.toggle('is-hover', Boolean(target));
    });

    document.querySelectorAll('.magnetic').forEach((btn) => {
      btn.addEventListener('pointermove', (e) => {
        const r = btn.getBoundingClientRect();
        const dx = (e.clientX - r.left - r.width / 2) * 0.2;
        const dy = (e.clientY - r.top - r.height / 2) * 0.25;
        btn.style.transform = `translate(${dx.toFixed(1)}px, ${dy.toFixed(1)}px)`;
      });
      btn.addEventListener('pointerleave', () => {
        btn.style.transform = '';
      });
    });
  }

  // ---------- 4. Hero Mouse Parallax, Three.js 3D Blade & Ember Sparks ----------
  const heroEl = document.getElementById('hero');
  const heroImg = document.getElementById('heroBladeImg');
  let targetMouseX = 0;
  let targetMouseY = 0;

  if (heroEl && !reducedMotion) {
    heroEl.addEventListener('pointermove', (e) => {
      const r = heroEl.getBoundingClientRect();
      const nx = ((e.clientX - r.left) / r.width - 0.5) * 2;
      const ny = ((e.clientY - r.top) / r.height - 0.5) * 2;
      targetMouseX = nx;
      targetMouseY = ny;
      if (heroImg) {
        heroImg.style.setProperty('--rx', `${(-ny * 5.5).toFixed(2)}deg`);
        heroImg.style.setProperty('--ry', `${(nx * 7.5).toFixed(2)}deg`);
      }
    }, { passive: true });
    heroEl.addEventListener('pointerleave', () => {
      targetMouseX = 0;
      targetMouseY = 0;
      if (heroImg) {
        heroImg.style.setProperty('--rx', '0deg');
        heroImg.style.setProperty('--ry', '0deg');
      }
    });
  }

  // Ember Spark Particle Canvas
  const sparksCanvas = document.getElementById('sparksCanvas');
  if (sparksCanvas && !reducedMotion) {
    const ctx = sparksCanvas.getContext('2d');
    let sw = 0;
    let sh = 0;
    const sparks = Array.from({ length: 38 }, () => ({
      x: Math.random(),
      y: Math.random(),
      r: 0.8 + Math.random() * 2.1,
      vy: 0.0005 + Math.random() * 0.0014,
      vx: (Math.random() - 0.5) * 0.0006,
      alpha: 0.2 + Math.random() * 0.65
    }));
    const resizeSparks = () => {
      sw = sparksCanvas.width = sparksCanvas.offsetWidth || window.innerWidth;
      sh = sparksCanvas.height = sparksCanvas.offsetHeight || window.innerHeight;
    };
    resizeSparks();
    window.addEventListener('resize', resizeSparks, { passive: true });

    const drawSparks = () => {
      if (ctx) {
        ctx.clearRect(0, 0, sw, sh);
        sparks.forEach((s) => {
          s.y -= s.vy;
          s.x += s.vx + targetMouseX * 0.00025;
          if (s.y < -0.05) { s.y = 1.05; s.x = Math.random(); }
          ctx.beginPath();
          ctx.arc(s.x * sw, s.y * sh, s.r, 0, Math.PI * 2);
          ctx.fillStyle = s.r > 2 ? `rgba(239, 108, 47, ${s.alpha})` : `rgba(212, 162, 83, ${s.alpha})`;
          ctx.fill();
        });
      }
      requestAnimationFrame(drawSparks);
    };
    requestAnimationFrame(drawSparks);
  }

  // Optional Three.js subtle metallic ember ring & 3D blade glint behind hero
  window.addEventListener('load', () => {
    const threeCanvas = document.getElementById('heroThreeCanvas');
    if (reducedMotion || !threeCanvas || !window.THREE) return;
    try {
      const THREE = window.THREE;
      const renderer = new THREE.WebGLRenderer({ canvas: threeCanvas, alpha: true, antialias: true });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.setSize(threeCanvas.offsetWidth || window.innerWidth, threeCanvas.offsetHeight || window.innerHeight, false);

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(42, (threeCanvas.offsetWidth || window.innerWidth) / (threeCanvas.offsetHeight || window.innerHeight), 0.1, 100);
      camera.position.set(0, 0, 7.5);

      const light1 = new THREE.PointLight(0xd4a253, 2.2, 24);
      light1.position.set(3, 3, 4);
      const light2 = new THREE.PointLight(0x8aa4d6, 1.4, 24);
      light2.position.set(-4, -2, 3);
      scene.add(light1, light2);

      // Subtle architectural metallic orbit rings framing the hero blade
      const ringGeo = new THREE.TorusGeometry(2.65, 0.012, 16, 100);
      const ringMat = new THREE.MeshStandardMaterial({ color: 0xd4a253, metalness: 0.9, roughness: 0.25, transparent: true, opacity: 0.35 });
      const ring = new THREE.Mesh(ringGeo, ringMat);
      scene.add(ring);

      const animate = () => {
        ring.rotation.x += (targetMouseY * 0.45 - ring.rotation.x) * 0.05;
        ring.rotation.y += (targetMouseX * 0.55 - ring.rotation.y) * 0.05;
        ring.rotation.z += 0.0025;
        renderer.render(scene, camera);
        requestAnimationFrame(animate);
      };
      requestAnimationFrame(animate);
    } catch {
      // Non-critical visual enhancement
    }
  });

  // ---------- 5. Smooth Scroll (Lenis) & Scroll-Driven Craft Story ----------
  const craftSteps = [...document.querySelectorAll('.craft-step')];
  const forgeStoryImg = document.getElementById('forgeStoryImg');

  if ('IntersectionObserver' in window && craftSteps.length) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          craftSteps.forEach((s) => s.classList.toggle('is-active', s === entry.target));
          const imgSrc = entry.target.dataset.forgeImg;
          if (forgeStoryImg && imgSrc && !forgeStoryImg.src.endsWith(imgSrc)) {
            forgeStoryImg.style.opacity = '0.65';
            setTimeout(() => {
              forgeStoryImg.src = imgSrc;
              forgeStoryImg.style.opacity = '1';
            }, 150);
          }
        }
      });
    }, { threshold: 0.55 });
    craftSteps.forEach((s) => io.observe(s));
  }

  window.addEventListener('load', () => {
    if (reducedMotion) return;
    try {
      if (window.Lenis) {
        const lenis = new window.Lenis({ duration: 1.05, smoothWheel: true });
        function raf(time) { lenis.raf(time); requestAnimationFrame(raf); }
        requestAnimationFrame(raf);
      }
      if (window.gsap && window.ScrollTrigger) {
        window.gsap.registerPlugin(window.ScrollTrigger);
        window.gsap.from('.col-card', {
          scrollTrigger: { trigger: '.collections-grid', start: 'top 84%' },
          y: 24, opacity: 0, duration: 0.65, stagger: 0.1, clearProps: 'transform,opacity'
        });
      }
    } catch {
      // Safe fallback
    }
  });

  // ---------- 6. Shared Card Builder ----------
  function buildKnifeCard(item) {
    const wishlist = new Set(window.NofentraCart.getWishlist());
    const compare = new Set(window.NofentraCart.getCompare());
    const inWish = wishlist.has(item.id);
    const inCmp = compare.has(item.id);

    const card = document.createElement('article');
    card.className = 'knife-card';
    card.innerHTML = `
      <div class="knife-card-media ${item.studio ? 'is-studio' : ''}">
        <a href="product.html?id=${encodeURIComponent(item.id)}" aria-label="View ${item.shortTitle || item.title}">
          <img src="${item.image}" alt="${item.shortTitle || item.title}" decoding="async">
        </a>
        <div class="card-float-actions">
          <button class="card-mini-btn ${inWish ? 'is-active' : ''}" type="button" data-wish="${item.id}" title="Save to Wishlist" aria-label="Save to Wishlist">♥</button>
          <button class="card-mini-btn ${inCmp ? 'is-active' : ''}" type="button" data-cmp="${item.id}" title="Compare Blade" aria-label="Compare Blade">⇄</button>
          <button class="card-mini-btn" type="button" data-qv="${item.id}" title="Quick View" aria-label="Quick View">⊕</button>
        </div>
      </div>
      <div class="knife-card-body">
        <span class="knife-card-series">${item.series}</span>
        <h3 class="knife-card-title"><a href="product.html?id=${encodeURIComponent(item.id)}">${item.shortTitle || item.title}</a></h3>
        <p class="knife-card-spec">${item.bladeLength || item.spec} • ${item.steelType || 'High-Carbon Steel'}</p>
        <div class="knife-card-foot">
          <span class="knife-card-price">${formatInr(item.price)}</span>
          <button class="card-add-btn" type="button" data-add="${item.id}">Add to Bag</button>
        </div>
      </div>
    `;

    card.querySelector('[data-add]').addEventListener('click', () => addToBag(item.id));
    card.querySelector('[data-wish]').addEventListener('click', () => {
      window.NofentraCart.toggleWishlist(item.id);
      syncWishlistBadge();
      renderAllProductViews();
    });
    card.querySelector('[data-cmp]').addEventListener('click', () => {
      window.NofentraCart.toggleCompare(item.id);
      syncCompareBar();
      renderAllProductViews();
    });
    card.querySelector('[data-qv]').addEventListener('click', () => openQuickView(item.id));
    return card;
  }

  // ---------- 7. Best Sellers Carousel ----------
  const bestsellerTrack = document.getElementById('bestsellerTrack');
  function renderBestSellers() {
    if (!bestsellerTrack) return;
    bestsellerTrack.innerHTML = '';
    PRODUCTS.filter((p) => p.bestSeller).forEach((p) => bestsellerTrack.appendChild(buildKnifeCard(p)));
  }
  document.getElementById('bsPrev')?.addEventListener('click', () => {
    bestsellerTrack?.scrollBy({ left: -340, behavior: 'smooth' });
  });
  document.getElementById('bsNext')?.addEventListener('click', () => {
    bestsellerTrack?.scrollBy({ left: 340, behavior: 'smooth' });
  });

  // ---------- 8. Interactive Knife Finder Quiz ----------
  const quizState = { style: 'allround', budget: 'all', hand: 'medium' };
  const quizResultsEl = document.getElementById('quizResults');

  function renderQuiz() {
    if (!quizResultsEl) return;
    const scored = PRODUCTS.map((p) => {
      let score = 0;
      const tags = p.quizTags || { style: [], hand: [] };
      if (tags.style.includes(quizState.style)) score += 4;
      if (tags.hand.includes(quizState.hand)) score += 2;
      if (quizState.budget === 'under2500' && p.price <= 2500) score += 3;
      else if (quizState.budget === '2500to8000' && p.price > 2500 && p.price <= 8000) score += 3;
      else if (quizState.budget === 'over8000' && p.price > 8000) score += 3;
      else if (quizState.budget === 'all') score += 1;
      if (p.bestSeller) score += 0.5;
      return { p, score };
    })
      .sort((a, b) => b.score - a.score)
      .slice(0, 2)
      .map((x) => x.p);

    quizResultsEl.innerHTML = '';
    scored.forEach((p) => quizResultsEl.appendChild(buildKnifeCard(p)));
  }

  document.querySelectorAll('.quiz-pills').forEach((group) => {
    const key = group.dataset.quiz;
    group.querySelectorAll('button').forEach((btn) => {
      btn.addEventListener('click', () => {
        quizState[key] = btn.dataset.val;
        group.querySelectorAll('button').forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
        renderQuiz();
      });
    });
  });

  // ---------- 9. Complete Shop Catalog + Multi-Filters + Live Search Suggestions ----------
  const catalogGrid = document.getElementById('catalogGrid');
  const catalogCountText = document.getElementById('catalogCountText');
  const catalogSearch = document.getElementById('catalogSearch');
  const searchSuggestions = document.getElementById('searchSuggestions');
  const materialFilter = document.getElementById('materialFilter');
  const priceFilter = document.getElementById('priceFilter');
  const catalogSort = document.getElementById('catalogSort');
  const filterBtns = [...document.querySelectorAll('#categoryFilterBar button')];

  let activeCat = 'all';
  let wishlistOnly = false;

  function renderCatalog() {
    if (!catalogGrid) return;
    const q = (catalogSearch?.value || '').trim().toLowerCase();
    const mat = materialFilter?.value || 'all';
    const maxPrice = priceFilter?.value === 'all' ? Infinity : Number(priceFilter?.value || Infinity);
    const sort = catalogSort?.value || 'featured';
    const wishlist = new Set(window.NofentraCart.getWishlist());

    let list = PRODUCTS.filter((p) => {
      if (wishlistOnly && !wishlist.has(p.id)) return false;
      if (activeCat !== 'all' && p.category !== activeCat) return false;
      if (p.price > maxPrice) return false;
      if (mat === 'wood') {
        const hm = (p.handleMaterial || '').toLowerCase();
        if (!hm.includes('wood') && !hm.includes('walnut') && !hm.includes('beech') && !hm.includes('ash') && !hm.includes('teak')) return false;
      } else if (mat === 'poly') {
        const hm = (p.handleMaterial || '').toLowerCase();
        if (!hm.includes('polycarbonate') && !hm.includes('polymer')) return false;
      }
      if (q) {
        const blob = `${p.title} ${p.shortTitle} ${p.series} ${p.desc} ${p.steelType} ${p.handleMaterial}`.toLowerCase();
        if (!blob.includes(q)) return false;
      }
      return true;
    });

    if (sort === 'price-asc') list = [...list].sort((a, b) => a.price - b.price);
    else if (sort === 'price-desc') list = [...list].sort((a, b) => b.price - a.price);

    if (catalogCountText) {
      catalogCountText.textContent = wishlistOnly ? `${list.length} saved.` : `${list.length} knives.`;
    }
    catalogGrid.innerHTML = '';

    if (!list.length) {
      catalogGrid.innerHTML = `<div style="grid-column:1/-1;padding:48px 20px;text-align:center;color:var(--steel-dim);border:1px solid var(--line);border-radius:18px;">
        No matching knives found. Try clearing filters or resetting search.
      </div>`;
      return;
    }
    list.forEach((p) => catalogGrid.appendChild(buildKnifeCard(p)));
  }

  function renderAllProductViews() {
    renderBestSellers();
    renderQuiz();
    renderCatalog();
  }

  function setCatFilter(cat) {
    activeCat = cat;
    wishlistOnly = false;
    document.getElementById('wishlistFilterBtn')?.classList.remove('is-active');
    filterBtns.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.filter === cat)));
    renderCatalog();
  }

  filterBtns.forEach((btn) => btn.addEventListener('click', () => setCatFilter(btn.dataset.filter)));
  document.querySelectorAll('[data-nav-filter]').forEach((a) => {
    a.addEventListener('click', () => {
      setCatFilter(a.dataset.navFilter);
      closeOverlay(mobileNavDrawer);
    });
  });

  materialFilter?.addEventListener('change', renderCatalog);
  priceFilter?.addEventListener('change', renderCatalog);
  catalogSort?.addEventListener('change', renderCatalog);

  // Live search + autocomplete suggestions
  catalogSearch?.addEventListener('input', () => {
    renderCatalog();
    const q = catalogSearch.value.trim().toLowerCase();
    if (!q || !searchSuggestions) {
      if (searchSuggestions) searchSuggestions.hidden = true;
      return;
    }
    const hits = PRODUCTS.filter((p) =>
      `${p.shortTitle} ${p.title} ${p.series} ${p.handleMaterial}`.toLowerCase().includes(q)
    ).slice(0, 5);
    if (!hits.length) {
      searchSuggestions.hidden = true;
      return;
    }
    searchSuggestions.innerHTML = hits
      .map((h) => `<button type="button" data-pick="${h.id}"><span>${h.shortTitle || h.title}</span><span style="color:var(--gold);">${formatInr(h.price)}</span></button>`)
      .join('');
    searchSuggestions.hidden = false;
    searchSuggestions.querySelectorAll('button').forEach((b) => {
      b.addEventListener('click', () => {
        window.location.href = `product.html?id=${encodeURIComponent(b.dataset.pick)}`;
      });
    });
  });

  document.addEventListener('click', (e) => {
    if (searchSuggestions && !e.target.closest('.search-suggest-wrap')) {
      searchSuggestions.hidden = true;
    }
  });

  const focusSearch = () => {
    document.getElementById('catalog')?.scrollIntoView({ behavior: 'smooth' });
    setTimeout(() => catalogSearch?.focus(), 350);
  };
  document.getElementById('searchJumpBtn')?.addEventListener('click', focusSearch);
  document.getElementById('mobSearchBtn')?.addEventListener('click', focusSearch);

  // Wishlist Toggle
  const wishlistCountEl = document.getElementById('wishlistCount');
  function syncWishlistBadge() {
    const count = window.NofentraCart.getWishlist().length;
    if (wishlistCountEl) {
      wishlistCountEl.textContent = String(count);
      wishlistCountEl.hidden = count === 0;
    }
  }
  document.getElementById('wishlistFilterBtn')?.addEventListener('click', () => {
    wishlistOnly = !wishlistOnly;
    document.getElementById('catalog')?.scrollIntoView({ behavior: 'smooth' });
    renderCatalog();
  });

  // ---------- 10. Quick View Modal ----------
  const quickViewModal = document.getElementById('quickViewModal');
  const qvContent = document.getElementById('qvContent');
  function openQuickView(id) {
    const p = PRODUCTS.find((x) => x.id === id);
    if (!p || !qvContent) return;
    qvContent.innerHTML = `
      <div class="checkout-grid" style="margin-top:0;align-items:center;">
        <div style="border-radius:16px;overflow:hidden;background:#0b0c10;aspect-ratio:4/3;">
          <img src="${p.image}" alt="${p.title}" style="width:100%;height:100%;object-fit:${p.studio ? 'contain' : 'cover'};padding:${p.studio ? '16px' : '0'};background:${p.studio ? '#fff' : 'transparent'};">
        </div>
        <div>
          <p class="eyebrow" style="margin-bottom:8px;">${p.series}</p>
          <h3 id="qvTitle" style="font-family:var(--serif);font-size:32px;line-height:1.1;">${p.title}</h3>
          <p style="font-size:20px;font-weight:700;color:var(--gold-bright);margin:10px 0 14px;">${formatInr(p.price)}</p>
          <p style="font-size:14px;color:var(--steel-dim);margin-bottom:16px;">${p.desc}</p>
          <div style="font-size:12.5px;color:var(--steel-dim);display:grid;gap:6px;margin-bottom:20px;padding:12px;border-radius:12px;background:rgba(255,255,255,0.03);border:1px solid var(--line);">
            <div><strong style="color:var(--steel);">Steel:</strong> ${p.steelType}</div>
            <div><strong style="color:var(--steel);">Blade:</strong> ${p.bladeLength} (${p.hardness})</div>
            <div><strong style="color:var(--steel);">Handle:</strong> ${p.handleMaterial}</div>
          </div>
          <div style="display:flex;gap:10px;flex-wrap:wrap;">
            <button class="btn-gold" type="button" id="qvAddBtn">Add to Bag</button>
            <a class="btn-ghost" href="product.html?id=${encodeURIComponent(p.id)}">Full Product Page →</a>
          </div>
        </div>
      </div>
    `;
    document.getElementById('qvAddBtn').addEventListener('click', () => {
      closeOverlay(quickViewModal);
      addToBag(p.id);
    });
    openOverlay(quickViewModal);
  }

  // ---------- 11. Compare Bar & Side-by-Side Modal ----------
  const compareBar = document.getElementById('compareBar');
  const compareCount = document.getElementById('compareCount');
  const compareModal = document.getElementById('compareModal');
  const compareTableWrap = document.getElementById('compareTableWrap');

  function syncCompareBar() {
    const ids = window.NofentraCart.getCompare();
    if (compareCount) compareCount.textContent = String(ids.length);
    if (compareBar) compareBar.hidden = ids.length < 2;
  }

  document.getElementById('clearCompareBtn')?.addEventListener('click', () => {
    window.NofentraCart.clearCompare();
    syncCompareBar();
    renderAllProductViews();
  });

  document.getElementById('openCompareBtn')?.addEventListener('click', () => {
    const items = window.NofentraCart.getCompare().map((id) => PRODUCTS.find((p) => p.id === id)).filter(Boolean);
    if (items.length < 2 || !compareTableWrap) return;
    compareTableWrap.innerHTML = `
      <table class="compare-table">
        <tr><th>Knife</th>${items.map((p) => `<td><img src="${p.image}" alt="${p.shortTitle}" style="width:90px;height:68px;object-fit:cover;border-radius:8px;margin-bottom:6px;"><strong>${p.shortTitle}</strong></td>`).join('')}</tr>
        <tr><th>Price</th>${items.map((p) => `<td style="color:var(--gold-bright);font-weight:700;">${formatInr(p.price)}</td>`).join('')}</tr>
        <tr><th>Blade Steel</th>${items.map((p) => `<td>${p.steelType}</td>`).join('')}</tr>
        <tr><th>Hardness</th>${items.map((p) => `<td>${p.hardness}</td>`).join('')}</tr>
        <tr><th>Length</th>${items.map((p) => `<td>${p.bladeLength}</td>`).join('')}</tr>
        <tr><th>Handle</th>${items.map((p) => `<td>${p.handleMaterial}</td>`).join('')}</tr>
        <tr><th>Action</th>${items.map((p) => `<td><button class="card-add-btn" type="button" data-cmp-add="${p.id}">Add to Bag</button></td>`).join('')}</tr>
      </table>
    `;
    compareTableWrap.querySelectorAll('[data-cmp-add]').forEach((b) => {
      b.addEventListener('click', () => {
        closeOverlay(compareModal);
        addToBag(b.dataset.cmpAdd);
      });
    });
    openOverlay(compareModal);
  });

  // ---------- 12. Mini Cart Drawer + Free Shipping Progress + Upsells + Coupons ----------
  const bagDrawer = document.getElementById('bagDrawer');
  const bagItemsEl = document.getElementById('bagItems');
  const bagUpsellsEl = document.getElementById('bagUpsells');
  const bagCountEl = document.getElementById('bagCount');
  const mobBagLabel = document.getElementById('mobBagLabel');
  const shippingMsg = document.getElementById('shippingMsg');
  const shippingFill = document.getElementById('shippingFill');
  const couponInput = document.getElementById('couponInput');
  const couponFeedback = document.getElementById('couponFeedback');

  function syncBag() {
    const items = window.NofentraCart.get();
    const count = items.reduce((s, i) => s + (i.qty || 1), 0);
    if (bagCountEl) bagCountEl.textContent = String(count);
    if (mobBagLabel) mobBagLabel.textContent = `Bag (${count})`;

    const totals = window.NofentraCart.totals();
    const pct = Math.min(100, Math.round((totals.subtotal / totals.threshold) * 100));
    if (shippingFill) shippingFill.style.width = `${pct}%`;
    if (shippingMsg) {
      shippingMsg.innerHTML = totals.freeRemaining === 0 && totals.subtotal > 0
        ? `<strong style="color:var(--gold-bright);">Unlocked!</strong> Complimentary insured express shipping`
        : `Add <strong style="color:var(--gold-bright);">${formatInr(totals.freeRemaining || totals.threshold)}</strong> for free insured shipping`;
    }

    if (!items.length) {
      bagItemsEl.innerHTML = `<div style="padding:36px 14px;text-align:center;color:var(--steel-dim);border:1px dashed var(--line);border-radius:14px;">
        Your bag is empty.<br>Explore our forged chef knives or start the Knife Finder quiz.
      </div>`;
    } else {
      bagItemsEl.innerHTML = items.map((item) => `
        <div class="bag-row">
          <img src="${item.image}" alt="${item.title}">
          <div style="flex:1;min-width:0;">
            <strong style="display:block;font-size:13.5px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${item.title}</strong>
            <span style="font-size:11.5px;color:var(--steel-dim);">${[item.variant, item.size].filter(Boolean).join(' • ')}</span>
            <div style="display:flex;align-items:center;justify-content:space-between;margin-top:6px;">
              <div class="qty-pill">
                <button type="button" data-qty="${item.key}" data-d="-1">−</button>
                <span>${item.qty || 1}</span>
                <button type="button" data-qty="${item.key}" data-d="1">+</button>
              </div>
              <span style="font-size:13px;font-weight:600;color:var(--gold-bright);">${formatInr((item.price || 0) * (item.qty || 1))}</span>
              <button style="font-size:11.5px;color:var(--steel-muted);text-decoration:underline;" type="button" data-rm="${item.key}">Remove</button>
            </div>
          </div>
        </div>
      `).join('');

      bagItemsEl.querySelectorAll('[data-qty]').forEach((b) => b.addEventListener('click', () => {
        window.NofentraCart.updateQty(b.dataset.qty, Number(b.dataset.d));
        syncBag();
      }));
      bagItemsEl.querySelectorAll('[data-rm]').forEach((b) => b.addEventListener('click', () => {
        window.NofentraCart.remove(b.dataset.rm);
        syncBag();
      }));
    }

    // Bag Upsells (knives not yet in bag)
    const inIds = new Set(items.map((i) => i.id));
    const upsellCandidates = PRODUCTS.filter((p) => !inIds.has(p.id) && p.price <= 2500).slice(0, 2);
    if (bagUpsellsEl) {
      bagUpsellsEl.innerHTML = upsellCandidates.length
        ? `<span style="font-size:11px;letter-spacing:0.12em;text-transform:uppercase;color:var(--gold);">Complete Your Prep Kit</span>` +
          upsellCandidates.map((u) => `
            <div class="upsell-mini">
              <span>${u.shortTitle} • <strong style="color:var(--gold-bright);">${formatInr(u.price)}</strong></span>
              <button class="card-add-btn" style="height:28px;padding:0 10px;font-size:11px;" type="button" data-up="${u.id}">+ Add</button>
            </div>
          `).join('')
        : '';
      bagUpsellsEl.querySelectorAll('[data-up]').forEach((b) => b.addEventListener('click', () => addToBag(b.dataset.up)));
    }

    document.getElementById('bagSubtotal').textContent = formatInr(totals.subtotal);
    const discRow = document.getElementById('discountRow');
    if (totals.discount > 0 && discRow) {
      discRow.style.display = 'flex';
      document.getElementById('bagDiscount').textContent = `-${formatInr(totals.discount)}`;
    } else if (discRow) {
      discRow.style.display = 'none';
    }
    document.getElementById('bagTotal').textContent = formatInr(totals.total);
  }

  document.getElementById('applyCouponBtn')?.addEventListener('click', () => {
    const res = window.NofentraCart.applyCoupon(couponInput?.value);
    if (couponFeedback) couponFeedback.textContent = res.message;
    syncBag();
  });

  function addToBag(id) {
    const p = PRODUCTS.find((x) => x.id === id);
    if (!p) return;
    window.NofentraCart.add({ product: p, variant: p.variants?.[0]?.label || '', size: p.sizes?.[0] || '' });
    syncBag();
    openOverlay(bagDrawer);
  }

  // ---------- 13. One-Page Express Checkout ----------
  const checkoutModal = document.getElementById('checkoutModal');
  const checkoutForm = document.getElementById('checkoutForm');
  const coSuccess = document.getElementById('coSuccess');
  let selectedPay = 'UPI';

  document.querySelectorAll('.pay-option').forEach((btn) => {
    btn.addEventListener('click', () => {
      selectedPay = btn.dataset.pay;
      document.querySelectorAll('.pay-option').forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
    });
  });

  document.getElementById('openCheckoutBtn')?.addEventListener('click', () => {
    const items = window.NofentraCart.get();
    if (!items.length) return;
    closeOverlay(bagDrawer);
    if (checkoutForm) checkoutForm.hidden = false;
    if (coSuccess) coSuccess.hidden = true;

    const totals = window.NofentraCart.totals();
    document.getElementById('coSummaryList').innerHTML = items.map((i) => `
      <div style="display:flex;justify-content:space-between;gap:8px;">
        <span>${i.title} × ${i.qty}</span>
        <span>${formatInr((i.price || 0) * (i.qty || 1))}</span>
      </div>
    `).join('');
    document.getElementById('coShipFee').textContent = totals.shipping === 0 ? 'Complimentary' : formatInr(totals.shipping);
    document.getElementById('coTotal').textContent = formatInr(totals.total);

    const est = new Date(Date.now() + 4 * 86400000);
    document.getElementById('deliveryEst').textContent = est.toLocaleDateString('en-IN', { weekday: 'short', month: 'short', day: 'numeric' });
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

    const lines = items.map((i, idx) => `${idx + 1}. ${i.title} (${[i.variant, i.size].filter(Boolean).join(', ')}) x${i.qty}`).join('\n');
    const waText = `New Nofentra Order (${ref})\nCustomer: ${name} (${phone})\nShip to: ${address}\nPayment: ${selectedPay}\nTotal: ${formatInr(totals.total)}\n\nItems:\n${lines}`;
    document.getElementById('coReceiptText').textContent = `Order ${ref} for ${name} via ${selectedPay} (${formatInr(totals.total)}). Your Brazilian knives will dispatch within 48 hours.`;
    document.getElementById('coWaReceipt').href = `https://wa.me/910000000000?text=${encodeURIComponent(waText)}`;

    window.NofentraCart.clear();
    syncBag();
    checkoutForm.hidden = true;
    coSuccess.hidden = false;
  });

  // Newsletter
  document.getElementById('newsletterForm')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const emailInput = document.getElementById('newsletterEmail');
    window.NofentraCart.applyCoupon('BRAZIL10');
    if (couponInput) couponInput.value = 'BRAZIL10';
    emailInput.value = '';
    emailInput.placeholder = 'BRAZIL10 unlocked! Welcome to Nofentra.';
    syncBag();
  });

  // Overlay Management
  const mobileNavDrawer = document.getElementById('mobileNavDrawer');
  function openOverlay(el) {
    if (!el) return;
    el.classList.add('is-open');
    el.setAttribute('aria-hidden', 'false');
  }
  function closeOverlay(el) {
    if (!el) return;
    el.classList.remove('is-open');
    el.setAttribute('aria-hidden', 'true');
  }

  document.getElementById('mobileMenuBtn')?.addEventListener('click', () => openOverlay(mobileNavDrawer));
  document.getElementById('closeMobileNavBtn')?.addEventListener('click', () => closeOverlay(mobileNavDrawer));
  document.getElementById('openBagBtn')?.addEventListener('click', () => openOverlay(bagDrawer));
  document.getElementById('mobBagBtn')?.addEventListener('click', () => openOverlay(bagDrawer));
  document.getElementById('closeBagBtn')?.addEventListener('click', () => closeOverlay(bagDrawer));
  document.getElementById('closeQvBtn')?.addEventListener('click', () => closeOverlay(quickViewModal));
  document.getElementById('closeCompareBtn')?.addEventListener('click', () => closeOverlay(compareModal));
  document.getElementById('closeCheckoutBtn')?.addEventListener('click', () => closeOverlay(checkoutModal));

  [mobileNavDrawer, bagDrawer, quickViewModal, compareModal, checkoutModal].forEach((ov) => {
    ov?.addEventListener('click', (e) => {
      if (e.target === ov) closeOverlay(ov);
    });
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      [mobileNavDrawer, bagDrawer, quickViewModal, compareModal, checkoutModal].forEach(closeOverlay);
    }
  });

  // Initialize Store
  renderAllProductViews();
  syncBag();
  syncWishlistBadge();
  syncCompareBar();
})();
