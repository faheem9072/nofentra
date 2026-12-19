const FINISHES = {
  steel: {
    image: 'assets/images/hero-steel.webp?v=4',
    alt: 'Nofentra Mirror-finish Stainless Steel Saucepan with Lid',
    copy: 'Mirror-finish tri-ply stainless steel with crystal-clear lids and ergonomic riveted handles — crafted for everyday mastery.',
    lightHeader: false,
    framed: false
  },
  matte: {
    image: 'assets/images/hero-matte.webp?v=4',
    alt: 'Nofentra Heritage Matte Black Cast Iron Casserole with Tempered Glass Lid',
    copy: 'Pre-seasoned matte black cast iron & non-stick architecture built for minimal oil cooking, high-heat searing, and rich flavor.',
    lightHeader: true,
    framed: false
  },
  ceramic: {
    image: 'assets/images/coldforged-casserole.webp',
    alt: 'Nofentra Powder Blue Cold-Forged Ceramic Casserole with Tempered Glass Lid',
    copy: 'Cold-forged ceramic cookware with cool-touch comfort grips and smooth PFOA-free interiors for effortless everyday cooking.',
    lightHeader: false,
    framed: true
  }
};

const PRODUCTS = window.PRODUCTS || [];

// DOM references
const header = document.getElementById('siteHeader');
const hero = document.getElementById('hero');
const heroPhoto = document.getElementById('heroPhoto');
const heroCopy = document.getElementById('heroCopy');
const knivesGallery = document.getElementById('knivesGallery');
const knifePillBtns = [...document.querySelectorAll('#knifeSeriesPills button')];
const catalogGrid = document.getElementById('catalogGrid');
const catalogSearch = document.getElementById('catalogSearch');
const filterBtns = [...document.querySelectorAll('.filter-tabs button')];
const finishBtns = [...document.querySelectorAll('.finish-switcher button')];
const trayCountEl = document.getElementById('trayCount');
const drawer = document.getElementById('trayDrawer');
const drawerItems = document.getElementById('drawerItems');
const sendWaBtn = document.getElementById('sendWhatsappQuote');

let activeFilter = 'all';
let activeKnifeSeries = 'all';
let searchQuery = '';

function openProductPage(id) {
  window.location.href = `product.html?id=${encodeURIComponent(id)}`;
}

// Hero spotlight cursor tracking
hero.addEventListener('pointermove', (e) => {
  const rect = hero.getBoundingClientRect();
  const x = ((e.clientX - rect.left) / rect.width) * 100;
  const y = ((e.clientY - rect.top) / rect.height) * 100;
  hero.style.setProperty('--mx', `${x.toFixed(1)}%`);
  hero.style.setProperty('--my', `${y.toFixed(1)}%`);
});

// Header adaptive scroll state
function syncHeader() {
  const scrolled = window.scrollY > 48;
  header.classList.toggle('is-scrolled', scrolled);
  header.classList.toggle('is-light-hero', !scrolled && hero.dataset.finish === 'matte');
}
window.addEventListener('scroll', syncHeader, { passive: true });
syncHeader();

// Hero 3-Finish Studio Switcher
finishBtns.forEach((btn) => {
  btn.addEventListener('click', () => {
    const key = btn.dataset.finish;
    const cfg = FINISHES[key];
    if (!cfg || hero.dataset.finish === key) return;

    hero.dataset.finish = key;
    finishBtns.forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
    heroCopy.textContent = cfg.copy;
    syncHeader();

    heroPhoto.classList.add('is-switching');
    setTimeout(() => {
      heroPhoto.src = cfg.image;
      heroPhoto.alt = cfg.alt;
      heroPhoto.classList.toggle('is-framed', Boolean(cfg.framed));
      heroPhoto.classList.remove('is-switching');
    }, 180);
  });
});

// Render Knife Spotlight Gallery (clicking any knife opens its Product Detail Page)
function renderKnivesGallery() {
  const knives = PRODUCTS.filter((p) => p.category === 'cutlery' && p.id !== 'knife-century-block');
  knivesGallery.innerHTML = '';

  knives.forEach((item) => {
    const tile = document.createElement('article');
    tile.className = 'knife-tile';
    if (activeKnifeSeries !== 'all' && item.kseries !== activeKnifeSeries) {
      tile.hidden = true;
    }

    tile.innerHTML = `
      <div class="knife-tile-img ${item.studio ? 'is-contain' : ''}">
        <img src="${item.image}" alt="${item.title}" decoding="async">
      </div>
      <div class="knife-tile-meta">
        <span class="knife-tile-series">${item.series}</span>
        <h3 class="knife-tile-title">${item.title}</h3>
        <p class="knife-tile-sub">${item.spec} • $${item.price}</p>
      </div>
    `;
    tile.addEventListener('click', () => openProductPage(item.id));
    knivesGallery.appendChild(tile);
  });
}

