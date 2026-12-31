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

  // 2. Discover Our Cookware Range + Discover Our Knives, Kitchen Tools & Storage Range (Circular Medallions)
  const COOKWARE_RANGES = [
    {
      title: 'Enamel Cast Iron Cookware',
      sub: 'Explore Bestow Range',
      href: 'category.html?cat=cookware&sub=Bestow',
      img: 'product-images/Bestow/Full Range/LAH--3.webp',
      fit: 'cover'
    },
    {
      title: 'Premium Tri-Ply Cookware',
      sub: 'Explore Aeion Range',
      href: 'category.html?cat=cookware&sub=Aeion',
      img: 'product-images/Aeion/Casserole/Copy of Casserole_20CM_ANGLED.webp',
      fit: 'contain'
    },
    {
      title: 'Natural Cast Iron Cookware',
      sub: 'Explore Titanex Range',
      href: 'category.html?cat=cookware&sub=Titanex',
      img: 'product-images/Product imgs office/Titanex/Copy of IMG_2324.webp',
      fit: 'cover'
    },
    {
      title: 'Tri-Ply Ceramic Cookware',
      sub: 'Explore Fusao Range',
      href: 'category.html?cat=cookware&sub=Fusao',
      img: 'product-images/ambiente/Fusao/TPCC_Family_13245X.webp',
      fit: 'cover'
    },
    {
      title: 'Advance Tri-Ply Pressure Cookers',
      sub: 'Explore Aero & Aeion+',
      href: 'category.html?cat=pressure-cookers',
      img: 'product-images/Aero/India_Pressure_Cooker_Family_26073.webp',
      fit: 'cover'
    },
    {
      title: 'Heritage Iron Alloy Cookware',
      sub: 'Explore Heritage Range',
      href: 'category.html?cat=cookware&sub=Heritage%20Iron%20Alloy',
      img: 'product-images/Heritage iron alloy/98052048.webp',
      fit: 'contain'
    },
    {
      title: 'Cold-Forged Non-Stick Pans',
      sub: 'Explore Velo & Aura',
      href: 'category.html?cat=cookware&sub=Velo',
      img: 'product-images/Velo/CF_16CM_SAUCE_PAN_BLUE.webp',
      fit: 'cover'
    }
  ];

  const TOOLS_RANGES = [
    {
      title: 'Forged Chef Cutlery',
      sub: 'Explore Century Series',
      href: 'category.html?cat=knives-tools&sub=Chef%20%26%20Forged',
      img: 'assets/images/hero-knife-cutout-2x.webp',
      fit: 'contain-dark'
    },
    {
      title: 'Polywood & Wood Knives',
      sub: 'Explore Polywood Sets',
      href: 'category.html?cat=knives-tools&sub=Polywood%20%26%20Natural%20Wood',
      img: 'assets/images/knives-century.webp',
      fit: 'cover'
    },
    {
      title: 'Profissional Master Knives',
      sub: 'Explore Butcher Line',
      href: 'category.html?cat=knives-tools&sub=Profissional%20Master',
      img: 'product-images/Knife Imgs/Profissional line/Product pictures/24609-000.webp',
      fit: 'contain'
    },
    {
      title: 'Chef Kits & Knife Rolls',
      sub: 'Explore 5-Pc Roll Kit',
      href: 'category.html?cat=knives-tools&sub=Profissional%20Master',
      img: 'product-images/Knife Imgs/Profissional line/Product pictures/24699-816 Aberta.webp',
      fit: 'contain'
    },
    {
      title: 'Everyday Prep Cutlery',
      sub: 'Explore Plenus Series',
      href: 'category.html?cat=knives-tools&sub=Everyday%20Prep',
      img: 'assets/images/knives-polywood.webp',
      fit: 'cover'
    },
    {
      title: 'Softta Kitchen Utensils',
      sub: 'Explore Prep Gadgets',
      href: 'category.html?cat=knives-tools&sub=Softta%20Utensils',
      img: 'product-images/Softta/25850160PNMA001.webp',
      fit: 'contain'
    },
    {
      title: 'Stainless Steel Step Bins',
      sub: 'Explore 5L–49L Range',
      href: 'category.html?cat=home-organisation',
      img: 'product-images/Step bin/Trash bins/Trash_Bins_0649.webp',
      fit: 'contain'
    },
    {
      title: 'Commercial HORECA Ware',
      sub: 'Explore Hotel Supply',
      href: 'category.html?cat=hospitality-horeca',
      img: 'product-images/HORECA/61220091/61220091PRMA001.webp',
      fit: 'cover'
    }
  ];

  function renderRangeGrid(elId, items) {
    const grid = document.getElementById(elId);
    if (!grid) return;
    grid.innerHTML = items.map((item) => `
      <a class="medallion-card" href="${esc(item.href)}">
        <div class="medallion-circle ${item.fit === 'cover' ? 'is-cover' : (item.fit === 'contain-dark' ? 'is-dark-cutout' : 'is-studio')}">
          <img src="${esc(item.img)}" alt="${esc(item.title)}" loading="eager" decoding="async">
        </div>
        <h3 class="medallion-title">${esc(item.title)}</h3>
        <span class="medallion-sub">${esc(item.sub)}</span>
      </a>
    `).join('');
  }

  renderRangeGrid('cookwareRangeGrid', COOKWARE_RANGES);
  renderRangeGrid('knivesRangeGrid', TOOLS_RANGES);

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
      // Balanced showcase mix: flagship knives (with live pricing), cookware, cast iron, pressure cookers & step bins
      const priorityIds = [
        'knife-century-block',
        'pro-24609',
        'aeion-casserole',
        'bestow-cobalt-blue',
        'knife-churrasco-board',
        'fusao-casserole',
        'heritage-frypan-sm',
        'aero-cooker-family',
        'knife-polywood',
        'softta-25859',
        'stepbin-20l',
        'horeca-61220091'
      ];
      const byId = new Map(products.map((p) => [p.id, p]));
      const curated = priorityIds.map((id) => byId.get(id)).filter(Boolean);
      const curatedIds = new Set(curated.map((p) => p.id));
      const extras = products.filter((p) => p.featured && !curatedIds.has(p.id));
      list = [...curated, ...extras].slice(0, 12);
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
    if (featuredGrid) featuredGrid.scrollTo({ left: 0, behavior: 'smooth' });
  }));

  document.getElementById('featPrevBtn')?.addEventListener('click', () => {
    if (!featuredGrid) return;
    const step = Math.max(290, Math.round(featuredGrid.clientWidth * 0.72));
    featuredGrid.scrollBy({ left: -step, behavior: 'smooth' });
  });
  document.getElementById('featNextBtn')?.addEventListener('click', () => {
    if (!featuredGrid) return;
    const step = Math.max(290, Math.round(featuredGrid.clientWidth * 0.72));
    featuredGrid.scrollBy({ left: step, behavior: 'smooth' });
  });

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
