const PRODUCTS = window.PRODUCTS || [];

const catalogGrid = document.getElementById('catalogGrid');
const catalogCount = document.getElementById('catalogCount');
const catalogSearch = document.getElementById('catalogSearch');
const catalogSort = document.getElementById('catalogSort');
const filterBtns = [...document.querySelectorAll('.filter-bar button')];
const bagCountEl = document.getElementById('bagCount');
const bagDrawer = document.getElementById('bagDrawer');
const bagItemsEl = document.getElementById('bagItems');
const bagSubtotalEl = document.getElementById('bagSubtotal');
const checkoutBtn = document.getElementById('checkoutBtn');

let activeFilter = 'all';
let searchQuery = '';
let sortMode = 'featured';

function formatInr(amount) {
  return `₹${Number(amount || 0).toLocaleString('en-IN')}`;
}

function renderCatalog() {
  const q = searchQuery.trim().toLowerCase();
  const cartIds = new Set(window.NofentraCart.get().map((i) => i.id));

  let list = PRODUCTS.filter((item) => {
    const matchesCat = activeFilter === 'all' || item.category === activeFilter;
    const matchesQuery =
      !q ||
      item.title.toLowerCase().includes(q) ||
      (item.shortTitle || '').toLowerCase().includes(q) ||
      item.series.toLowerCase().includes(q) ||
      item.desc.toLowerCase().includes(q) ||
      item.spec.toLowerCase().includes(q);
    return matchesCat && matchesQuery;
  });

  if (sortMode === 'price-asc') {
    list = [...list].sort((a, b) => a.price - b.price);
  } else if (sortMode === 'price-desc') {
    list = [...list].sort((a, b) => b.price - a.price);
  }

  catalogCount.textContent = `(${list.length})`;
  catalogGrid.innerHTML = '';

  if (list.length === 0) {
    const empty = document.createElement('div');
    empty.style.cssText = 'grid-column:1/-1;padding:48px 24px;text-align:center;color:var(--sub);border:1px solid var(--line);border-radius:16px;';
    empty.innerHTML = '<strong>No matching knives found.</strong><br>Try clearing your search or selecting All Knives.';
    catalogGrid.appendChild(empty);
    return;
  }

  list.forEach((item) => {
    const inBag = cartIds.has(item.id);
    const card = document.createElement('article');
    card.className = 'product-card';
    card.innerHTML = `
      <a class="product-media ${item.studio ? 'product-media--studio' : ''}" href="product.html?id=${encodeURIComponent(item.id)}">
        <img src="${item.image}" alt="${item.shortTitle || item.title}" decoding="async">
      </a>
      <div class="product-body">
        <span class="product-series">${item.series}</span>
        <h3 class="product-title"><a href="product.html?id=${encodeURIComponent(item.id)}">${item.shortTitle || item.title}</a></h3>
        <p class="product-spec">${item.spec}</p>
        <div class="product-bottom">
          <span class="product-price">${formatInr(item.price)}</span>
          <button class="add-bag-btn ${inBag ? 'is-in-bag' : ''}" type="button" data-add-bag="${item.id}">
            ${inBag ? 'Added ✓' : 'Add to Bag'}
          </button>
        </div>
      </div>
    `;

    card.querySelector('[data-add-bag]').addEventListener('click', () => addToBag(item.id));
    catalogGrid.appendChild(card);
  });
}

function setFilter(cat) {
  activeFilter = cat;
  filterBtns.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.filter === cat)));
  renderCatalog();
}

filterBtns.forEach((btn) => {
  btn.addEventListener('click', () => setFilter(btn.dataset.filter));
});

document.querySelectorAll('[data-nav-filter]').forEach((link) => {
  link.addEventListener('click', () => {
    setFilter(link.dataset.navFilter);
    closeMobileNav();
  });
});

catalogSearch.addEventListener('input', (e) => {
  searchQuery = e.target.value;
  renderCatalog();
});

catalogSort.addEventListener('change', (e) => {
  sortMode = e.target.value;
  renderCatalog();
});

