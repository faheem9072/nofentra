const FINISHES = {
  century: {
    image: 'assets/images/knives-range.webp?v=7',
    alt: 'Nofentra Century Forged 5-Blade Chef, Cleaver and Slicer Suite',
    copy: 'Sub-zero tempered high-carbon stainless steel blades with full-tang forged bolsters and triple-riveted ergonomic handles.'
  },
  wood: {
    image: 'assets/images/knife-tradicional.webp?v=7',
    alt: 'Nofentra Polywood Crimson and Natural Hardwood Kitchen Knife Set',
    copy: 'Cured crimson Polywood and sustainably sourced walnut & beechwood handles engineered for warmth, balance, and moisture resistance.'
  },
  plenus: {
    image: 'assets/images/knife-plenus-2.webp?v=7',
    alt: 'Nofentra Plenus Everyday Prep and Paring Knife Trio',
    copy: 'Precision-ground stainless steel with lightweight matte-onyx handles built for effortless daily chopping, peeling, and prep.'
  }
};

const PRODUCTS = window.PRODUCTS || [];

// DOM references
const header = document.getElementById('siteHeader');
const hero = document.getElementById('hero');
const heroPhoto = document.getElementById('heroPhoto');
const heroCopy = document.getElementById('heroCopy');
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
let searchQuery = '';

function openProductPage(id) {
  window.location.href = `product.html?id=${encodeURIComponent(id)}`;
}

// Subtle hero spotlight cursor tracking
hero.addEventListener('pointermove', (e) => {
  const rect = hero.getBoundingClientRect();
  const x = ((e.clientX - rect.left) / rect.width) * 100;
  const y = ((e.clientY - rect.top) / rect.height) * 100;
  hero.style.setProperty('--mx', `${x.toFixed(1)}%`);
  hero.style.setProperty('--my', `${y.toFixed(1)}%`);
});

// Header scroll shadow
function syncHeader() {
  header.classList.toggle('is-scrolled', window.scrollY > 24);
}
window.addEventListener('scroll', syncHeader, { passive: true });
syncHeader();

// Hero 3-Series Switcher (100% Knives)
finishBtns.forEach((btn) => {
  btn.addEventListener('click', () => {
    const key = btn.dataset.finish;
    const cfg = FINISHES[key];
    if (!cfg || hero.dataset.finish === key) return;

    hero.dataset.finish = key;
    finishBtns.forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
    heroCopy.textContent = cfg.copy;

    heroPhoto.classList.add('is-switching');
    setTimeout(() => {
      heroPhoto.src = cfg.image;
      heroPhoto.alt = cfg.alt;
      heroPhoto.classList.remove('is-switching');
    }, 180);
  });
});

// Spotlight pills filter & smooth jump to catalog
knifePillBtns.forEach((btn) => {
  btn.addEventListener('click', () => {
    const cat = btn.dataset.kseries;
    knifePillBtns.forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
    setFilter(cat);
    document.getElementById('catalog').scrollIntoView({ behavior: 'smooth' });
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

// Render Knife Catalog Cards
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
          <span class="product-spec">₹${Number(item.price || 0).toLocaleString('en-IN')} • ${item.spec}</span>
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
    empty.innerHTML = '<strong>No matching knives found.</strong><br>Try clearing your search or switching to All Knives.';
    catalogGrid.appendChild(empty);
  }
}

function setFilter(cat) {
  activeFilter = cat;
  filterBtns.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.filter === cat)));
  knifePillBtns.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.kseries === cat)));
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
        Your Quote List is empty.<br>Tap <b>+ Quote</b> or open any knife to add to cart.
      </div>
    `;
    sendWaBtn.href = 'https://wa.me/910000000000?text=' + encodeURIComponent('Hello Nofentra Team, I would like to enquire about your knife and cutlery catalog.');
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
  const waMsg = encodeURIComponent(`Hello Nofentra Worldwide Team,\nPlease share pricing & availability for these knife collections:\n${summary}`);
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

renderCatalog();
syncTray();