knifePillBtns.forEach((btn) => {
  btn.addEventListener('click', () => {
    activeKnifeSeries = btn.dataset.kseries;
    knifePillBtns.forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
    renderKnivesGallery();
  });
});

// Expanding collection panels
const panels = [...document.querySelectorAll('.col-panel')];
panels.forEach((panel) => {
  const activate = () => panels.forEach((p) => p.classList.toggle('is-active', p === panel));
  panel.addEventListener('mouseenter', activate);
  panel.addEventListener('focus', activate);
  panel.addEventListener('click', activate);
});

// Jump from collection panel to catalog filter
document.querySelectorAll('[data-filter-jump]').forEach((link) => {
  link.addEventListener('click', () => {
    setFilter(link.dataset.filterJump);
  });
});

// Render product cards (clicking product opens product.html?id=...)
function renderCatalog() {
  catalogGrid.innerHTML = '';
  const q = searchQuery.trim().toLowerCase();
  const cartIds = new Set(window.NofentraCart.get().map((i) => i.id));
  let visibleCount = 0;

  PRODUCTS.forEach((item) => {
    const matchesCat = activeFilter === 'all' || item.category === activeFilter;
    const matchesQuery =
      !q ||
      item.title.toLowerCase().includes(q) ||
      (item.shortTitle || '').toLowerCase().includes(q) ||
      item.series.toLowerCase().includes(q) ||
      item.desc.toLowerCase().includes(q) ||
      item.spec.toLowerCase().includes(q);

    const card = document.createElement('article');
    card.className = 'product-card';
    if (!(matchesCat && matchesQuery)) {
      card.hidden = true;
    } else {
      visibleCount += 1;
    }

    const inTray = cartIds.has(item.id);
    card.innerHTML = `
      <a class="product-media ${item.studio ? 'product-media--studio' : 'product-media--cover'}" href="product.html?id=${encodeURIComponent(item.id)}">
        <span class="product-badge">${item.badge}</span>
        <img src="${item.image}" alt="${item.title}" decoding="async">
      </a>
      <div class="product-body">
        <span class="product-series">${item.series}</span>
        <h3 class="product-title"><a href="product.html?id=${encodeURIComponent(item.id)}">${item.title}</a></h3>
        <p class="product-desc">${item.desc}</p>
        <div class="product-meta">
          <span class="product-spec">$${item.price} • ${item.spec}</span>
          <div class="product-actions">
            <a class="icon-btn" href="product.html?id=${encodeURIComponent(item.id)}">View</a>
            <button class="icon-btn ${inTray ? 'is-added' : ''}" type="button" data-toggle-tray="${item.id}">
              ${inTray ? 'Added ✓' : '+ Quote'}
            </button>
          </div>
        </div>
      </div>
    `;

    card.querySelector('[data-toggle-tray]').addEventListener('click', () => toggleTray(item.id));
    catalogGrid.appendChild(card);
  });

  if (visibleCount === 0) {
    const empty = document.createElement('div');
    empty.style.cssText = 'grid-column:1/-1;padding:48px 24px;text-align:center;color:var(--sub);background:#fff;border-radius:18px;border:1px solid var(--line);';
    empty.innerHTML = '<strong>No matching cookware or cutlery found.</strong><br>Try clearing your search or switching to All Range.';
    catalogGrid.appendChild(empty);
  }
}

function setFilter(cat) {
  activeFilter = cat;
  filterBtns.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.filter === cat)));
  renderCatalog();
}

filterBtns.forEach((btn) => {
  btn.addEventListener('click', () => setFilter(btn.dataset.filter));
});

catalogSearch.addEventListener('input', (e) => {
  searchQuery = e.target.value;
  renderCatalog();
});