document.getElementById('searchJumpBtn').addEventListener('click', () => {
  document.getElementById('catalog').scrollIntoView({ behavior: 'smooth' });
  setTimeout(() => catalogSearch.focus(), 350);
});

// Shopping Bag Drawer
function syncBag() {
  const items = window.NofentraCart.get();
  const count = items.reduce((sum, i) => sum + (i.qty || 1), 0);
  bagCountEl.textContent = String(count);

  if (items.length === 0) {
    bagItemsEl.innerHTML = `
      <div style="padding:40px 16px;text-align:center;color:var(--sub);border:1px dashed var(--line);border-radius:14px;">
        Your shopping bag is empty.<br>Tap <b>Add to Bag</b> on any knife to start.
      </div>
    `;
    bagSubtotalEl.textContent = '₹0';
    checkoutBtn.href = 'https://wa.me/910000000000?text=' + encodeURIComponent('Hello Nofentra Team, I would like to place a knife order.');
    return;
  }

  let subtotal = 0;
  bagItemsEl.innerHTML = items
    .map((item) => {
      const lineTotal = (item.price || 0) * (item.qty || 1);
      subtotal += lineTotal;
      const meta = [item.variant, item.size].filter(Boolean).join(' • ');
      return `
      <div class="bag-item">
        <img src="${item.image}" alt="${item.title}">
        <div class="bag-item-info">
          <strong>${item.title}</strong>
          <span class="bag-item-meta">${meta}</span>
          <div class="bag-item-controls">
            <div class="qty-stepper">
              <button type="button" data-qty="${item.key}" data-delta="-1" aria-label="Decrease quantity">−</button>
              <span>${item.qty || 1}</span>
              <button type="button" data-qty="${item.key}" data-delta="1" aria-label="Increase quantity">+</button>
            </div>
            <span class="bag-item-price">${formatInr(lineTotal)}</span>
            <button class="bag-remove" type="button" data-remove="${item.key}">Remove</button>
          </div>
        </div>
      </div>`;
    })
    .join('');

  bagItemsEl.querySelectorAll('[data-qty]').forEach((btn) => {
    btn.addEventListener('click', () => {
      window.NofentraCart.updateQty(btn.dataset.qty, Number(btn.dataset.delta));
      syncBag();
      renderCatalog();
    });
  });

  bagItemsEl.querySelectorAll('[data-remove]').forEach((btn) => {
    btn.addEventListener('click', () => {
      window.NofentraCart.remove(btn.dataset.remove);
      syncBag();
      renderCatalog();
    });
  });

  bagSubtotalEl.textContent = formatInr(subtotal);
  const summary = items.map((p, i) => `${i + 1}. ${p.title} (${[p.variant, p.size].filter(Boolean).join(', ')}) x${p.qty}`).join('\n');
  checkoutBtn.href = `https://wa.me/910000000000?text=${encodeURIComponent(
    `Hello Nofentra Team, I would like to order:\n${summary}\nSubtotal: ${formatInr(subtotal)}`
  )}`;
}

function addToBag(id) {
  const product = PRODUCTS.find((p) => p.id === id);
  if (!product) return;
  window.NofentraCart.add({
    product,
    variant: product.variants?.[0]?.label || '',
    size: product.sizes?.[0] || ''
  });
  syncBag();
  renderCatalog();
  openBag();
}

function openBag() {
  syncBag();
  bagDrawer.classList.add('is-open');
  bagDrawer.setAttribute('aria-hidden', 'false');
}

function closeBag() {
  bagDrawer.classList.remove('is-open');
  bagDrawer.setAttribute('aria-hidden', 'true');
}

document.getElementById('openBagBtn').addEventListener('click', openBag);
document.getElementById('closeBagBtn').addEventListener('click', closeBag);
bagDrawer.addEventListener('click', (e) => {
  if (e.target === bagDrawer) closeBag();
});
document.getElementById('clearBagBtn').addEventListener('click', () => {
  window.NofentraCart.clear();
  syncBag();
  renderCatalog();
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
}

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    closeBag();
    closeMobileNav();
  }
});

renderCatalog();
syncBag();
