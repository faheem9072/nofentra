(async () => {
  const { products, meta } = await window.NofentraCatalog.load();
  window.NofentraUI.injectSharedChrome();
  const esc = window.NofentraUI.escHtml;

  const params = new URLSearchParams(window.location.search);
  let activeCat = params.get('cat') || 'all';
  let activeSub = params.get('sub') || 'all';
  let activeQ = params.get('q') || '';
  let visibleLimit = 24;

  const searchInp = document.getElementById('catSearchInput');
  const pricingSel = document.getElementById('catPricingFilter');
  const variantSel = document.getElementById('catVariantFilter');
  const sortSel = document.getElementById('catSortSelect');
  const grid = document.getElementById('catGrid');
  const mainPills = document.getElementById('mainCatPills');
  const subPills = document.getElementById('subCatPills');
  const pagWrap = document.getElementById('catPaginationWrap');
  const loadMoreBtn = document.getElementById('catLoadMoreBtn');
  const pagInfo = document.getElementById('catPaginationInfo');

  if (searchInp && activeQ) searchInp.value = activeQ;

  const validCats = new Set((meta.categories || []).map((c) => c.id));
  if (activeCat !== 'all' && !validCats.has(activeCat)) activeCat = 'all';

  function syncUrl() {
    const u = new URL(window.location.href);
    if (activeCat !== 'all') u.searchParams.set('cat', activeCat); else u.searchParams.delete('cat');
    if (activeSub !== 'all') u.searchParams.set('sub', activeSub); else u.searchParams.delete('sub');
    const qVal = (searchInp?.value || '').trim();
    if (qVal) u.searchParams.set('q', qVal); else u.searchParams.delete('q');
    window.history.replaceState({}, '', u.toString());
  }

  function renderHeadersAndPills() {
    const catMeta = (meta.categories || []).find((c) => c.id === activeCat);
    const titleEl = document.getElementById('catPageTitle');
    const descEl = document.getElementById('catPageDesc');
    const eyeEl = document.getElementById('catEyebrow');
    const crumbsEl = document.getElementById('catBreadcrumbs');

    const titleText = activeSub !== 'all' ? `${activeSub}${catMeta ? ` — ${catMeta.shortName}` : ''}` : (catMeta ? catMeta.name : 'All Products');
    if (titleEl) titleEl.textContent = titleText;
    if (descEl) descEl.textContent = catMeta ? catMeta.tagline : 'Explore every collection across cookware, pressure cookers, cutlery, step bins, and HORECA commercial equipment.';
    if (eyeEl) eyeEl.textContent = catMeta ? catMeta.name : 'Complete Store Catalog';
    document.title = `${titleText} — Nofentra`;

    if (crumbsEl) {
      const parts = [`<a href="index.html">Home</a>`];
      if (catMeta) parts.push(`<a href="category.html?cat=${encodeURIComponent(catMeta.id)}">${esc(catMeta.name)}</a>`);
      else parts.push(`<span>Catalog</span>`);
      if (activeSub !== 'all') parts.push(`<span>${esc(activeSub)}</span>`);
      crumbsEl.innerHTML = parts.join('<span class="crumb-sep">/</span>');
    }

    // Main category pills
    if (mainPills) {
      const allBtn = `<button class="filter-pill" type="button" role="tab" aria-pressed="${activeCat === 'all'}" data-mcat="all">All (${products.length})</button>`;
      const catBtns = (meta.categories || []).map((c) => {
        const cnt = products.filter((p) => p.category === c.id).length;
        return `<button class="filter-pill" type="button" role="tab" aria-pressed="${activeCat === c.id}" data-mcat="${esc(c.id)}">${esc(c.shortName || c.name)} (${cnt})</button>`;
      }).join('');
      mainPills.innerHTML = allBtn + catBtns;
      mainPills.querySelectorAll('[data-mcat]').forEach((b) => b.addEventListener('click', () => {
        activeCat = b.dataset.mcat;
        activeSub = 'all';
        visibleLimit = 24;
        syncUrl();
        renderHeadersAndPills();
        renderGrid();
      }));
    }

    // Subcategory pills
    if (subPills) {
      const pool = activeCat === 'all' ? products : products.filter((p) => p.category === activeCat);
      const subCounts = {};
      pool.forEach((p) => { subCounts[p.subcategory] = (subCounts[p.subcategory] || 0) + 1; });
      const subs = Object.keys(subCounts).sort();
      if (subs.length > 1) {
        subPills.hidden = false;
        const allSubBtn = `<button class="sub-pill" type="button" role="tab" aria-pressed="${activeSub === 'all'}" data-subcat="all">All Series (${pool.length})</button>`;
        const btns = subs.map((s) =>
          `<button class="sub-pill" type="button" role="tab" aria-pressed="${activeSub === s}" data-subcat="${esc(s)}">${esc(s)} (${subCounts[s]})</button>`
        ).join('');
        subPills.innerHTML = allSubBtn + btns;
        subPills.querySelectorAll('[data-subcat]').forEach((b) => b.addEventListener('click', () => {
          activeSub = b.dataset.subcat;
          visibleLimit = 24;
          syncUrl();
          renderHeadersAndPills();
          renderGrid();
        }));
      } else {
        subPills.hidden = true;
        subPills.innerHTML = '';
      }
    }
  }

  function getFiltered() {
    const q = (searchInp?.value || '').trim().toLowerCase();
    const pr = pricingSel?.value || 'all';
    const vr = variantSel?.value || 'all';
    const sort = sortSel?.value || 'featured';

    let list = products.filter((p) => {
      if (activeCat !== 'all' && p.category !== activeCat) return false;
      if (activeSub !== 'all' && p.subcategory !== activeSub) return false;
      const isPriced = window.NofentraFormat.isPriced(p.price);
      if (pr === 'priced' && !isPriced) return false;
      if (pr === 'quote' && isPriced) return false;
      if (vr === 'variants' && !(Array.isArray(p.variants) && p.variants.length > 1)) return false;
      if (q) {
        const optSkus = (p.sizeOptions || []).map((o) => o.sku || '').join(' ');
        const varSkus = (p.variants || []).map((v) => v.sku || '').join(' ');
        const hay = `${p.title} ${p.shortTitle} ${p.officialName || ''} ${p.serialNumber || ''} ${optSkus} ${varSkus} ${p.variant || ''} ${p.capacity || ''} ${p.category} ${p.subcategory} ${p.series} ${p.id} ${p.desc || ''} ${(p.sizes || []).join(' ')}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    if (sort === 'az') {
      list = [...list].sort((a, b) => (a.shortTitle || a.title).localeCompare(b.shortTitle || b.title));
    } else if (sort === 'price-asc') {
      list = [...list].sort((a, b) => (a.price ?? 9999999) - (b.price ?? 9999999));
    } else if (sort === 'price-desc') {
      list = [...list].sort((a, b) => (b.price ?? -1) - (a.price ?? -1));
    } else {
      list = [...list].sort((a, b) => {
        const featDiff = Number(Boolean(b.featured)) - Number(Boolean(a.featured));
        if (featDiff !== 0) return featDiff;
        const aVer = Number(Boolean((a.serialNumber || '').trim() && window.NofentraFormat.isPriced(a.price)));
        const bVer = Number(Boolean((b.serialNumber || '').trim() && window.NofentraFormat.isPriced(b.price)));
        if (bVer !== aVer) return bVer - aVer;
        return Number(window.NofentraFormat.isPriced(b.price)) - Number(window.NofentraFormat.isPriced(a.price));
      });
    }
    return list;
  }

  function renderGrid() {
    if (!grid) return;
    const filtered = getFiltered();
    document.getElementById('catTotalVisible').textContent = String(filtered.length);
    const slice = filtered.slice(0, visibleLimit);

    grid.innerHTML = '';
    if (!filtered.length) {
      grid.innerHTML = `<div style="grid-column:1/-1;padding:48px 20px;text-align:center;color:var(--text-muted);border:1px dashed var(--line);border-radius:18px;">No products match these filters. Try resetting filters or searching a different keyword.</div>`;
      if (pagWrap) pagWrap.hidden = true;
      return;
    }

    const frag = document.createDocumentFragment();
    slice.forEach((p) => frag.appendChild(window.NofentraUI.buildProductCard(p)));
    grid.appendChild(frag);

    if (pagWrap) {
      if (filtered.length > visibleLimit) {
        pagWrap.hidden = false;
        pagInfo.textContent = `Showing ${slice.length} of ${filtered.length} products`;
      } else {
        pagWrap.hidden = true;
      }
    }
  }

  loadMoreBtn?.addEventListener('click', () => {
    visibleLimit += 24;
    renderGrid();
  });

  [searchInp, pricingSel, variantSel, sortSel].forEach((el) => {
    el?.addEventListener('input', () => { visibleLimit = 24; syncUrl(); renderGrid(); });
    el?.addEventListener('change', () => { visibleLimit = 24; syncUrl(); renderGrid(); });
  });

  document.getElementById('catResetBtn')?.addEventListener('click', () => {
    activeCat = 'all';
    activeSub = 'all';
    visibleLimit = 24;
    if (searchInp) searchInp.value = '';
    if (pricingSel) pricingSel.value = 'all';
    if (variantSel) variantSel.value = 'all';
    if (sortSel) sortSel.value = 'featured';
    syncUrl();
    renderHeadersAndPills();
    renderGrid();
  });

  renderHeadersAndPills();
  renderGrid();
  window.addEventListener('nofentra:catalog-updated', () => {
    products.splice(0, products.length, ...(window.PRODUCTS || []));
    renderHeadersAndPills();
    renderGrid();
  });
})();
