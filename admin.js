(async () => {
  await window.NofentraCatalog.load();

  const esc = (str) => String(str || '').replace(/[&<>"']/g, (c) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[c]));

  const formatPrice = (n) => (typeof n === 'number' && Number.isFinite(n) && n > 0)
    ? `₹${Number(n).toLocaleString('en-IN')}`
    : 'Price on request';

  const cardThumb = (p) => window.NofentraFormat?.thumb(p) || p?.image || '';

  const CAT_LABELS = {
    'cookware': 'Cookware',
    'pressure-cookers': 'Pressure Cookers',
    'knives-tools': 'Knives & Kitchen Tools',
    'home-organisation': 'Home & Organisation',
    'hospitality-horeca': 'Hospitality & HORECA'
  };

  let activeView = 'overview';
  let catFilter = 'all';
  let subFilter = 'all';
  let orderStatusFilter = 'all';
  let deleteConfirmId = null;
  let visibleLimit = 40;
  let cloudEnabled = Boolean(window.NofentraCloud?.isEnabled());
  let adminSignedIn = false;
  let cachedOrders = window.NofentraOrders?.list() || [];

  const getOrdersList = () => (cloudEnabled ? cachedOrders : (window.NofentraOrders?.list() || []));

  async function refreshOrders() {
    if (cloudEnabled && adminSignedIn) {
      try {
        cachedOrders = await window.NofentraCloud.listOrders();
      } catch (err) {
        showToast(err.message || 'Could not load Firestore orders.');
        cachedOrders = [];
      }
    } else if (!cloudEnabled) {
      cachedOrders = window.NofentraOrders?.list() || [];
    } else {
      cachedOrders = [];
    }
    syncRailCounts();
    return cachedOrders;
  }

  const toastEl = document.getElementById('admToast');
  let toastTimer = 0;
  function showToast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => { toastEl.hidden = true; }, 3800);
  }

  const authGateEl = document.getElementById('admAuthGate');
  const workspaceEl = document.getElementById('admWorkspaceShell');
  const mobileDockEl = document.querySelector('.adm-mobile-dock');
  const cloudPillEl = document.getElementById('admCloudPill');
  const signOutBtn = document.getElementById('admSignOutBtn');
  const syncNoteEl = document.getElementById('syncStatusNote');
  const syncFirestoreBtn = document.getElementById('syncFirestoreBtn');

  function updateCloudChrome(user, isAdmin) {
    cloudEnabled = Boolean(window.NofentraCloud?.isEnabled());
    adminSignedIn = Boolean(user && isAdmin);

    if (!cloudEnabled) {
      if (authGateEl) authGateEl.hidden = true;
      if (workspaceEl) workspaceEl.hidden = false;
      if (mobileDockEl) mobileDockEl.style.display = '';
      if (cloudPillEl) {
        cloudPillEl.textContent = 'Local Preview';
        cloudPillEl.className = 'adm-cloud-pill is-preview';
      }
      if (signOutBtn) signOutBtn.hidden = true;
      if (syncNoteEl) syncNoteEl.textContent = 'Local browser preview active. Add Firebase env vars in Cloudflare Workers Settings so remote customer orders appear here live across devices.';
      if (syncFirestoreBtn) syncFirestoreBtn.hidden = true;
      return;
    }

    if (syncFirestoreBtn) syncFirestoreBtn.hidden = false;
    if (user && isAdmin) {
      if (authGateEl) authGateEl.hidden = true;
      if (workspaceEl) workspaceEl.hidden = false;
      if (mobileDockEl) mobileDockEl.style.display = '';
      if (signOutBtn) signOutBtn.hidden = false;
      if (cloudPillEl) {
        cloudPillEl.textContent = `Cloud Live • ${user.email || 'Admin'}`;
        cloudPillEl.className = 'adm-cloud-pill is-live';
      }
      if (syncNoteEl) syncNoteEl.textContent = 'Connected to Firebase Firestore. Every save updates nofentra.com live for all visitors.';
    } else {
      if (authGateEl) authGateEl.hidden = false;
      if (workspaceEl) workspaceEl.hidden = true;
      if (mobileDockEl) mobileDockEl.style.display = 'none';
      if (signOutBtn) signOutBtn.hidden = true;
      if (cloudPillEl) {
        cloudPillEl.textContent = 'Auth Locked';
        cloudPillEl.className = 'adm-cloud-pill';
      }
    }
  }

  function switchView(view) {
    activeView = view;
    document.querySelectorAll('.adm-view').forEach((sec) => {
      sec.hidden = sec.id !== `view-${view}`;
    });
    document.querySelectorAll('[data-view]').forEach((btn) => {
      btn.setAttribute('aria-current', btn.dataset.view === view ? 'page' : 'false');
    });
    if (view === 'overview') renderOverview();
    if (view === 'catalog') {
      renderCatFilterPills();
      renderCatalog();
    }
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
    const orders = getOrdersList();
    const catChip = document.getElementById('railCatalogCount');
    const ordChip = document.getElementById('railOrderCount');
    if (catChip) catChip.textContent = String(prods.length);
    if (ordChip) ordChip.textContent = String(orders.length);
  }

  // 1. Overview Renderer
  function renderOverview() {
    const prods = window.PRODUCTS || [];
    const orders = getOrdersList();
    const cfg = window.PDP_CONFIG || {};
    const grossRev = orders.reduce((s, o) => s + (Number(o.total) || 0), 0);
    const pendingCount = orders.filter((o) => o.status === 'Pending' || o.status === 'Pending Payment' || o.status === 'Pending UPI Verification' || o.status === 'Quote Requested' || o.status === 'Engraving').length;
    const withSerial = prods.filter((p) => (p.serialNumber || '').trim().length > 0).length;
    const pricedCount = prods.filter((p) => typeof p.price === 'number' && p.price > 0).length;

    document.getElementById('kpiGrid').innerHTML = `
      <div class="adm-kpi-card">
        <span>Active Products</span>
        <strong>${prods.length} Items</strong>
        <small>${pricedCount} priced • ${prods.length - pricedCount} Quote / POR</small>
      </div>
      <div class="adm-kpi-card">
        <span>Serial Numbers</span>
        <strong>${withSerial} / ${prods.length}</strong>
        <small>Manually editable per SKU</small>
      </div>
      <div class="adm-kpi-card">
        <span>Store Orders &amp; Quotes</span>
        <strong>${orders.length} Orders</strong>
        <small>${pendingCount} awaiting processing</small>
      </div>
      <div class="adm-kpi-card">
        <span>Free Shipping</span>
        <strong>${formatPrice(cfg.freeShippingThreshold || 2500)}</strong>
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
          <div class="adm-bar-meta"><strong>${esc(label)}</strong><span>${count} items (${pct}%)</span></div>
          <div class="adm-bar-track"><div class="adm-bar-fill" style="width:${pct}%"></div></div>
        </div>
      `;
    }).join('');

    const recentEl = document.getElementById('recentOrdersList');
    recentEl.innerHTML = orders.slice(0, 4).map((o) => `
      <div class="adm-recent-row">
        <div>
          <strong>${esc(o.ref)} — ${esc(o.name)}</strong>
          <small>${(o.items || []).map((i) => `${esc(i.title)} ×${i.qty}`).join(', ')} • ${o.total > 0 ? esc(formatPrice(o.total)) : 'Quote Requested'}</small>
        </div>
        <span class="adm-status-pill ${o.status === 'Delivered' ? 'is-done' : ''}">${esc(o.status)}</span>
      </div>
    `).join('') || '<p style="font-size:13px;color:var(--text-muted);">No orders recorded yet.</p>';

    syncRailCounts();
  }

  // 2. Category + Subcategory Filter Pills
  const catSearch = document.getElementById('catSearch');
  const catSubFilter = document.getElementById('catSubFilter');
  const catSort = document.getElementById('catSort');
  const catFilterBar = document.getElementById('catFilterBar');

  function renderCatFilterPills() {
    const prods = window.PRODUCTS || [];
    if (catFilterBar) {
      const allPill = `<button class="adm-pill" type="button" role="tab" aria-pressed="${catFilter === 'all'}" data-cat="all">All (${prods.length})</button>`;
      const catPills = Object.entries(CAT_LABELS).map(([k, lbl]) => {
        const cnt = prods.filter((p) => p.category === k).length;
        return `<button class="adm-pill" type="button" role="tab" aria-pressed="${catFilter === k}" data-cat="${esc(k)}">${esc(lbl)} (${cnt})</button>`;
      }).join('');
      catFilterBar.innerHTML = allPill + catPills;
      catFilterBar.querySelectorAll('[data-cat]').forEach((btn) => btn.addEventListener('click', () => {
        catFilter = btn.dataset.cat;
        subFilter = 'all';
        visibleLimit = 40;
        renderCatFilterPills();
        renderCatalog();
      }));
    }

    if (catSubFilter) {
      const pool = catFilter === 'all' ? prods : prods.filter((p) => p.category === catFilter);
      const subs = [...new Set(pool.map((p) => p.subcategory || p.series).filter(Boolean))].sort();
      catSubFilter.innerHTML = `<option value="all">All Subcategories (${pool.length})</option>` +
        subs.map((s) => `<option value="${esc(s)}" ${subFilter === s ? 'selected' : ''}>${esc(s)}</option>`).join('');
    }
  }

  // 3. Catalog Renderer with Inline Name, Serial Number & Price Editing
  function renderCatalog() {
    const prods = window.PRODUCTS || [];
    const q = (catSearch?.value || '').trim().toLowerCase();
    const sort = catSort?.value || 'featured';

    let list = prods.filter((p) => {
      if (catFilter !== 'all' && p.category !== catFilter) return false;
      const sc = p.subcategory || p.series || '';
      if (subFilter !== 'all' && sc !== subFilter) return false;
      if (q) {
        const hay = `${p.shortTitle} ${p.title} ${p.serialNumber || ''} ${p.subcategory || ''} ${p.series || ''} ${p.id}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    if (sort === 'price-asc') {
      list = [...list].sort((a, b) => (a.price ?? 99999999) - (b.price ?? 99999999));
    } else if (sort === 'price-desc') {
      list = [...list].sort((a, b) => (b.price ?? -1) - (a.price ?? -1));
    } else if (sort === 'title') {
      list = [...list].sort((a, b) => (a.shortTitle || a.title).localeCompare(b.shortTitle || b.title));
    } else if (sort === 'serial-missing') {
      list = [...list].sort((a, b) => Number(Boolean((a.serialNumber || '').trim())) - Number(Boolean((b.serialNumber || '').trim())));
    } else if (sort === 'serial-set') {
      list = [...list].sort((a, b) => Number(Boolean((b.serialNumber || '').trim())) - Number(Boolean((a.serialNumber || '').trim())));
    }

    document.getElementById('catTitleCount').textContent = `(${list.length})`;
    const wrap = document.getElementById('adminCatalogList');
    const moreWrap = document.getElementById('admCatMoreWrap');
    const moreInfo = document.getElementById('admCatMoreInfo');

    if (!list.length) {
      wrap.innerHTML = '<div class="adm-card" style="text-align:center;color:var(--text-muted);">No products match your filter.</div>';
      if (moreWrap) moreWrap.hidden = true;
      return;
    }

    const slice = list.slice(0, visibleLimit);
    wrap.innerHTML = slice.map((p) => {
      const catName = CAT_LABELS[p.category] || p.category;
      const subName = p.subcategory || p.series || '';
      const priceVal = (typeof p.price === 'number' && p.price > 0) ? String(p.price) : '';
      return `
        <div class="adm-prod-row" data-row-id="${esc(p.id)}">
          <img class="adm-prod-thumb" src="${esc(cardThumb(p))}" alt="${esc(p.shortTitle || p.title)}" loading="lazy">
          <div class="adm-prod-info">
            <input class="adm-inline-name" type="text" value="${esc(p.shortTitle || p.title)}" aria-label="Product Name" data-inline-name="${esc(p.id)}">
            <small>${esc(catName)}${subName ? ` • ${esc(subName)}` : ''} • ID: ${esc(p.id)}</small>
            ${p.badge ? `<span class="adm-tag-blue">${esc(p.badge)}</span>` : ''}
          </div>
          <div class="adm-inline-grid">
            <label class="adm-inline-field">
              <span>Serial Number</span>
              <input class="adm-inline-input" type="text" value="${esc(p.serialNumber || '')}" placeholder="Enter serial no." data-inline-serial="${esc(p.id)}">
            </label>
            <label class="adm-inline-field">
              <span>Price (₹ INR)</span>
              <input class="adm-inline-input" type="number" min="0" step="1" value="${esc(priceVal)}" placeholder="Price on request" data-inline-price="${esc(p.id)}">
            </label>
          </div>
          <div class="adm-prod-actions">
            <button class="adm-btn-outline adm-btn-sm adm-inline-save" type="button" data-qsave="${esc(p.id)}">Save</button>
            <a class="adm-btn-outline adm-btn-sm" href="product.html?id=${encodeURIComponent(p.id)}" target="_blank" rel="noopener">Preview</a>
            <button class="adm-btn-primary adm-btn-sm" type="button" data-edit="${esc(p.id)}">Edit</button>
            <button class="adm-btn-outline adm-btn-sm" type="button" data-del="${esc(p.id)}">${deleteConfirmId === p.id ? 'Confirm?' : 'Remove'}</button>
          </div>
        </div>
      `;
    }).join('');

    if (moreWrap) {
      if (list.length > visibleLimit) {
        moreWrap.hidden = false;
        moreInfo.textContent = `Showing ${slice.length} of ${list.length} products`;
      } else {
        moreWrap.hidden = true;
      }
    }

    // Highlight Save button when inline fields change, and save on click or Enter
    const saveInlineRow = async (pid) => {
      const row = wrap.querySelector(`[data-row-id="${CSS.escape(pid)}"]`);
      if (!row) return;
      const newName = row.querySelector('[data-inline-name]').value.trim();
      const newSerial = row.querySelector('[data-inline-serial]').value.trim();
      const rawPrice = row.querySelector('[data-inline-price]').value.trim();
      const parsedPrice = rawPrice === '' ? null : Number(rawPrice);
      const cleanPrice = (typeof parsedPrice === 'number' && Number.isFinite(parsedPrice) && parsedPrice > 0) ? parsedPrice : null;

      if (!newName) {
        showToast('Product name cannot be empty.');
        return;
      }

      const existing = (window.PRODUCTS || []).find((x) => x.id === pid);
      if (!existing) return;
      const updated = {
        ...existing,
        shortTitle: newName,
        title: newName,
        serialNumber: newSerial,
        price: cleanPrice,
        priceLabel: formatPrice(cleanPrice)
      };

      const btn = row.querySelector('[data-qsave]');
      if (btn) { btn.disabled = true; btn.textContent = 'Saving...'; }
      try {
        await window.NofentraStore.saveProduct(updated);
        if (btn) { btn.classList.remove('is-dirty'); btn.textContent = 'Save'; btn.disabled = false; }
        syncRailCounts();
        showToast(`Saved "${newName}"${newSerial ? ` (Serial: ${newSerial})` : ''}${cloudEnabled ? ' to Cloud Firestore.' : ' locally.'}`);
      } catch (err) {
        if (btn) { btn.textContent = 'Save'; btn.disabled = false; }
        showToast(err.message || 'Save failed. Check admin permissions.');
      }
    };

    wrap.querySelectorAll('.adm-inline-name, .adm-inline-input').forEach((inp) => {
      inp.addEventListener('input', () => {
        const row = inp.closest('.adm-prod-row');
        row?.querySelector('.adm-inline-save')?.classList.add('is-dirty');
      });
      inp.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
          e.preventDefault();
          const pid = inp.closest('.adm-prod-row')?.dataset.rowId;
          if (pid) saveInlineRow(pid);
        }
      });
    });

    wrap.querySelectorAll('[data-qsave]').forEach((b) => b.addEventListener('click', () => saveInlineRow(b.dataset.qsave)));
    wrap.querySelectorAll('[data-edit]').forEach((b) => b.addEventListener('click', () => openProductModal(b.dataset.edit)));
    wrap.querySelectorAll('[data-del]').forEach((b) => b.addEventListener('click', async () => {
      const id = b.dataset.del;
      if (deleteConfirmId !== id) {
        deleteConfirmId = id;
        renderCatalog();
        return;
      }
      deleteConfirmId = null;
      try {
        await window.NofentraStore.deleteProduct(id);
        syncRailCounts();
        renderCatFilterPills();
        renderCatalog();
        showToast(`Product removed${cloudEnabled ? ' from Cloud Firestore.' : ' from live storefront.'}`);
      } catch (err) {
        showToast(err.message || 'Could not remove product.');
      }
    }));
  }

  document.getElementById('admCatMoreBtn')?.addEventListener('click', () => {
    visibleLimit += 40;
    renderCatalog();
  });
  catSearch?.addEventListener('input', () => { visibleLimit = 40; renderCatalog(); });
  catSubFilter?.addEventListener('change', () => { subFilter = catSubFilter.value; visibleLimit = 40; renderCatalog(); });
  catSort?.addEventListener('change', renderCatalog);

  // 4. Add / Edit Product Modal
  const modal = document.getElementById('knifeModal');
  const form = document.getElementById('knifeForm');
  const kfImage = document.getElementById('kfImage');
  const kfPreviewImg = document.getElementById('kfPreviewImg');

  const dl = document.getElementById('knifeImageOptions');
  if (dl) {
    const uniqImgs = [...new Set((window.PRODUCTS || []).map((p) => p.image))].slice(0, 120);
    dl.innerHTML = uniqImgs.map((u) => `<option value="${esc(u)}">`).join('');
  }

  kfImage?.addEventListener('input', () => {
    const val = kfImage.value.trim();
    kfPreviewImg.src = cardThumb({ image: val }) || 'assets/images/knives-range.webp';
  });

  function openProductModal(id = null) {
    const p = id ? (window.PRODUCTS || []).find((x) => x.id === id) : null;
    document.getElementById('knifeModalTitle').textContent = p ? `Edit: ${p.shortTitle || p.title}` : 'Add New Product';
    document.getElementById('kfOriginalId').value = p ? p.id : '';
    kfImage.value = p?.image || 'assets/images/knives-range.webp';
    kfPreviewImg.src = cardThumb({ image: kfImage.value, thumb: p?.thumb });
    document.getElementById('kfShortTitle').value = p?.shortTitle || '';
    document.getElementById('kfTitle').value = p?.title || '';
    document.getElementById('kfSerialNumber').value = p?.serialNumber || '';
    document.getElementById('kfPrice').value = (typeof p?.price === 'number' && p.price > 0) ? String(p.price) : '';
    document.getElementById('kfBadge').value = p?.badge || '';
    document.getElementById('kfCategory').value = p?.category && CAT_LABELS[p.category] ? p.category : 'cookware';
    document.getElementById('kfSubcategory').value = p?.subcategory || 'Aeion';
    document.getElementById('kfSeries').value = p?.series || '';
    document.getElementById('kfSizes').value = Array.isArray(p?.sizes) ? p.sizes.join(', ') : '';
    document.getElementById('kfLength').value = p?.bladeLength || p?.spec || '';
    document.getElementById('kfSteel').value = p?.steelType || p?.material || '';
    document.getElementById('kfHandle').value = p?.handleMaterial || '';
    document.getElementById('kfDesc').value = p?.desc || '';
    document.getElementById('kfBestSeller').checked = Boolean(p?.featured || p?.bestSeller);

    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
  }

  function closeProductModal() {
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
  }

  document.getElementById('addKnifeTopBtn')?.addEventListener('click', () => openProductModal(null));
  document.getElementById('addKnifeCatalogBtn')?.addEventListener('click', () => openProductModal(null));
  document.getElementById('closeKnifeModalBtn')?.addEventListener('click', closeProductModal);
  document.getElementById('cancelKnifeBtn')?.addEventListener('click', closeProductModal);
  modal?.addEventListener('click', (e) => { if (e.target === modal) closeProductModal(); });

  form?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const origId = document.getElementById('kfOriginalId').value.trim();
    const shortTitle = document.getElementById('kfShortTitle').value.trim();
    const fullTitle = document.getElementById('kfTitle').value.trim();
    const serialNumber = document.getElementById('kfSerialNumber').value.trim();
    const rawPrice = document.getElementById('kfPrice').value.trim();
    const parsedPrice = rawPrice === '' ? null : Number(rawPrice);
    const cleanPrice = (typeof parsedPrice === 'number' && Number.isFinite(parsedPrice) && parsedPrice > 0) ? parsedPrice : null;

    const list = window.PRODUCTS || [];
    const sizesArr = document.getElementById('kfSizes').value.split(',').map((s) => s.trim()).filter(Boolean);
    const imgPath = kfImage.value.trim();
    const thumbPath = imgPath.startsWith('product-images/') ? imgPath.replace('product-images/', 'assets/thumbs/') : imgPath;
    const isFeatured = document.getElementById('kfBestSeller').checked;

    const fields = {
      shortTitle,
      title: fullTitle,
      serialNumber,
      category: document.getElementById('kfCategory').value,
      subcategory: document.getElementById('kfSubcategory').value.trim(),
      series: document.getElementById('kfSeries').value.trim() || document.getElementById('kfSubcategory').value.trim(),
      price: cleanPrice,
      priceLabel: formatPrice(cleanPrice),
      badge: document.getElementById('kfBadge').value.trim() || document.getElementById('kfSubcategory').value.trim(),
      spec: document.getElementById('kfLength').value.trim(),
      bladeLength: document.getElementById('kfLength').value.trim(),
      steelType: document.getElementById('kfSteel').value.trim(),
      handleMaterial: document.getElementById('kfHandle').value.trim(),
      sizes: sizesArr.length ? sizesArr : undefined,
      desc: document.getElementById('kfDesc').value.trim(),
      featured: isFeatured,
      bestSeller: isFeatured,
      image: imgPath,
      thumb: thumbPath
    };

    let productToSave;
    if (origId) {
      const existing = list.find((x) => x.id === origId) || { id: origId };
      productToSave = {
        ...existing,
        ...fields,
        gallery: [imgPath, ...(existing.gallery || []).filter((g) => g !== imgPath)]
      };
      if (!fields.sizes) delete productToSave.sizes;
    } else {
      const slug = `prod-${shortTitle.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'custom'}-${Date.now().toString(36).slice(-4)}`;
      productToSave = {
        id: slug,
        ...fields,
        gallery: [imgPath]
      };
      if (!fields.sizes) delete productToSave.sizes;
    }

    try {
      await window.NofentraStore.saveProduct(productToSave);
      closeProductModal();
      syncRailCounts();
      renderCatFilterPills();
      if (activeView === 'catalog') renderCatalog();
      else renderOverview();
      showToast(`${origId ? 'Updated' : 'Added'} "${shortTitle}"${cloudEnabled ? ' in Cloud Firestore.' : ' locally.'}`);
    } catch (err) {
      showToast(err.message || 'Could not save product.');
    }
  });

  // 5. Orders & Quotes Renderer
  function renderOrders() {
    const orders = getOrdersList();
    const list = orderStatusFilter === 'all' ? orders : orders.filter((o) => o.status === orderStatusFilter);
    const wrap = document.getElementById('adminOrdersList');

    if (!list.length) {
      wrap.innerHTML = '<div class="adm-card" style="text-align:center;color:var(--text-muted);">No orders in this queue.</div>';
      return;
    }

    wrap.innerHTML = list.map((o) => {
      const dateStr = o.createdAt ? new Date(o.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' }) : '';
      const waMsg = encodeURIComponent(`Hello ${o.name}, your Nofentra order/quote ${o.ref} status is: ${o.status}.`);
      const payBadgeClass = o.paymentStatus === 'paid' || o.status === 'Paid'
        ? 'is-paid'
        : (o.paymentStatus === 'pending' || o.paymentStatus === 'upi_qr_pending' || o.status === 'Pending Payment' || o.status === 'Pending UPI Verification' ? 'is-pending' : '');
      const payRef = o.razorpayPaymentId || o.upiRef || '';
      const payBadgeLabel = o.paymentStatus === 'paid'
        ? `Paid Online${payRef ? ` (${payRef})` : ''}`
        : (o.paymentStatus === 'upi_qr_pending' || o.status === 'Pending UPI Verification'
          ? `UPI QR Pending${payRef ? ` (Ref: ${payRef})` : ''}`
          : (o.paymentStatus === 'pending' ? 'Awaiting Payment' : (o.payment || 'Order')));
      return `
        <article class="adm-order-card">
          <div class="adm-order-top">
            <div>
              <div class="adm-order-ref">${esc(o.ref)} <span class="adm-tag-blue">${esc(o.payment || 'Order')}</span> <span class="adm-pay-badge ${payBadgeClass}">${esc(payBadgeLabel)}</span></div>
              <p class="adm-order-meta">${esc(o.name)} • ${esc(o.phone)}${o.email ? ` • ${esc(o.email)}` : ''}${dateStr ? ` • ${esc(dateStr)}` : ''}</p>
              <p class="adm-order-meta">${esc(o.address)}</p>
            </div>
            <strong style="font-family:var(--font);font-weight:700;font-size:20px;color:var(--text);">${o.total > 0 ? esc(formatPrice(o.total)) : 'Quote Requested'}</strong>
          </div>

          <div class="adm-order-items">
            ${(o.items || []).map((i) => `
              <div class="adm-order-item">
                <div>
                  <strong>${esc(i.title)}</strong> × ${i.qty}
                  <span style="color:var(--text-muted);">(${[i.variant, i.size].filter(Boolean).map(esc).join(', ') || 'Standard'})</span>
                  ${i.engraving ? `<span class="adm-engrave-chip">✦ Engrave: "${esc(i.engraving)}"</span>` : ''}
                </div>
                <span>${i.price ? esc(formatPrice((i.price || 0) * (i.qty || 1))) : 'Price on request'}</span>
              </div>`).join('')}
          </div>

          <div class="adm-order-foot">
            <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
              <label style="font-size:12px;font-weight:500;color:var(--text);">Status:
                <select class="adm-status-select" data-order-status="${esc(o.ref)}">
                  ${['Pending UPI Verification', 'Pending Payment', 'Paid', 'Pending', 'Quote Requested', 'Engraving', 'Shipped', 'Delivered'].map((st) => `<option value="${st}" ${o.status === st ? 'selected' : ''}>${st}</option>`).join('')}
                </select>
              </label>
            </div>
            <div style="display:flex;gap:8px;flex-wrap:wrap;">
              <a class="adm-btn-outline adm-btn-sm" href="https://wa.me/917902777500?text=${waMsg}" target="_blank" rel="noopener">WhatsApp Customer</a>
              <button class="adm-btn-outline adm-btn-sm" type="button" data-order-del="${esc(o.ref)}">Delete</button>
            </div>
          </div>
        </article>
      `;
    }).join('');

    wrap.querySelectorAll('[data-order-status]').forEach((sel) => sel.addEventListener('change', async () => {
      const ref = sel.dataset.orderStatus;
      const val = sel.value;
      try {
        if (cloudEnabled) {
          await window.NofentraCloud.updateOrderStatus(ref, val);
          cachedOrders = cachedOrders.map((o) => (o.ref === ref ? { ...o, status: val } : o));
        } else {
          window.NofentraOrders.updateStatus(ref, val);
        }
        showToast(`Order ${ref} marked ${val}.`);
        syncRailCounts();
      } catch (err) {
        showToast(err.message || 'Could not update order status.');
      }
    }));

    wrap.querySelectorAll('[data-order-del]').forEach((btn) => btn.addEventListener('click', async () => {
      const ref = btn.dataset.orderDel;
      try {
        if (cloudEnabled) {
          await window.NofentraCloud.deleteOrder(ref);
          cachedOrders = cachedOrders.filter((o) => o.ref !== ref);
        } else {
          window.NofentraOrders.remove(ref);
        }
        renderOrders();
        syncRailCounts();
        showToast(`Removed order ${ref}.`);
      } catch (err) {
        showToast(err.message || 'Could not remove order.');
      }
    }));
  }

  document.querySelectorAll('#orderStatusBar button').forEach((btn) => btn.addEventListener('click', () => {
    orderStatusFilter = btn.dataset.status;
    document.querySelectorAll('#orderStatusBar button').forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
    renderOrders();
  }));

  document.getElementById('addDemoOrderBtn')?.addEventListener('click', () => {
    const ref = `NOF-${Math.floor(100000 + Math.random() * 900000)}`;
    const sample = (window.PRODUCTS || []).find((p) => typeof p.price === 'number' && p.price > 0) || window.PRODUCTS?.[0];
    if (!sample) return;
    window.NofentraOrders.record({
      ref,
      name: 'Nadia Fernandez',
      phone: '+91 98112 55008',
      address: 'Bandra West, Mumbai (400050)',
      payment: 'UPI',
      items: [{ id: sample.id, title: sample.shortTitle || sample.title, variant: 'Signature', size: sample.sizes?.[0] || 'Standard', engraving: '', qty: 1, price: sample.price ?? null }],
      totals: { total: sample.price || 0, hasQuoteItems: !(sample.price > 0) }
    });
    renderOrders();
    syncRailCounts();
    showToast(`Recorded test order ${ref}.`);
  });

  // 6. Store Settings & Export (Updated products.json + Config JS)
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

  document.getElementById('settingsForm')?.addEventListener('submit', async (e) => {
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
    try {
      await window.NofentraStore.saveConfig(nextCfg);
      showToast(`Store settings saved${cloudEnabled ? ' to Cloud Firestore.' : ' locally.'}`);
    } catch (err) {
      showToast(err.message || 'Could not save store settings.');
    }
  });

  syncFirestoreBtn?.addEventListener('click', async () => {
    if (!cloudEnabled) {
      showToast('Configure Firebase environment variables first to sync catalog.');
      return;
    }
    const list = window.PRODUCTS || [];
    syncFirestoreBtn.disabled = true;
    try {
      const totalSynced = await window.NofentraCloud.seedProductsBatch(list, (done, total) => {
        syncFirestoreBtn.textContent = `Syncing ${done} / ${total}...`;
      });
      await window.NofentraStore.saveConfig(window.PDP_CONFIG);
      showToast(`Synced all ${totalSynced} products & config to Cloud Firestore.`);
    } catch (err) {
      showToast(err.message || 'Firestore sync failed.');
    } finally {
      syncFirestoreBtn.disabled = false;
      syncFirestoreBtn.textContent = 'Sync Catalog to Firestore';
    }
  });

  document.getElementById('admLoginForm')?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const errBox = document.getElementById('admLoginErr');
    const loginBtn = document.getElementById('admLoginBtn');
    const email = document.getElementById('admEmail').value.trim();
    const pw = document.getElementById('admPassword').value;
    if (errBox) errBox.hidden = true;
    if (loginBtn) { loginBtn.disabled = true; loginBtn.textContent = 'Verifying Admin...'; }
    try {
      await window.NofentraCloud.signInAdmin(email, pw);
    } catch (err) {
      if (errBox) {
        errBox.textContent = err.message || 'Sign in failed.';
        errBox.hidden = false;
      }
    } finally {
      if (loginBtn) { loginBtn.disabled = false; loginBtn.textContent = 'Sign In to Console'; }
    }
  });

  signOutBtn?.addEventListener('click', async () => {
    await window.NofentraCloud?.signOut();
    showToast('Signed out of Nofentra Admin.');
  });

  document.getElementById('resetStoreBtn')?.addEventListener('click', () => {
    window.NofentraStore.resetCatalog();
    window.NofentraStore.resetConfig();
    loadSettingsForm();
    syncRailCounts();
    renderCatFilterPills();
    showToast('Reset products and settings to default products.json values.');
  });

  function downloadUpdatedProductsJson() {
    const payload = {
      brand: 'Nofentra',
      generatedAt: new Date().toISOString().slice(0, 10),
      totalDriveImagesScanned: window.CATALOG_META?.totalDriveImagesScanned || 0,
      categories: window.CATALOG_META?.categories || [],
      heroSlides: window.CATALOG_META?.heroSlides || [],
      products: window.PRODUCTS || []
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'products.json';
    a.click();
    URL.revokeObjectURL(url);
    showToast('Downloaded updated products.json with all edited names, serial numbers, and prices.');
  }

  document.getElementById('exportJsonBtn')?.addEventListener('click', downloadUpdatedProductsJson);
  document.getElementById('exportJsonTopBtn')?.addEventListener('click', downloadUpdatedProductsJson);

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

  if (cloudEnabled && window.NofentraCloud?.onAuthChange) {
    window.NofentraCloud.onAuthChange(async (user, isAdmin) => {
      updateCloudChrome(user, isAdmin);
      if (user && isAdmin) {
        await window.NofentraCatalog.load({ force: true });
        await refreshOrders();
        switchView(activeView);
      }
    });
  } else {
    updateCloudChrome(null, false);
    renderOverview();
  }
})();
