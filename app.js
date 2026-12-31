(async () => {
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const { products, meta } = await window.NofentraCatalog.load();
  window.NofentraUI.injectSharedChrome();

  const esc = window.NofentraUI.escHtml;

  // 1. Full-Width Hero Slider with Right Angled Blue Panel
  const slides = meta.heroSlides || [];
  const track = document.getElementById('heroSlidesTrack');
  const dotsWrap = document.getElementById('heroDots');
  let activeSlide = 0;
  let autoTimer = 0;

  if (track && slides.length) {
    track.innerHTML = slides.map((s, idx) => `
      <article class="hero-slide ${idx === 0 ? 'is-active' : ''}" aria-hidden="${idx !== 0}">
        <div class="hero-slide-media">
          <img src="${esc(s.image)}" alt="${esc(s.headline)}" ${idx > 0 ? 'loading="lazy"' : 'fetchpriority="high"'} decoding="async">
        </div>
        <div class="hero-slide-panel">
          <div class="hero-panel-inner">
            <span class="hero-panel-tag">${esc(s.badge)}</span>
            <p class="hero-panel-eyebrow">${esc(s.eyebrow)}</p>
            <h2 class="hero-panel-title">${esc(s.headline)}</h2>
            <p class="hero-panel-desc">${esc(s.subtext)}</p>
            <a class="hero-panel-cta" href="${esc(s.ctaHref)}">${esc(s.ctaText)} →</a>
          </div>
        </div>
      </article>
    `).join('');

    dotsWrap.innerHTML = slides.map((_, idx) =>
      `<button class="hero-dot" type="button" role="tab" aria-label="Slide ${idx + 1}" aria-selected="${idx === 0}" data-slide="${idx}"></button>`
    ).join('');

    const slideEls = [...track.querySelectorAll('.hero-slide')];
    const dotEls = [...dotsWrap.querySelectorAll('.hero-dot')];

    function goSlide(idx) {
      activeSlide = ((idx % slides.length) + slides.length) % slides.length;
      slideEls.forEach((el, i) => {
        const on = i === activeSlide;
        el.classList.toggle('is-active', on);
        el.setAttribute('aria-hidden', String(!on));
      });
      dotEls.forEach((d, i) => d.setAttribute('aria-selected', String(i === activeSlide)));
    }

    dotEls.forEach((d) => d.addEventListener('click', () => { goSlide(Number(d.dataset.slide)); resetAuto(); }));
    document.getElementById('heroPrevBtn')?.addEventListener('click', () => { goSlide(activeSlide - 1); resetAuto(); });
    document.getElementById('heroNextBtn')?.addEventListener('click', () => { goSlide(activeSlide + 1); resetAuto(); });

    // Mobile swipe gesture on slider
    let sx = 0;
    track.addEventListener('touchstart', (e) => { sx = e.touches[0].clientX; }, { passive: true });
    track.addEventListener('touchend', (e) => {
      const dx = e.changedTouches[0].clientX - sx;
      if (Math.abs(dx) > 42) { goSlide(dx < 0 ? activeSlide + 1 : activeSlide - 1); resetAuto(); }
    });

    function startAuto() {
      if (reducedMotion || slides.length < 2) return;
      clearInterval(autoTimer);
      autoTimer = setInterval(() => goSlide(activeSlide + 1), 5800);
    }
    function resetAuto() { startAuto(); }
    const sliderBox = document.getElementById('heroSlider');
    sliderBox?.addEventListener('mouseenter', () => clearInterval(autoTimer));
    sliderBox?.addEventListener('mouseleave', startAuto);
    startAuto();
  }

  // 2. Shop by Category Grid
  const catGrid = document.getElementById('categoryCardsGrid');
  if (catGrid) {
    catGrid.innerHTML = (meta.categories || []).map((c) => {
      const cnt = products.filter((p) => p.category === c.id).length;
      return `
        <a class="cat-card" href="category.html?cat=${encodeURIComponent(c.id)}">
          <div class="cat-card-media">
            <img src="${esc(c.heroImage)}" alt="${esc(c.name)}" loading="lazy" decoding="async">
            <span class="cat-count-badge">${cnt} Products</span>
          </div>
          <div class="cat-card-body">
            <h3>${esc(c.name)}</h3>
            <p>${esc(c.tagline)}</p>
            <span class="cat-explore-link">Shop Category →</span>
          </div>
        </a>
      `;
    }).join('');
  }

  // Series Quick Pills Strip
  const seriesWrap = document.getElementById('seriesQuickLinks');
  if (seriesWrap) {
    const featuredSeries = [
      { label: 'Bestow Cast Iron', href: 'category.html?cat=cookware&sub=Bestow' },
      { label: 'Heritage Iron Alloy', href: 'category.html?cat=cookware&sub=Heritage%20Iron%20Alloy' },
      { label: 'Aeion Tri-Ply', href: 'category.html?cat=cookware&sub=Aeion' },
      { label: 'Fusao Ceramic', href: 'category.html?cat=cookware&sub=Fusao' },
      { label: 'Velo Cold-Forged', href: 'category.html?cat=cookware&sub=Velo' },
      { label: 'Titanex Cast Iron', href: 'category.html?cat=cookware&sub=Titanex' },
      { label: 'Spectra & Stella', href: 'category.html?cat=cookware&sub=Spectra' },
      { label: 'Aero Pressure Cookers', href: 'category.html?cat=pressure-cookers' },
      { label: 'Century Chef Knives', href: 'category.html?cat=knives-tools&sub=Chef%20%26%20Forged' },
      { label: 'Profissional Master', href: 'category.html?cat=knives-tools&sub=Profissional%20Master' },
      { label: 'Softta Utensils', href: 'category.html?cat=knives-tools&sub=Softta%20Utensils' },
      { label: 'Stainless Step Bins', href: 'category.html?cat=home-organisation' },
      { label: 'HORECA Commercial', href: 'category.html?cat=hospitality-horeca' }
    ];
    seriesWrap.innerHTML = featuredSeries.map((s) => `<a class="series-pill" href="${esc(s.href)}">${esc(s.label)}</a>`).join('');
  }

  // 3. Featured Products Grid with Live Category Tabs
  const featuredGrid = document.getElementById('featuredGrid');
  const featuredViewAll = document.getElementById('featuredViewAllLink');
  const fTabs = [...document.querySelectorAll('[data-ftab]')];
  let activeFTab = 'all';

  function renderFeatured() {
    if (!featuredGrid) return;
    let list;
    if (activeFTab === 'all') {
      const flagged = products.filter((p) => p.featured);
      // Ensure broad representation across cookware, knives, pressure cookers, step bins, and HORECA
      const seenCat = new Set();
      const topPick = [];
      flagged.forEach((p) => {
        if (!seenCat.has(p.category) || topPick.length < 12) {
          seenCat.add(p.category);
          topPick.push(p);
        }
      });
      list = topPick.slice(0, 12);
    } else {
      const sub = products.filter((p) => p.category === activeFTab);
      const flagged = sub.filter((p) => p.featured);
      list = (flagged.length >= 8 ? flagged : [...flagged, ...sub.filter((p) => !p.featured)]).slice(0, 8);
    }

    featuredGrid.innerHTML = '';
    list.forEach((p) => featuredGrid.appendChild(window.NofentraUI.buildProductCard(p)));
    if (featuredViewAll) {
      featuredViewAll.href = activeFTab === 'all' ? 'category.html' : `category.html?cat=${encodeURIComponent(activeFTab)}`;
    }
  }

  fTabs.forEach((b) => b.addEventListener('click', () => {
    activeFTab = b.dataset.ftab;
    fTabs.forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
    renderFeatured();
  }));
  renderFeatured();
  window.addEventListener('nofentra:catalog-updated', () => {
    products.splice(0, products.length, ...(window.PRODUCTS || []));
    renderFeatured();
  });

  // Reveal sections cleanly on scroll (both classes + fallback safety guarantee)
  const revEls = [...document.querySelectorAll('.reveal')];
  const revealEl = (el) => {
    el.classList.add('is-visible', 'is-revealed');
  };
  if ('IntersectionObserver' in window && !reducedMotion) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          revealEl(e.target);
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0.01, rootMargin: '120px 0px' });
    revEls.forEach((el) => io.observe(el));
    // Safety net: reveal any visible or scrolled-past elements and after short paint
    const revealVisibleOrPassed = () => {
      const vh = window.innerHeight || 900;
      revEls.forEach((el) => {
        const rect = el.getBoundingClientRect();
        if (rect.top < vh + 140) revealEl(el);
      });
    };
    window.addEventListener('scroll', revealVisibleOrPassed, { passive: true });
    setTimeout(() => revEls.forEach(revealEl), 1200);
    revealVisibleOrPassed();
  } else {
    revEls.forEach(revealEl);
  }
})();
