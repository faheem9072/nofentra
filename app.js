(async () => {
  const LAUNCH_MS = Date.parse('2027-01-01T13:30:00+05:30'); // 1798790400000
  const NY_END_MS = Date.parse('2027-01-08T00:00:00+05:30'); // 1799346600000
  const HERO_INTERVAL_MS = 5000;
  const NY_CARD_INTERVAL_MS = 4500;

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const root = document.documentElement;
  const qs = new URLSearchParams(window.location.search);
  const isTeamPreview = qs.get('teamPreview') === 'nof2027';
  const previewStageParam = isTeamPreview ? (qs.get('stage') || 'cut') : '';

  let serverOffsetMs = 0;
  let previewMode = previewStageParam; // 'before' | 'cut' | 'ny' | 'normal' | ''
  let previewBaseRealMs = Date.now();
  let cutStarted = false;
  let cutFinished = false;
  let cutTimers = [];
  let stageTickTimer = 0;
  let nyFireworksPlayed = false;

  const launchScreen = document.getElementById('launchScreen');
  const launchHeadline = document.getElementById('launchHeadline');
  const launchKicker = document.getElementById('launchKicker');
  const launchClock = document.getElementById('launchClock');
  const launchSkipBtn = document.getElementById('launchSkipBtn');
  const launchKnife = document.getElementById('launchKnife');
  const ribbonStage = document.getElementById('ribbonStage');
  const ribbonFlash = document.getElementById('ribbonFlash');
  const nySection = document.getElementById('nyLaunchSection');

  function getNowMs() {
    if (isTeamPreview && previewMode) {
      const elapsed = Date.now() - previewBaseRealMs;
      if (previewMode === 'before') return Date.now() + serverOffsetMs;
      if (previewMode === 'cut') return (LAUNCH_MS - 3500) + elapsed;
      if (previewMode === 'ny') return LAUNCH_MS + 60000 + elapsed;
      if (previewMode === 'normal') return NY_END_MS + 60000 + elapsed;
    }
    return Date.now() + serverOffsetMs;
  }

  async function syncServerTime() {
    if (isTeamPreview && previewMode !== 'before') return;
    try {
      const t0 = Date.now();
      const res = await fetch('/api/public-config', { cache: 'no-store' });
      const t1 = Date.now();
      const mid = (t0 + t1) / 2;
      let serverMs = NaN;
      if (res.ok) {
        const ct = res.headers.get('content-type') || '';
        if (ct.includes('application/json')) {
          const data = await res.json();
          if (typeof data?.serverTime === 'number' && Number.isFinite(data.serverTime)) {
            serverMs = data.serverTime;
          }
        }
      }
      if (!Number.isFinite(serverMs)) {
        const dateHdr = res.headers.get('date');
        if (dateHdr) {
          const parsed = Date.parse(dateHdr);
          if (Number.isFinite(parsed)) serverMs = parsed;
        }
      }
      if (Number.isFinite(serverMs)) {
        serverOffsetMs = serverMs - mid;
      }
    } catch {
      /* fallback cleanly to local offset */
    }
  }

  function updateFlipUnit(elId, valStr) {
    const card = document.getElementById(elId);
    if (!card || card.dataset.val === valStr) return;
    card.dataset.val = valStr;
    const top = card.querySelector('.flip-top');
    const bottom = card.querySelector('.flip-bottom');
    if (top) top.textContent = valStr;
    if (bottom) bottom.textContent = valStr;
    if (!reducedMotion) {
      card.classList.remove('is-flipping');
      void card.offsetWidth;
      card.classList.add('is-flipping');
    }
  }

  function renderCountdown(msRemaining) {
    const totalSec = Math.max(0, Math.ceil(msRemaining / 1000));
    const hrs = Math.floor(totalSec / 3600);
    const mins = Math.floor((totalSec % 3600) / 60);
    const secs = totalSec % 60;
    updateFlipUnit('flipHours', String(hrs).padStart(2, '0'));
    updateFlipUnit('flipMinutes', String(mins).padStart(2, '0'));
    updateFlipUnit('flipSeconds', String(secs).padStart(2, '0'));
  }

  // Subtle ambient particles during BEFORE launch stage
  let particlesRaf = 0;
  function startLaunchParticles() {
    const canvas = document.getElementById('launchParticles');
    if (!canvas || reducedMotion || particlesRaf) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize, { passive: true });

    const count = Math.min(48, Math.max(22, Math.floor(window.innerWidth / 32)));
    const dots = Array.from({ length: count }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: 1 + Math.random() * 2.2,
      vx: (Math.random() - 0.5) * 0.35,
      vy: -0.25 - Math.random() * 0.55,
      a: 0.25 + Math.random() * 0.55
    }));

    const draw = () => {
      if (!root.classList.contains('launch-locked')) {
        particlesRaf = 0;
        return;
      }
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      for (const d of dots) {
        d.x += d.vx;
        d.y += d.vy;
        if (d.y < -10) { d.y = canvas.height + 10; d.x = Math.random() * canvas.width; }
        if (d.x < -10) d.x = canvas.width + 10;
        if (d.x > canvas.width + 10) d.x = -10;
        ctx.beginPath();
        ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(186, 212, 255, ${d.a})`;
        ctx.fill();
      }
      particlesRaf = requestAnimationFrame(draw);
    };
    particlesRaf = requestAnimationFrame(draw);
  }

  // Confetti burst for AT ZERO reveal
  function fireLaunchConfetti() {
    const canvas = document.getElementById('launchConfetti');
    if (!canvas || reducedMotion) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    const colors = ['#FFFFFF', '#5A7DFF', '#195DEE', '#9FC0FF', '#DCE8FF'];
    const cx = canvas.width / 2;
    const cy = canvas.height * 0.52;
    const pieces = Array.from({ length: 110 }, () => {
      const angle = Math.random() * Math.PI * 2;
      const speed = 4 + Math.random() * 11;
      return {
        x: cx,
        y: cy,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 4,
        w: 5 + Math.random() * 6,
        h: 4 + Math.random() * 8,
        rot: Math.random() * Math.PI,
        vr: (Math.random() - 0.5) * 0.25,
        color: colors[Math.floor(Math.random() * colors.length)],
        alpha: 1
      };
    });

    const start = performance.now();
    const tick = (now) => {
      const elapsed = now - start;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      let alive = false;
      for (const p of pieces) {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.24;
        p.vx *= 0.99;
        p.rot += p.vr;
        if (elapsed > 7000) p.alpha = Math.max(0, 1 - (elapsed - 7000) / 1800);
        if (p.alpha > 0.02 && p.y < canvas.height + 40) alive = true;
        ctx.save();
        ctx.globalAlpha = p.alpha;
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.fillStyle = p.color;
        ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
        ctx.restore();
      }
      if (alive && elapsed < 9000) requestAnimationFrame(tick);
      else ctx.clearRect(0, 0, canvas.width, canvas.height);
    };
    requestAnimationFrame(tick);
  }

  function clearCutTimers() {
    cutTimers.forEach((id) => clearTimeout(id));
    cutTimers = [];
  }

  function finishLaunchReveal() {
    clearCutTimers();
    cutFinished = true;
    root.classList.remove('launch-locked');
    launchScreen?.classList.remove('is-cutting', 'is-slashed', 'is-parting');
    if (launchScreen) launchScreen.setAttribute('aria-hidden', 'true');
    const now = getNowMs();
    const inNy = previewMode === 'ny' || (previewMode !== 'normal' && now < NY_END_MS);
    root.classList.toggle('ny-active', inNy);
    root.dataset.launchStage = inNy ? 'ny' : 'normal';
    maybeTriggerNyFireworks();
  }

  function startCutSequence() {
    if (cutStarted || !launchScreen) return;
    cutStarted = true;
    renderCountdown(0);
    launchScreen.classList.add('is-cutting');
    if (launchSkipBtn) launchSkipBtn.hidden = false;

    if (reducedMotion) {
      if (launchHeadline) launchHeadline.textContent = 'We are live!';
      if (launchKicker) launchKicker.textContent = 'Welcome to Nofentra';
      launchScreen.classList.add('is-slashed');
      cutTimers.push(setTimeout(() => {
        launchScreen.classList.add('is-parting');
        cutTimers.push(setTimeout(finishLaunchReveal, 550));
      }, 900));
      return;
    }

    // 0ms: Knife flies into center slash (3.2s slash animation, 10s total ceremony)
    cutTimers.push(setTimeout(() => {
      // 1350ms: Blade impacts center ribbon -> flash + split ribbon + confetti + "We are live!"
      launchScreen.classList.add('is-slashed');
      ribbonFlash?.classList.add('is-flashing');
      if (launchHeadline) launchHeadline.textContent = 'We are live!';
      if (launchKicker) launchKicker.textContent = 'Welcome to Nofentra';
      if (launchClock) {
        launchClock.classList.add('is-done');
        launchClock.hidden = true;
      }
      fireLaunchConfetti();
    }, 1350));

    // 8400ms: Curtains split open horizontally (completes right at 10000ms)
    cutTimers.push(setTimeout(() => {
      launchScreen.classList.add('is-parting');
    }, 8400));

    cutTimers.push(setTimeout(() => {
      finishLaunchReveal();
    }, 10000));
  }

  launchSkipBtn?.addEventListener('click', () => {
    if (!launchScreen) return;
    clearCutTimers();
    launchScreen.classList.add('is-parting');
    cutTimers.push(setTimeout(finishLaunchReveal, 420));
  });

  function evaluateLaunchStage() {
    const now = getNowMs();

    // Direct preview jumps (NY or Normal)
    if (isTeamPreview && (previewMode === 'ny' || previewMode === 'normal')) {
      clearCutTimers();
      cutStarted = false;
      cutFinished = true;
      root.classList.remove('launch-locked');
      const inNy = previewMode === 'ny';
      root.classList.toggle('ny-active', inNy);
      root.dataset.launchStage = inNy ? 'ny' : 'normal';
      maybeTriggerNyFireworks();
      return;
    }

    // After 1:30 PM IST: never show countdown overlay
    if (!isTeamPreview && now >= LAUNCH_MS + 15000 && !cutStarted) {
      cutFinished = true;
      root.classList.remove('launch-locked');
      if (launchScreen) launchScreen.setAttribute('aria-hidden', 'true');
      const inNy = now < NY_END_MS;
      root.classList.toggle('ny-active', inNy);
      root.dataset.launchStage = inNy ? 'ny' : 'normal';
      maybeTriggerNyFireworks();
      return;
    }

    // If user entered AFTER 1:30 PM IST without pre-launch preview, never show launch overlay
    if (!root.classList.contains('launch-locked') && now >= LAUNCH_MS && !cutStarted) {
      const inNy = now < NY_END_MS;
      root.classList.toggle('ny-active', inNy);
      root.dataset.launchStage = inNy ? 'ny' : 'normal';
      maybeTriggerNyFireworks();
      return;
    }

    // Before launch zero
    if (now < LAUNCH_MS && !cutStarted) {
      root.classList.add('launch-locked');
      root.classList.remove('ny-active');
      root.dataset.launchStage = 'before';
      if (launchScreen) launchScreen.removeAttribute('aria-hidden');
      renderCountdown(LAUNCH_MS - now);
      startLaunchParticles();
      return;
    }

    // Crossed zero live while waiting on BEFORE screen (or cut preview)
    if (now >= LAUNCH_MS && !cutFinished && !cutStarted) {
      startCutSequence();
      return;
    }

    // Post-launch ongoing Jan 8 check
    if (cutFinished || !root.classList.contains('launch-locked')) {
      const inNy = now >= LAUNCH_MS && now < NY_END_MS;
      root.classList.toggle('ny-active', inNy);
      root.dataset.launchStage = inNy ? 'ny' : 'normal';
    }
  }

  // Team Preview switcher bar (strictly rendered only with ?teamPreview=nof2027)
  function resetForPreviewStage(nextStage) {
    clearCutTimers();
    cutStarted = false;
    cutFinished = false;
    nyFireworksPlayed = false;
    previewMode = nextStage;
    previewBaseRealMs = Date.now();
    launchScreen?.classList.remove('is-cutting', 'is-slashed', 'is-parting');
    ribbonFlash?.classList.remove('is-flashing');
    launchClock?.classList.remove('is-done');
    if (launchSkipBtn) launchSkipBtn.hidden = true;
    if (launchHeadline) launchHeadline.textContent = 'Something sharp is coming';
    if (launchKicker) launchKicker.textContent = 'Official Store Opening • Jan 1 • 1:30 PM IST';
    if (nextStage === 'before' || nextStage === 'cut') {
      root.classList.add('launch-locked');
      root.classList.remove('ny-active');
    } else {
      root.classList.remove('launch-locked');
    }
    evaluateLaunchStage();
    renderPreviewDockState();
  }

  function renderPreviewDockState() {
    document.querySelectorAll('[data-tp-stage]').forEach((btn) => {
      btn.setAttribute('aria-pressed', String(btn.dataset.tpStage === previewMode));
    });
  }

  if (isTeamPreview) {
    const dock = document.createElement('aside');
    dock.className = 'team-preview-dock';
    dock.setAttribute('aria-label', 'Team Launch Stage Preview');
    dock.innerHTML = `
      <span class="tp-label">Team Preview</span>
      <div class="tp-btns">
        <button type="button" data-tp-stage="before" aria-pressed="false">Before</button>
        <button type="button" data-tp-stage="cut" aria-pressed="false">Knife Cut</button>
        <button type="button" data-tp-stage="ny" aria-pressed="false">NY 2027</button>
        <button type="button" data-tp-stage="normal" aria-pressed="false">Jan 8+</button>
      </div>
    `;
    document.body.appendChild(dock);
    dock.querySelectorAll('[data-tp-stage]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const next = btn.dataset.tpStage;
        const u = new URL(window.location.href);
        u.searchParams.set('teamPreview', 'nof2027');
        u.searchParams.set('stage', next);
        window.history.replaceState({}, '', u.toString());
        resetForPreviewStage(next);
      });
    });
    renderPreviewDockState();
  }

  // Soft Fireworks Once inside Section 2 ("New Year. New Kitchen.")
  function runSoftFireworksOnce() {
    const canvas = document.getElementById('nyFireworksCanvas');
    if (!canvas || reducedMotion || nyFireworksPlayed) return;
    nyFireworksPlayed = true;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const box = nySection?.getBoundingClientRect();
    canvas.width = Math.max(320, Math.round(box?.width || window.innerWidth));
    canvas.height = Math.max(260, Math.round(box?.height || 420));

    const bursts = [];
    const palette = ['rgba(25,93,238,', 'rgba(90,125,255,', 'rgba(255,255,255,'];
    const schedule = [
      { delay: 80, x: canvas.width * 0.18, y: canvas.height * 0.28 },
      { delay: 520, x: canvas.width * 0.82, y: canvas.height * 0.24 },
      { delay: 1050, x: canvas.width * 0.5, y: canvas.height * 0.2 },
      { delay: 1650, x: canvas.width * 0.72, y: canvas.height * 0.34 }
    ];

    schedule.forEach((b) => {
      setTimeout(() => {
        const col = palette[Math.floor(Math.random() * palette.length)];
        for (let i = 0; i < 28; i++) {
          const ang = (Math.PI * 2 * i) / 28 + (Math.random() * 0.15);
          const spd = 1.1 + Math.random() * 2.2;
          bursts.push({
            x: b.x,
            y: b.y,
            vx: Math.cos(ang) * spd,
            vy: Math.sin(ang) * spd,
            r: 1.5 + Math.random() * 1.6,
            life: 1,
            col
          });
        }
      }, b.delay);
    });

    const tStart = performance.now();
    const frame = (now) => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      let active = false;
      for (const p of bursts) {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.02;
        p.vx *= 0.985;
        p.life -= 0.013;
        if (p.life > 0.02) {
          active = true;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
          ctx.fillStyle = `${p.col}${Math.min(0.65, p.life)})`;
          ctx.fill();
        }
      }
      if (active || now - tStart < 2100) {
        requestAnimationFrame(frame);
      } else {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
      }
    };
    requestAnimationFrame(frame);
  }

  let nySectionInView = false;
  function maybeTriggerNyFireworks() {
    if (nyFireworksPlayed || !root.classList.contains('ny-active') || root.classList.contains('launch-locked')) return;
    if (nySectionInView) runSoftFireworksOnce();
  }

  if (nySection && 'IntersectionObserver' in window) {
    const nyIo = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          nySectionInView = true;
          maybeTriggerNyFireworks();
        }
      });
    }, { threshold: 0.25 });
    nyIo.observe(nySection);
  }

  // Kick off live server sync + stage ticker immediately (edge-cached to stay fast under launch traffic)
  await syncServerTime();
  evaluateLaunchStage();
  stageTickTimer = setInterval(evaluateLaunchStage, 250);

  // Schedule one jittered pre-launch clock verification ~20-40s before 1:30 PM IST (avoids unnecessary polling load)
  const preCutRem = LAUNCH_MS - getNowMs();
  if (!isTeamPreview && preCutRem > 45000 && preCutRem < 24 * 3600 * 1000) {
    const jitterWait = preCutRem - (20000 + Math.floor(Math.random() * 20000));
    if (jitterWait > 0) {
      setTimeout(() => {
        if (!document.hidden && root.classList.contains('launch-locked') && !cutStarted) {
          syncServerTime().then(evaluateLaunchStage);
        }
      }, jitterWait);
    }
  }

  document.addEventListener('visibilitychange', () => {
    if (!document.hidden) evaluateLaunchStage();
  });

  // Load catalog & inject shared chrome cleanly
  const { products } = await window.NofentraCatalog.load();
  window.NofentraUI.injectSharedChrome();
  const esc = window.NofentraUI.escHtml;

  // Apply LAUNCH10 automatically if user clicks the "Start sharp" button
  document.querySelectorAll('[data-apply-promo]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const code = btn.dataset.applyPromo;
      if (code) window.NofentraCart?.applyCoupon(code);
    });
  });

  // Section 2: Auto-changing 3 highlight cards
  const nyCards = [...document.querySelectorAll('#nyCardsGrid .ny-card')];
  const nyDots = [...document.querySelectorAll('#nyCardDots .ny-card-dot')];
  let nyCardIdx = 0;
  let nyCardTimer = 0;

  function setNyCard(idx) {
    if (!nyCards.length) return;
    nyCardIdx = ((idx % nyCards.length) + nyCards.length) % nyCards.length;
    nyCards.forEach((c, i) => {
      c.classList.toggle('is-active', i === nyCardIdx);
    });
    nyDots.forEach((d, i) => d.setAttribute('aria-selected', String(i === nyCardIdx)));
  }

  function startNyCardsAuto() {
    if (reducedMotion || nyCards.length < 2) return;
    clearInterval(nyCardTimer);
    nyCardTimer = setInterval(() => setNyCard(nyCardIdx + 1), NY_CARD_INTERVAL_MS);
  }

  nyDots.forEach((d) => d.addEventListener('click', () => {
    setNyCard(Number(d.dataset.nyDot));
    startNyCardsAuto();
  }));
  nyCards.forEach((c, idx) => c.addEventListener('mouseenter', () => {
    setNyCard(idx);
    clearInterval(nyCardTimer);
  }));
  document.getElementById('nyCardsGrid')?.addEventListener('mouseleave', startNyCardsAuto);
  startNyCardsAuto();

  // Hero Slider: Exact 4 Slides, Photo Left, Blue Panel Right, Arrows, 5s Progress Bar
  const HOMEPAGE_HERO_SLIDES = [
    {
      eyebrow: 'Forged Cutlery',
      headline: 'Cut like a chef.',
      subtext: 'Sub-zero ice-hardened forged blades balanced for clean precision in every prep task.',
      ctaText: 'Shop Knives',
      ctaHref: 'category.html?cat=knives-tools',
      image: 'assets/images/knives-century.webp'
    },
    {
      eyebrow: 'Cookware Collections',
      headline: 'Cook. Serve. Impress.',
      subtext: 'Heavy enameled cast iron and tri-ply stainless cookware engineered for stove-to-table serving.',
      ctaText: 'Shop Cookware',
      ctaHref: 'category.html?cat=cookware',
      image: 'product-images/Bestow/Full Range/LAH--3.webp'
    },
    {
      eyebrow: 'Advance Tri-Ply Cookers',
      headline: 'Dinner, done faster.',
      subtext: 'Tri-ply stainless pressure cookers built for faster heat recovery and everyday kitchen safety.',
      ctaText: 'Shop Pressure Cookers',
      ctaHref: 'category.html?cat=pressure-cookers',
      image: 'product-images/Aero/Aero_3L_Lifestyle_28125.webp'
    },
    {
      eyebrow: 'Home Organisation',
      headline: 'Everything in its place.',
      subtext: 'Fingerprint-resistant brushed stainless step bins and orderly utility essentials for clean kitchens.',
      ctaText: 'Shop Home Storage',
      ctaHref: 'category.html?cat=home-organisation',
      image: 'product-images/Step bin/Trash bins/family.webp'
    }
  ];

  const track = document.getElementById('heroSlidesTrack');
  const dotsWrap = document.getElementById('heroDots');
  const progressFill = document.getElementById('heroProgressFill');
  let activeSlide = 0;
  let heroTimer = 0;

  function restartHeroProgress() {
    if (!progressFill || reducedMotion) return;
    progressFill.classList.remove('is-running');
    void progressFill.offsetWidth;
    progressFill.classList.add('is-running');
  }

  if (track && HOMEPAGE_HERO_SLIDES.length) {
    track.innerHTML = HOMEPAGE_HERO_SLIDES.map((s, idx) => `
      <article class="hero-slide ${idx === 0 ? 'is-active' : ''}" aria-hidden="${idx !== 0}">
        <div class="hero-slide-media">
          <img src="${esc(s.image)}" alt="${esc(s.headline)}" ${idx > 0 ? 'loading="lazy"' : 'fetchpriority="high"'} decoding="async">
        </div>
        <div class="hero-slide-panel">
          <span class="hero-light-sweep" aria-hidden="true"></span>
          <div class="hero-panel-inner">
            <p class="hero-panel-eyebrow">${esc(s.eyebrow)}</p>
            <h1 class="hero-panel-title">${esc(s.headline)}</h1>
            <p class="hero-panel-desc">${esc(s.subtext)}</p>
            <a class="hero-panel-cta" href="${esc(s.ctaHref)}">${esc(s.ctaText)} →</a>
          </div>
        </div>
      </article>
    `).join('');

    dotsWrap.innerHTML = HOMEPAGE_HERO_SLIDES.map((_, idx) =>
      `<button class="hero-dot" type="button" role="tab" aria-label="Slide ${idx + 1}" aria-selected="${idx === 0}" data-slide="${idx}"></button>`
    ).join('');

    const slideEls = [...track.querySelectorAll('.hero-slide')];
    const dotEls = [...dotsWrap.querySelectorAll('.hero-dot')];

    function goSlide(idx) {
      activeSlide = ((idx % HOMEPAGE_HERO_SLIDES.length) + HOMEPAGE_HERO_SLIDES.length) % HOMEPAGE_HERO_SLIDES.length;
      slideEls.forEach((el, i) => {
        const on = i === activeSlide;
        el.classList.toggle('is-active', on);
        el.setAttribute('aria-hidden', String(!on));
      });
      dotEls.forEach((d, i) => d.setAttribute('aria-selected', String(i === activeSlide)));
      restartHeroProgress();
    }

    function startHeroAuto() {
      if (reducedMotion || HOMEPAGE_HERO_SLIDES.length < 2) return;
      clearInterval(heroTimer);
      restartHeroProgress();
      heroTimer = setInterval(() => goSlide(activeSlide + 1), HERO_INTERVAL_MS);
    }

    dotEls.forEach((d) => d.addEventListener('click', () => { goSlide(Number(d.dataset.slide)); startHeroAuto(); }));
    document.getElementById('heroPrevBtn')?.addEventListener('click', () => { goSlide(activeSlide - 1); startHeroAuto(); });
    document.getElementById('heroNextBtn')?.addEventListener('click', () => { goSlide(activeSlide + 1); startHeroAuto(); });

    let sx = 0;
    track.addEventListener('touchstart', (e) => { sx = e.touches[0].clientX; }, { passive: true });
    track.addEventListener('touchend', (e) => {
      const dx = e.changedTouches[0].clientX - sx;
      if (Math.abs(dx) > 42) { goSlide(dx < 0 ? activeSlide + 1 : activeSlide - 1); startHeroAuto(); }
    }, { passive: true });

    const sliderBox = document.getElementById('heroSlider');
    sliderBox?.addEventListener('mouseenter', () => {
      clearInterval(heroTimer);
      if (progressFill) progressFill.style.animationPlayState = 'paused';
    });
    sliderBox?.addEventListener('mouseleave', () => {
      if (progressFill) progressFill.style.animationPlayState = 'running';
      startHeroAuto();
    });

    startHeroAuto();
  }

  // Square Category Tiles (8 Clean Categories)
  const CATEGORY_TILES = [
    {
      title: 'Cookware',
      href: 'category.html?cat=cookware',
      img: 'product-images/ambiente/Fusao/TPCC_Family_13245X.webp'
    },
    {
      title: 'Knives & Tools',
      href: 'category.html?cat=knives-tools',
      img: 'assets/images/knives-polywood.webp'
    },
    {
      title: 'Pressure Cookers',
      href: 'category.html?cat=pressure-cookers',
      img: 'product-images/Aero/India_Pressure_Cooker_Family_26073.webp'
    },
    {
      title: 'Cast Iron',
      href: 'category.html?cat=cookware&sub=Bestow',
      img: 'product-images/ambiente/Titanex/LAH-15-2.webp'
    },
    {
      title: 'Tri-Ply Steel',
      href: 'category.html?cat=cookware&sub=Aeion',
      img: 'product-images/ambiente/aeion/AEION FAM.webp'
    },
    {
      title: 'Kitchen Utensils',
      href: 'category.html?cat=knives-tools&sub=Softta%20Utensils',
      img: 'product-images/Softta/25850160PNMA001.webp',
      fit: 'contain'
    },
    {
      title: 'Step Bins & Storage',
      href: 'category.html?cat=home-organisation',
      img: 'product-images/Step bin/Trash bins/Trash_Bins_0649.webp',
      fit: 'contain'
    },
    {
      title: 'HORECA Commercial',
      href: 'category.html?cat=hospitality-horeca',
      img: 'product-images/HORECA/61220091/61220091PRMA001.webp'
    }
  ];

  const tilesGrid = document.getElementById('categoryTilesGrid');
  if (tilesGrid) {
    tilesGrid.innerHTML = CATEGORY_TILES.map((t) => `
      <a class="cat-tile ${t.fit === 'contain' ? 'is-contain' : ''}" href="${esc(t.href)}">
        <div class="cat-tile-media">
          <img src="${esc(t.img)}" alt="${esc(t.title)}" loading="lazy" decoding="async">
        </div>
        <div class="cat-tile-caption">
          <h3>${esc(t.title)}</h3>
          <span>Explore →</span>
        </div>
      </a>
    `).join('');
  }

  // 8 Best Sellers (Strictly 8 cards)
  const featuredGrid = document.getElementById('featuredGrid');
  function renderBestSellers() {
    if (!featuredGrid) return;
    const priorityIds = [
      'knife-century-block',
      'pro-24609',
      'aeion-casserole',
      'bestow-cobalt-blue',
      'knife-churrasco-board',
      'fusao-casserole',
      'aero-cooker-3l',
      'stepbin-20l'
    ];
    const byId = new Map(products.map((p) => [p.id, p]));
    const curated = priorityIds.map((id) => byId.get(id)).filter(Boolean);
    const curatedIds = new Set(curated.map((p) => p.id));
    const extras = products.filter((p) => p.featured && !curatedIds.has(p.id));
    const list = [...curated, ...extras].slice(0, 8);

    featuredGrid.innerHTML = '';
    list.forEach((p) => featuredGrid.appendChild(window.NofentraUI.buildProductCard(p)));
  }

  document.getElementById('featPrevBtn')?.addEventListener('click', () => {
    if (!featuredGrid) return;
    const step = Math.max(260, Math.round(featuredGrid.clientWidth * 0.8));
    featuredGrid.scrollBy({ left: -step, behavior: 'smooth' });
  });
  document.getElementById('featNextBtn')?.addEventListener('click', () => {
    if (!featuredGrid) return;
    const step = Math.max(260, Math.round(featuredGrid.clientWidth * 0.8));
    featuredGrid.scrollBy({ left: step, behavior: 'smooth' });
  });

  renderBestSellers();
  window.addEventListener('nofentra:catalog-updated', () => {
    products.splice(0, products.length, ...(window.PRODUCTS || []));
    renderBestSellers();
  });

  window.addEventListener('beforeunload', () => clearInterval(stageTickTimer), { once: true });
})();