// Shared Cart / Quote Drawer
function syncTray() {
  const items = window.NofentraCart.get();
  const count = items.reduce((sum, i) => sum + (i.qty || 1), 0);
  trayCountEl.textContent = String(count);

  if (items.length === 0) {
    drawerItems.innerHTML = `
      <div style="padding:36px 16px;text-align:center;color:var(--sub);border:1px dashed var(--line);border-radius:14px;">
        Your Quote List is empty.<br>Tap <b>+ Quote</b> or open any product to add to cart.
      </div>
    `;
    sendWaBtn.href = 'https://wa.me/910000000000?text=' + encodeURIComponent('Hello Nofentra Team, I would like to enquire about your kitchenware & cutlery catalog.');
    return;
  }

  drawerItems.innerHTML = items
    .map(
      (item) => `
      <div class="drawer-item">
        <img src="${item.image}" alt="${item.title}">
        <div class="drawer-item-info">
          <strong>${item.title}</strong>
          <span>${[item.variant, item.size, `Qty ${item.qty}`].filter(Boolean).join(' • ')}</span>
        </div>
        <button class="drawer-remove" type="button" data-remove="${item.key}" aria-label="Remove ${item.title}">×</button>
      </div>
    `
    )
    .join('');

  drawerItems.querySelectorAll('[data-remove]').forEach((btn) => {
    btn.addEventListener('click', () => {
      window.NofentraCart.remove(btn.dataset.remove);
      syncTray();
      renderCatalog();
    });
  });

  const summary = items.map((p, i) => `${i + 1}. ${p.title} (${[p.variant, p.size].filter(Boolean).join(', ')}) x${p.qty}`).join('\n');
  const waMsg = encodeURIComponent(`Hello Nofentra Worldwide Team,\nPlease share pricing & availability for:\n${summary}`);
  sendWaBtn.href = `https://wa.me/910000000000?text=${waMsg}`;
}

function toggleTray(id) {
  const product = PRODUCTS.find((p) => p.id === id);
  if (!product) return;
  const items = window.NofentraCart.get();
  const existing = items.find((i) => i.id === id);
  if (existing) {
    items.filter((i) => i.id === id).forEach((i) => window.NofentraCart.remove(i.key));
  } else {
    window.NofentraCart.add({
      product,
      variant: product.variants?.[0]?.label || '',
      size: product.sizes?.[0] || ''
    });
  }
  syncTray();
  renderCatalog();
}

function openDrawer() {
  syncTray();
  drawer.classList.add('is-open');
  drawer.setAttribute('aria-hidden', 'false');
}

function closeDrawer() {
  drawer.classList.remove('is-open');
  drawer.setAttribute('aria-hidden', 'true');
}

document.getElementById('openTrayBtn').addEventListener('click', openDrawer);
document.getElementById('openTrayCta').addEventListener('click', openDrawer);
document.getElementById('closeTrayBtn').addEventListener('click', closeDrawer);
drawer.addEventListener('click', (e) => {
  if (e.target === drawer) closeDrawer();
});
document.getElementById('clearTrayBtn').addEventListener('click', () => {
  window.NofentraCart.clear();
  syncTray();
  renderCatalog();
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    closeDrawer();
    closeMobileNav();
  }
});

// Mobile Navigation Drawer
const mobileNavDrawer = document.getElementById('mobileNavDrawer');
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const closeMobileNavBtn = document.getElementById('closeMobileNavBtn');

function openMobileNav() {
  if (!mobileNavDrawer) return;
  mobileNavDrawer.hidden = false;
  mobileNavDrawer.classList.add('is-open');
  mobileNavDrawer.setAttribute('aria-hidden', 'false');
}

function closeMobileNav() {
  if (!mobileNavDrawer) return;
  mobileNavDrawer.classList.remove('is-open');
  mobileNavDrawer.hidden = true;
  mobileNavDrawer.setAttribute('aria-hidden', 'true');
}

if (mobileMenuBtn) mobileMenuBtn.addEventListener('click', openMobileNav);
if (closeMobileNavBtn) closeMobileNavBtn.addEventListener('click', closeMobileNav);
if (mobileNavDrawer) {
  mobileNavDrawer.addEventListener('click', (e) => {
    if (e.target === mobileNavDrawer) closeMobileNav();
  });
  mobileNavDrawer.querySelectorAll('a').forEach((a) => {
    a.addEventListener('click', closeMobileNav);
  });
}

renderKnivesGallery();
renderCatalog();
syncTray();
