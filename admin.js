(async () => {
  await window.NofentraCatalog.load();
  const formatInr = (n) => (typeof n === 'number' && n > 0) ? `₹${Number(n).toLocaleString('en-IN')}` : 'Price on request';
  const cardThumb = (p) => window.NofentraFormat?.thumb({ image: p }) || p;

  const CAT_LABELS = {
    'cookware': 'Cookware',
    'pressure-cookers': 'Pressure Cookers',
    'knives-tools': 'Knives & Kitchen Tools',
    'home-organisation': 'Home & Organisation',
    'hospitality-horeca': 'Hospitality & HORECA'
  };

  let activeView = 'overview';
  let catFilter = 'all';
  let orderStatusFilter = 'all';
  let deleteConfirmId = null;

  const toastEl = document.getElementById('admToast');
  let toastTimer = 0;
  function showToast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => { toastEl.hidden = true; }, 3200);
  }

  // View Switching (Rail + Mobile Dock + Shortcuts)
  function switchView(view) {
    activeView = view;
    document.querySelectorAll('.adm-view').forEach((sec) => {
      sec.hidden = sec.id !== `view-${view}`;
    });
    document.querySelectorAll('[data-view]').forEach((btn) => {
      btn.setAttribute('aria-current', btn.dataset.view === view ? 'page' : 'false');
    });
    if (view === 'overview') renderOverview();
    if (view === 'catalog') renderCatalog();
    if (view === 'orders') renderOrders();
    if (view === 'settings') loadSettingsForm();
  }

  document.querySelectorAll('[data-view]').forEach((btn) => {
    btn.addEventListener('click', () => switchView(btn.dataset.view));
  });
  document.querySelectorAll('[data-jump-view]').forEach((btn) => {
    btn.addEventListener('click', () => switchView(btn.dataset.jumpView));
  });

  function syncRailCounts() {
    const prods = window.PRODUCTS || [];
    const orders = window.NofentraOrders?.list() || [];
    document.getElementById('railCatalogCount').textContent = String(prods.length);
    document.getElementById('railOrderCount').textContent = String(orders.length);
  }

  // 1. Overview Renderer
  function renderOverview() {
    const prods = window.PRODUCTS || [];
    const orders = window.NofentraOrders?.list() || [];
    const cfg = window.PDP_CONFIG || {};
    const grossRev = orders.reduce((s, o) => s + (Number(o.total) || 0), 0);
    const pendingCount = orders.filter((o) => o.status === 'Pending' || o.status === 'Engraving').length;
    const avgPrice = prods.length ? Math.round(prods.reduce((s, p) => s + (p.price || 0), 0) / prods.length) : 0;

    document.getElementById('kpiGrid').innerHTML = `
      <div class="adm-kpi-card">
        <span>Active Blades</span>
        <strong>${prods.length} SKUs</strong>
        <small>Avg ${formatInr(avgPrice)} per blade</small>
      </div>
      <div class="adm-kpi-card">
        <span>Store Orders</span>
        <strong>${orders.length} Orders</strong>
        <small>${pendingCount} awaiting fulfillment</small>
      </div>
      <div class="adm-kpi-card">
        <span>Recorded Revenue</span>
        <strong>${formatInr(grossRev)}</strong>
        <small>Across UPI, Card &amp; COD</small>
      </div>
      <div class="adm-kpi-card">
        <span>Free Shipping</span>
        <strong>${formatInr(cfg.freeShippingThreshold || 2500)}</strong>
        <small>Code BRAZIL10 (${cfg.coupons?.BRAZIL10?.percent || 10}% off)</small>
      </div>
    `;

    document.getElementById('mixTotalBadge').textContent = `${prods.length} SKUs`;
    const barsEl = document.getElementById('collectionBars');
    barsEl.innerHTML = Object.entries(CAT_LABELS).map(([k, label]) => {
      const count = prods.filter((p) => p.category === k).length;
      const pct = prods.length ? Math.round((count / prods.length) * 100) : 0;
      return `
        <div class="adm-bar-row">
          <div class="adm-bar-meta"><strong>${label}</strong><span>${count} items (${pct}%)</span></div>
          <div class="adm-bar-track"><div class="adm-bar-fill" style="width:${pct}%"></div></div>
        </div>
      `;
    }).join('');

    const recentEl = document.getElementById('recentOrdersList');
    recentEl.innerHTML = orders.slice(0, 4).map((o) => `
      <div class="adm-recent-row">
        <div>
          <strong>${o.ref} — ${o.name}</strong>
          <small>${o.items.map((i) => `${i.title} ×${i.qty}`).join(', ')} • ${formatInr(o.total)}</small>
        </div>
        <span class="adm-status-pill ${o.status === 'Delivered' ? 'is-done' : ''}">${o.status}</span>
      </div>
    `).join('') || '<p style="font-size:13px;color:var(--text-muted);">No orders recorded yet.</p>';

    syncRailCounts();
  }

  // 2. Catalog Renderer
  const catSearch = document.getElementById('catSearch');
  const catSort = document.getElementById('catSort');

  function renderCatalog() {
    const prods = window.PRODUCTS || [];
    const q = (catSearch?.value || '').trim().toLowerCase();
    const sort = catSort?.value || 'featured';

    let list = prods.filter((p) => {
      if (catFilter !== 'all' && p.category !== catFilter) return false;
      if (q) {
        const hay = `${p.shortTitle} ${p.title} ${p.series} ${p.steelType} ${p.handleMaterial}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    if (sort === 'price-asc') list = [...list].sort((a, b) => a.price - b.price);
    else if (sort === 'price-desc') list = [...list].sort((a, b) => b.price - a.price);
    else if (sort === 'title') list = [...list].sort((a, b) => (a.shortTitle || a.title).localeCompare(b.shortTitle || b.title));

    document.getElementById('catTitleCount').textContent = `(${list.length})`;
    const wrap = document.getElementById('adminCatalogList');

    if (!list.length) {
      wrap.innerHTML = '<div class="adm-card" style="text-align:center;color:var(--text-muted);">No blades match your filter.</div>';
      return;
    }

    wrap.innerHTML = list.map((p) => `
      <div class="adm-prod-row">
        <img class="adm-prod-thumb" src="${cardThumb(p.image)}" alt="${p.shortTitle || p.title}" loading="lazy">
        <div class="adm-prod-info">
          <strong>${p.shortTitle || p.title}</strong>
          <small>${CAT_LABELS[p.category] || p.category} • ${p.steelType || ''} • ${p.bladeLength || p.spec || ''}</small>
          ${p.badge ? `<span class="adm-tag-blue">${p.badge}</span>` : ''}
        </div>
        <div class="adm-prod-price">
          <strong>${formatInr(p.price)}</strong>
          <span>${(p.sizes || []).length} size(s)</span>
        </div>
        <div class="adm-prod-actions">
          <a class="adm-btn-outline adm-btn-sm" href="product.html?id=${encodeURIComponent(p.id)}" target="_blank" rel="noopener">Preview</a>
          <button class="adm-btn-primary adm-btn-sm" type="button" data-edit="${p.id}">Edit</button>
          <button class="adm-btn-outline adm-btn-sm" type="button" data-del="${p.id}">${deleteConfirmId === p.id ? 'Confirm?' : 'Remove'}</button>
        </div>
      </div>
    `).join('');

    wrap.querySelectorAll('[data-edit]').forEach((b) => b.addEventListener('click', () => openKnifeModal(b.dataset.edit)));
    wrap.querySelectorAll('[data-del]').forEach((b) => b.addEventListener('click', () => {
      const id = b.dataset.del;
      if (deleteConfirmId !== id) {
        deleteConfirmId = id;
        renderCatalog();
        return;
      }
      deleteConfirmId = null;
      const next = (window.PRODUCTS || []).filter((x) => x.id !== id);
      window.NofentraStore.saveCatalog(next);
      syncRailCounts();
      renderCatalog();
      showToast('Blade removed from catalog.');
    }));
  }

  document.querySelectorAll('#catFilterBar button').forEach((btn) => btn.addEventListener('click', () => {
    catFilter = btn.dataset.cat;
    document.querySelectorAll('#catFilterBar button').forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
    renderCatalog();
  }));
  catSearch?.addEventListener('input', renderCatalog);
  catSort?.addEventListener('change', renderCatalog);

  // 3. Knife Add / Edit Modal
  const knifeModal = document.getElementById('knifeModal');
  const knifeForm = document.getElementById('knifeForm');
  const kfImage = document.getElementById('kfImage');
  const kfPreviewImg = document.getElementById('kfPreviewImg');

  // Populate image autocomplete datalist from existing catalog photos
  const dl = document.getElementById('knifeImageOptions');
  if (dl) {
    const uniqImgs = [...new Set((window.NOFENTRA_DEFAULT_PRODUCTS || window.PRODUCTS || []).map((p) => p.image))];
    dl.innerHTML = uniqImgs.map((u) => `<option value="${u}">`).join('');
  }

  kfImage?.addEventListener('input', () => {
    kfPreviewImg.src = cardThumb(kfImage.value.trim()) || 'assets/images/cards/knife-extra-set.webp';
  });

  function openKnifeModal(id = null) {
    const p = id ? (window.PRODUCTS || []).find((x) => x.id === id) : null;
    document.getElementById('knifeModalTitle').textContent = p ? `Edit: ${p.shortTitle || p.title}` : 'Add New Brazilian Knife';
    document.getElementById('kfOriginalId').value = p ? p.id : '';
    kfImage.value = p?.image || 'assets/images/knives-range.webp';
    kfPreviewImg.src = cardThumb(kfImage.value);
    document.getElementById('kfShortTitle').value = p?.shortTitle || '';
    document.getElementById('kfTitle').value = p?.title || '';
    document.getElementById('kfCategory').value = p?.category || 'century';
    document.getElementById('kfSeries').value = p?.series || 'Century Forged Series';
    document.getElementById('kfPrice').value = p?.price || 2990;
    document.getElementById('kfBadge').value = p?.badge || 'New Arrival';
    document.getElementById('kfLength').value = p?.bladeLength || '8" (20 cm)';
    document.getElementById('kfSteel').value = p?.steelType || 'DIN 1.4110 High-Carbon Steel';
    document.getElementById('kfHandle').value = p?.handleMaterial || 'Cured Brazilian Hardwood';
    document.getElementById('kfSizes').value = (p?.sizes || ['8" Chef']).join(', ');
    document.getElementById('kfBestUse').value = p?.bestUse || 'Precision Chopping & Prep';
    document.getElementById('kfDesc').value = p?.desc || '';
    document.getElementById('kfBestSeller').checked = Boolean(p?.bestSeller);

    knifeModal.classList.add('is-open');
    knifeModal.setAttribute('aria-hidden', 'false');
  }

  function closeKnifeModal() {
    knifeModal.classList.remove('is-open');
    knifeModal.setAttribute('aria-hidden', 'true');
  }

  document.getElementById('addKnifeTopBtn')?.addEventListener('click', () => openKnifeModal(null));
  document.getElementById('addKnifeCatalogBtn')?.addEventListener('click', () => openKnifeModal(null));
  document.getElementById('closeKnifeModalBtn')?.addEventListener('click', closeKnifeModal);
  document.getElementById('cancelKnifeBtn')?.addEventListener('click', closeKnifeModal);
  knifeModal?.addEventListener('click', (e) => { if (e.target === knifeModal) closeKnifeModal(); });

  knifeForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const origId = document.getElementById('kfOriginalId').value.trim();
    const shortTitle = document.getElementById('kfShortTitle').value.trim();
    const list = [...(window.PRODUCTS || [])];
    const sizesArr = document.getElementById('kfSizes').value.split(',').map((s) => s.trim()).filter(Boolean);
    const imgPath = kfImage.value.trim();

    if (origId) {
      const idx = list.findIndex((x) => x.id === origId);
      if (idx >= 0) {
        list[idx] = {
          ...list[idx],
          shortTitle,
          title: document.getElementById('kfTitle').value.trim(),
          category: document.getElementById('kfCategory').value,
          series: document.getElementById('kfSeries').value.trim(),
          price: Number(document.getElementById('kfPrice').value),
          badge: document.getElementById('kfBadge').value.trim(),
          bladeLength: document.getElementById('kfLength').value.trim(),
          spec: document.getElementById('kfLength').value.trim(),
          steelType: document.getElementById('kfSteel').value.trim(),
          handleMaterial: document.getElementById('kfHandle').value.trim(),
          sizes: sizesArr.length ? sizesArr : ['Standard'],
          bestUse: document.getElementById('kfBestUse').value.trim(),
          desc: document.getElementById('kfDesc').value.trim(),
          bestSeller: document.getElementById('kfBestSeller').checked,
          image: imgPath,
          gallery: [imgPath, ...(list[idx].gallery || []).filter((g) => g !== imgPath)]
        };
      }
      showToast(`Updated "${shortTitle}" in live storefront.`);
    } else {
      const slug = `knife-${shortTitle.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'custom'}-${Date.now().toString(36).slice(-3)}`;
      list.unshift({
        id: slug,
        category: document.getElementById('kfCategory').value,
        series: document.getElementById('kfSeries').value.trim(),
        shortTitle,
        title: document.getElementById('kfTitle').value.trim(),
        price: Number(document.getElementById('kfPrice').value),
        bestSeller: document.getElementById('kfBestSeller').checked,
        variantLabel: 'Finish',
        variants: [{ label: document.getElementById('kfHandle').value.trim(), color: '#000000', image: imgPath }],
        sizes: sizesArr.length ? sizesArr : ['Standard'],
        gallery: [imgPath],
        desc: document.getElementById('kfDesc').value.trim(),
        spec: document.getElementById('kfLength').value.trim(),
        badge: document.getElementById('kfBadge').value.trim() || 'New',
        image: imgPath,
        studio: false,
        steelType: document.getElementById('kfSteel').value.trim(),
        bladeLength: document.getElementById('kfLength').value.trim(),
        handleMaterial: document.getElementById('kfHandle').value.trim(),
        weight: '210 g',
        bestUse: document.getElementById('kfBestUse').value.trim(),
        hardness: '56–58 HRC',
        warranty: 'Backed by Nofentra craftsmanship guarantee.',
        care: 'Hand wash and towel dry immediately after use.'
      });
      showToast(`Added "${shortTitle}" to catalog.`);
    }

    window.NofentraStore.saveCatalog(list);
    closeKnifeModal();
    syncRailCounts();
    if (activeView === 'catalog') renderCatalog();
    else renderOverview();
  });

  // 4. Orders Renderer
  function renderOrders() {
    const orders = window.NofentraOrders?.list() || [];
    const list = orderStatusFilter === 'all' ? orders : orders.filter((o) => o.status === orderStatusFilter);
    const wrap = document.getElementById('adminOrdersList');

    if (!list.length) {
      wrap.innerHTML = '<div class="adm-card" style="text-align:center;color:var(--text-muted);">No orders in this status queue.</div>';
      return;
    }

    wrap.innerHTML = list.map((o) => {
      const dateStr = new Date(o.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' });
      const waMsg = encodeURIComponent(`Hello ${o.name}, your Nofentra order ${o.ref} (${formatInr(o.total)}) status is now: ${o.status}.`);
      return `
        <article class="adm-order-card">
          <div class="adm-order-top">
            <div>
              <div class="adm-order-ref">${o.ref} <span class="adm-tag-blue">${o.payment}</span></div>
              <p class="adm-order-meta">${o.name} • ${o.phone} • ${dateStr}</p>
              <p class="adm-order-meta">${o.address}</p>
            </div>
            <strong style="font-family:var(--font);font-weight:700;letter-spacing:-0.02em;font-size:22px;color:var(--text);">${formatInr(o.total)}</strong>
          </div>

          <div class="adm-order-items">
            ${(o.items || []).map((i) => `
              <div class="adm-order-item">
                <div>
                  <strong>${i.title}</strong> × ${i.qty}
                  <span style="color:var(--text-muted);">(${[i.variant, i.size].filter(Boolean).join(', ') || 'Standard'})</span>
                  ${i.engraving ? `<span class="adm-engrave-chip">✦ Engrave: "${i.engraving}"</span>` : ''}
                </div>
                <span>${formatInr((i.price || 0) * (i.qty || 1))}</span>
              </div>`).join('')}
          </div>

          <div class="adm-order-foot">
            <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
              <label style="font-size:12px;font-weight:500;color:var(--text);">Status:
                <select class="adm-status-select" data-order-status="${o.ref}">
                  ${['Pending', 'Engraving', 'Shipped', 'Delivered'].map((st) => `<option value="${st}" ${o.status === st ? 'selected' : ''}>${st}</option>`).join('')}
                </select>
              </label>
            </div>
            <div style="display:flex;gap:8px;flex-wrap:wrap;">
              <a class="adm-btn-outline adm-btn-sm" href="https://wa.me/910000000000?text=${waMsg}" target="_blank" rel="noopener">WhatsApp Customer</a>
              <button class="adm-btn-outline adm-btn-sm" type="button" data-order-del="${o.ref}">Delete</button>
            </div>
          </div>
        </article>
      `;
    }).join('');

    wrap.querySelectorAll('[data-order-status]').forEach((sel) => sel.addEventListener('change', () => {
      window.NofentraOrders.updateStatus(sel.dataset.orderStatus, sel.value);
      showToast(`Order ${sel.dataset.orderStatus} marked ${sel.value}.`);
      syncRailCounts();
    }));

    wrap.querySelectorAll('[data-order-del]').forEach((btn) => btn.addEventListener('click', () => {
      window.NofentraOrders.remove(btn.dataset.orderDel);
      renderOrders();
      syncRailCounts();
      showToast(`Removed order ${btn.dataset.orderDel}.`);
    }));
  }

  document.querySelectorAll('#orderStatusBar button').forEach((btn) => btn.addEventListener('click', () => {
    orderStatusFilter = btn.dataset.status;
    document.querySelectorAll('#orderStatusBar button').forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
    renderOrders();
  }));

  document.getElementById('addDemoOrderBtn')?.addEventListener('click', () => {
    const ref = `NOF-${Math.floor(100000 + Math.random() * 900000)}`;
    const sample = window.PRODUCTS?.[0];
    if (!sample) return;
    window.NofentraOrders.record({
      ref,
      name: 'Nadia Fernandez',
      phone: '+91 98112 55008',
      address: 'Bandra West, Mumbai (400050)',
      payment: 'UPI',
      items: [{ id: sample.id, title: sample.shortTitle || sample.title, variant: 'Signature', size: sample.sizes?.[0] || '8" Chef', engraving: 'Nadia Kitchen', qty: 1, price: sample.price }],
      totals: { total: sample.price }
    });
    renderOrders();
    syncRailCounts();
    showToast(`Recorded test order ${ref}.`);
  });

  // 5. Store Settings Form
  function loadSettingsForm() {
    const cfg = window.PDP_CONFIG || {};
    document.getElementById('cfgThreshold').value = cfg.freeShippingThreshold ?? 2500;
    document.getElementById('cfgDeliveryNote').value = cfg.deliveryNote || '';
    document.getElementById('cfgConsultText').value = cfg.consultationText || '';
    document.getElementById('cfgShippingPolicy').value = cfg.shippingPolicy || '';
    document.getElementById('cfgBrazilPct').value = cfg.coupons?.BRAZIL10?.percent ?? 10;
    document.getElementById('cfgChefPct').value = cfg.coupons?.CHEF15?.percent ?? 15;
    document.getElementById('cfgChefMin').value = cfg.coupons?.CHEF15?.minSubtotal ?? 5000;
  }

  document.getElementById('settingsForm')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const nextCfg = {
      freeShippingThreshold: Number(document.getElementById('cfgThreshold').value),
      deliveryNote: document.getElementById('cfgDeliveryNote').value.trim(),
      consultationText: document.getElementById('cfgConsultText').value.trim(),
      shippingPolicy: document.getElementById('cfgShippingPolicy').value.trim(),
      coupons: {
        BRAZIL10: { code: 'BRAZIL10', percent: Number(document.getElementById('cfgBrazilPct').value), minSubtotal: 0, label: 'Welcome Offer' },
        CHEF15: { code: 'CHEF15', percent: Number(document.getElementById('cfgChefPct').value), minSubtotal: Number(document.getElementById('cfgChefMin').value), label: 'Suite Offer' }
      }
    };
    window.NofentraStore.saveConfig(nextCfg);
    showToast('Store settings saved & active across storefront.');
  });

  document.getElementById('resetStoreBtn')?.addEventListener('click', () => {
    window.NofentraStore.resetCatalog();
    window.NofentraStore.resetConfig();
    loadSettingsForm();
    syncRailCounts();
    showToast('Reset products and store settings to factory defaults.');
  });

  // Export Store Catalog Snapshot
  document.getElementById('exportDataBtn')?.addEventListener('click', () => {
    const content = `window.PDP_CONFIG = ${JSON.stringify(window.PDP_CONFIG, null, 2)};\n\nwindow.PRODUCTS = ${JSON.stringify(window.PRODUCTS, null, 2)};\n`;
    const blob = new Blob([content], { type: 'application/javascript' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'nofentra-store-export.js';
    a.click();
    URL.revokeObjectURL(url);
    showToast('Exported store catalog & config snapshot.');
  });

  // Initial Load
  renderOverview();
})();
