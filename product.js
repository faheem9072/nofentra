(async () => {
  const { products, meta } = await window.NofentraCatalog.load();
  window.NofentraUI.injectSharedChrome();
  const esc = window.NofentraUI.escHtml;
  const cfg = window.PDP_CONFIG || {};

  const params = new URLSearchParams(window.location.search);
  const id = params.get('id');
  const product = products.find((p) => p.id === id) || products[0];
  if (!product) return;

  const isPriced = window.NofentraFormat.isPriced(product.price);
  const displayName = product.shortTitle || product.title;
  const catMeta = (meta.categories || []).find((c) => c.id === product.category);
  const baseOrigin = 'https://nofentra.com';
  const canonUrl = `${baseOrigin}/product.html?id=${encodeURIComponent(product.id)}`;
  const absImg = `${baseOrigin}/${product.image}`;
  const pageTitle = `${displayName} — ${product.subcategory || 'Kitchen Essentials'} | Nofentra`;
  const metaDescText = `${product.title}. ${product.desc || ''}`.slice(0, 160);

  document.title = pageTitle;
  document.getElementById('metaDesc')?.setAttribute('content', metaDescText);
  document.getElementById('canonicalLink')?.setAttribute('href', canonUrl);
  document.getElementById('ogUrl')?.setAttribute('content', canonUrl);
  document.getElementById('ogTitle')?.setAttribute('content', pageTitle);
  document.getElementById('ogDesc')?.setAttribute('content', metaDescText);
  document.getElementById('ogImage')?.setAttribute('content', absImg);
  document.getElementById('twTitle')?.setAttribute('content', pageTitle);
  document.getElementById('twDesc')?.setAttribute('content', metaDescText);
  document.getElementById('twImage')?.setAttribute('content', absImg);

  // Structured Product + Breadcrumb JSON-LD
  const schemaEl = document.getElementById('productJsonLd');
  if (schemaEl) {
    const galleryAbs = (Array.isArray(product.gallery) && product.gallery.length ? product.gallery : [product.image])
      .slice(0, 8)
      .map((u) => (u.startsWith('http') ? u : `${baseOrigin}/${u}`));
    const ldProduct = {
      '@type': 'Product',
      '@id': `${canonUrl}#product`,
      name: product.title || displayName,
      sku: product.serialNumber || product.id,
      category: product.subcategory || (catMeta ? catMeta.name : 'Kitchenware'),
      image: galleryAbs,
      description: product.desc || product.title,
      url: canonUrl,
      brand: { '@type': 'Brand', name: 'Nofentra' }
    };
    if (isPriced) {
      ldProduct.offers = {
        '@type': 'Offer',
        url: canonUrl,
        priceCurrency: 'INR',
        price: product.price,
        availability: 'https://schema.org/InStock',
        seller: { '@type': 'Organization', name: 'Nofentra' }
      };
    }
    schemaEl.textContent = JSON.stringify({
      '@context': 'https://schema.org',
      '@graph': [
        ldProduct,
        {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: `${baseOrigin}/` },
            { '@type': 'ListItem', position: 2, name: catMeta ? catMeta.name : 'Catalog', item: `${baseOrigin}/category.html?cat=${encodeURIComponent(product.category || '')}` },
            { '@type': 'ListItem', position: 3, name: displayName, item: canonUrl }
          ]
        }
      ]
    });
  }

  // Breadcrumbs
  const crumbsEl = document.getElementById('pdpBreadcrumbs');
  if (crumbsEl) {
    crumbsEl.innerHTML = [
      `<a href="index.html">Home</a>`,
      catMeta ? `<a href="category.html?cat=${encodeURIComponent(catMeta.id)}">${esc(catMeta.name)}</a>` : '',
      product.subcategory ? `<a href="category.html?cat=${encodeURIComponent(product.category)}&sub=${encodeURIComponent(product.subcategory)}">${esc(product.subcategory)}</a>` : '',
      `<span>${esc(displayName)}</span>`
    ].filter(Boolean).join('<span class="crumb-sep">/</span>');
  }

  // Info Headers
  document.getElementById('pdpSeriesEyebrow').textContent = product.series || product.subcategory || 'Nofentra Collection';
  document.getElementById('pdpTitle').textContent = product.title || displayName;
  const serialEl = document.getElementById('pdpSerial');
  if (serialEl) {
    if ((product.serialNumber || '').trim()) {
      serialEl.textContent = `SKU / Product Code: ${product.serialNumber.trim()}`;
      serialEl.hidden = false;
    } else {
      serialEl.hidden = true;
    }
  }
  const priceEl = document.getElementById('pdpPrice');
  priceEl.textContent = window.NofentraFormat.mrp(product.price, product);
  if (!isPriced) priceEl.classList.add('is-quote');

  window.addEventListener('nofentra:catalog-updated', () => {
    const fresh = (window.PRODUCTS || []).find((p) => p.id === product.id);
    if (!fresh) return;
    Object.assign(product, fresh);
    document.getElementById('pdpTitle').textContent = product.title || product.shortTitle;
    if (typeof syncResolvedOption === 'function') syncResolvedOption();
  });

  // Delivery note & Consultation link
  const deliveryEl = document.getElementById('deliveryNote');
  const consultEl = document.getElementById('consultLink');
  if (deliveryEl) {
    if (isPriced) {
      deliveryEl.textContent = cfg.deliveryNote || '';
    } else if (product.availability === 'on_demand') {
      deliveryEl.textContent = 'Available on demand for hospitality & bulk orders. Add to quote bag or chat on WhatsApp for pricing and lead time.';
    } else {
      deliveryEl.textContent = 'Available for individual orders & hospitality inquiries. Add to bag to request a quote or chat on WhatsApp.';
    }
  }
  if (consultEl) {
    consultEl.textContent = cfg.consultationText || 'Chat on WhatsApp';
    consultEl.href = `https://wa.me/917902777500?text=${encodeURIComponent(`Hello Nofentra Team, I would like details & pricing on: ${product.title} (${product.id}).`)}`;
  }

  // Gallery + Thumbnails + Swipe + Zoom
  let slideIndex = 0;
  let activeGallery = [];
  const galleryStage = document.getElementById('galleryStage');
  const galleryTrack = document.getElementById('galleryTrack');
  const galleryDots = document.getElementById('galleryDots');
  const galleryThumbs = document.getElementById('galleryThumbs');

  function goToSlide(index) {
    if (!activeGallery.length) return;
    slideIndex = ((index % activeGallery.length) + activeGallery.length) % activeGallery.length;
    galleryTrack.style.transform = `translate3d(-${slideIndex * 100}%, 0, 0)`;
    galleryDots.querySelectorAll('.gallery-dot').forEach((d, i) => d.setAttribute('aria-current', String(i === slideIndex)));
    galleryThumbs?.querySelectorAll('.gallery-thumb-btn').forEach((t, i) => t.setAttribute('aria-current', String(i === slideIndex)));
  }

  function buildGallery(primary) {
    const base = Array.isArray(product.gallery) && product.gallery.length ? product.gallery : [product.image];
    const dedup = [];
    if (primary) dedup.push(primary);
    base.forEach((s) => { if (s && !dedup.includes(s)) dedup.push(s); });
    activeGallery = dedup.filter(Boolean);

    galleryTrack.innerHTML = activeGallery.map((src, i) => `
      <div class="gallery-slide">
        <img src="${esc(src)}" alt="${esc(displayName)} photo ${i + 1}" ${i > 1 ? 'loading="lazy"' : ''} decoding="async">
      </div>
    `).join('');

    galleryDots.innerHTML = activeGallery.length > 1
      ? activeGallery.map((_, i) => `<button class="gallery-dot" type="button" aria-label="View photo ${i + 1}" aria-current="${i === 0}" data-slide="${i}"></button>`).join('')
      : '';

    if (galleryThumbs) {
      galleryThumbs.innerHTML = activeGallery.length > 1
        ? activeGallery.map((src, i) => {
            const thumbUrl = (i === 0 && product.thumb) ? product.thumb : src;
            return `<button class="gallery-thumb-btn" type="button" aria-current="${i === 0}" data-thumb-idx="${i}"><img src="${esc(thumbUrl)}" alt="" loading="lazy"></button>`;
          }).join('')
        : '';
    }

    galleryDots.querySelectorAll('.gallery-dot').forEach((d) => d.addEventListener('click', () => goToSlide(Number(d.dataset.slide))));
    galleryThumbs?.querySelectorAll('.gallery-thumb-btn').forEach((t) => t.addEventListener('click', () => goToSlide(Number(t.dataset.thumbIdx))));
    galleryTrack.querySelectorAll('.gallery-slide img').forEach((imgEl) => {
      imgEl.addEventListener('click', () => {
        if (Math.abs(lastSwipeDx) < 10) openZoom(imgEl.src, imgEl.alt);
      });
    });
    goToSlide(0);
  }

  let touchStartX = 0;
  let lastSwipeDx = 0;
  galleryStage.addEventListener('touchstart', (e) => { touchStartX = e.touches[0].clientX; lastSwipeDx = 0; }, { passive: true });
  galleryStage.addEventListener('touchend', (e) => {
    const dx = e.changedTouches[0].clientX - touchStartX;
    lastSwipeDx = dx;
    if (Math.abs(dx) > 40 && activeGallery.length > 1) goToSlide(dx < 0 ? slideIndex + 1 : slideIndex - 1);
  });

  document.getElementById('pdpOpenZoomBtn')?.addEventListener('click', () => {
    const src = activeGallery[slideIndex] || product.image;
    openZoom(src, displayName);
  });

  // Color / Finish Variants
  let selectedVariant = Array.isArray(product.variants) && product.variants.length ? product.variants[0] : null;
  const variantBlock = document.getElementById('variantBlock');
  const variantLabel = document.getElementById('variantLabel');
  const swatchRow = document.getElementById('swatchRow');

  // Sizes (hide cleanly when none verified)
  const hasMultipleSizes = Array.isArray(product.sizes) && product.sizes.length > 1;
  let selectedSize = Array.isArray(product.sizes) && product.sizes.length ? product.sizes[0] : null;
  const requestedSku = (params.get('sku') || '').replace(/\//g, '').trim().toLowerCase();
  if (requestedSku) {
    if (Array.isArray(product.variants)) {
      const mVar = product.variants.find((v) => String(v.sku || '').replace(/\//g, '').trim().toLowerCase() === requestedSku);
      if (mVar) selectedVariant = mVar;
    }
    if (Array.isArray(product.sizeOptions)) {
      const mOpt = product.sizeOptions.find((o) => String(o.sku || '').replace(/\//g, '').trim().toLowerCase() === requestedSku);
      if (mOpt && mOpt.label) selectedSize = mOpt.label;
    }
  }
  const sizeBlock = document.getElementById('sizeBlock');
  const selectedSizeText = document.getElementById('selectedSizeText');
  const sizeRow = document.getElementById('sizeRow');
  const sizeError = document.getElementById('sizeError');

  function syncResolvedOption() {
    const resolved = window.NofentraFormat.resolveOption(product, selectedSize || '', selectedVariant?.label || '');
    const activeSku = resolved.serialNumber || (product.serialNumber || '').trim();
    const activePrice = resolved.price;
    const activePriced = window.NofentraFormat.isPriced(activePrice);

    const titleEl = document.getElementById('pdpTitle');
    if (titleEl && resolved.officialName && product.officialName && resolved.officialName !== product.officialName) {
      const seriesPrefix = product.series && !resolved.officialName.toLowerCase().includes(product.series.toLowerCase().split(' ')[0]) ? `${product.series} ` : '';
      titleEl.textContent = `${seriesPrefix}${resolved.officialName}`;
    } else if (titleEl) {
      titleEl.textContent = product.title || displayName;
    }

    if (serialEl) {
      if (activeSku) {
        serialEl.textContent = `SKU / Product Code: ${activeSku}`;
        serialEl.hidden = false;
      } else {
        serialEl.hidden = true;
      }
    }
    if (priceEl) {
      priceEl.textContent = window.NofentraFormat.mrp(activePrice, product);
      priceEl.classList.toggle('is-quote', !activePriced);
    }
    const addBtnEl = document.getElementById('addToCartBtn');
    if (addBtnEl) {
      addBtnEl.textContent = activePriced ? 'Add to Cart' : 'Add to Quote Bag';
    }
    const specListEl = document.getElementById('accDetailsSpecs');
    if (specListEl) {
      const capShow = resolved.capacity || product.capacity;
      const officialShow = resolved.officialName || product.officialName;
      const lines = [
        officialShow && officialShow !== titleEl?.textContent ? `Official Catalogue Name: ${officialShow}` : '',
        activeSku ? `Product Code / SKU: ${activeSku}` : '',
        product.series ? `Series: ${product.series}` : '',
        capShow ? `Capacity: ${capShow}` : '',
        (selectedVariant?.label || product.variant) ? `Variant: ${selectedVariant?.label || product.variant}` : '',
        product.ean ? `EAN Barcode: ${product.ean}` : '',
        product.packUnits ? `Master Pack Units: ${product.packUnits}` : '',
        product.steelType ? `Material / Steel: ${product.steelType}` : '',
        product.bladeLength ? `Scale / Length: ${product.bladeLength}` : '',
        product.handleMaterial ? `Handle: ${product.handleMaterial}` : '',
        product.weight ? `Weight: ${product.weight}` : '',
        product.bestUse ? `Recommended Use: ${product.bestUse}` : '',
        product.sourceCatalogue ? `Source Catalogue: ${product.sourceCatalogue}` : '',
        ...(Array.isArray(product.boxContents) ? product.boxContents.map((b) => `Included: ${b}`) : [])
      ].filter(Boolean);
      specListEl.innerHTML = lines.map((line) => `<li>${esc(line)}</li>`).join('');
    }
    return resolved;
  }

  if (Array.isArray(product.variants) && product.variants.length) {
    const lbl = product.variantLabel || 'Finish';
    const syncLbl = () => { variantLabel.innerHTML = `${esc(lbl)}: <strong>${esc(selectedVariant.label)}</strong>`; };
    syncLbl();
    swatchRow.innerHTML = product.variants.map((v, i) => `
      <button class="swatch-btn" type="button" aria-label="${esc(lbl)}: ${esc(v.label)}" aria-pressed="${v === selectedVariant}" data-v="${i}">
        <span class="swatch-dot" style="background:${esc(v.color)};"></span>
      </button>
    `).join('');
    swatchRow.querySelectorAll('.swatch-btn').forEach((btn) => btn.addEventListener('click', () => {
      selectedVariant = product.variants[Number(btn.dataset.v)];
      swatchRow.querySelectorAll('.swatch-btn').forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
      syncLbl();
      const res = syncResolvedOption();
      if (selectedVariant.image || res.image) buildGallery(selectedVariant.image || res.image);
    }));
  } else if (product.variant) {
    variantBlock.hidden = false;
    variantLabel.innerHTML = `Variant: <strong>${esc(product.variant)}</strong>`;
    swatchRow.innerHTML = '';
  } else {
    variantBlock.hidden = true;
  }

  if (Array.isArray(product.sizes) && product.sizes.length) {
    selectedSizeText.textContent = selectedSize || 'Select';
    sizeRow.innerHTML = product.sizes.map((s, idx) =>
      `<button class="size-pill" type="button" aria-pressed="${s === selectedSize}" data-sz-idx="${idx}">${esc(s)}</button>`
    ).join('');
    sizeRow.querySelectorAll('.size-pill').forEach((btn) => btn.addEventListener('click', () => {
      selectedSize = product.sizes[Number(btn.dataset.szIdx)];
      selectedSizeText.textContent = selectedSize;
      sizeError.hidden = true;
      sizeRow.querySelectorAll('.size-pill').forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
      const res = syncResolvedOption();
      if (res.image) buildGallery(res.image);
    }));
  } else {
    sizeBlock.hidden = true;
  }

  syncResolvedOption();

  // Add to Cart / Quote Bag + Wishlist
  const addBtn = document.getElementById('addToCartBtn');
  addBtn.addEventListener('click', () => {
    if (hasMultipleSizes && !selectedSize) {
      sizeError.textContent = cfg.selectSizePrompt || 'Please select a size';
      sizeError.hidden = false;
      return;
    }
    window.NofentraCart.add({
      product,
      variant: selectedVariant ? selectedVariant.label : '',
      size: selectedSize || ''
    });
    window.NofentraUI.syncBag();
    window.NofentraUI.openOverlay(document.getElementById('bagDrawer'));
  });

  const wishBtn = document.getElementById('pdpWishBtn');
  const syncWishBtn = () => {
    if (!wishBtn) return;
    const saved = window.NofentraAccount.getWishlist().includes(product.id);
    wishBtn.textContent = saved ? '♥ Saved' : '♡ Save';
    wishBtn.setAttribute('aria-pressed', String(saved));
  };
  syncWishBtn();
  wishBtn?.addEventListener('click', () => {
    window.NofentraAccount.toggleWishlist(product.id);
    syncWishBtn();
  });

  // Accordions (hide missing fields cleanly)
  const specLines = [
    product.officialName && product.officialName !== product.title ? `Official Catalogue Name: ${product.officialName}` : '',
    product.serialNumber ? `Product Code / SKU: ${product.serialNumber}` : '',
    product.series ? `Series: ${product.series}` : '',
    product.capacity ? `Capacity: ${product.capacity}` : '',
    product.variant ? `Variant: ${product.variant}` : '',
    product.ean ? `EAN Barcode: ${product.ean}` : '',
    product.packUnits ? `Master Pack Units: ${product.packUnits}` : '',
    product.steelType ? `Material / Steel: ${product.steelType}` : '',
    product.bladeLength ? `Scale / Length: ${product.bladeLength}` : '',
    product.handleMaterial ? `Handle: ${product.handleMaterial}` : '',
    product.weight ? `Weight: ${product.weight}` : '',
    product.bestUse ? `Recommended Use: ${product.bestUse}` : '',
    product.sourceCatalogue ? `Source Catalogue: ${product.sourceCatalogue}` : '',
    ...(Array.isArray(product.boxContents) ? product.boxContents.map((b) => `Included: ${b}`) : [])
  ].filter(Boolean);

  if (product.desc || specLines.length) {
    document.getElementById('accDetailsDesc').textContent = product.desc || product.title;
    document.getElementById('accDetailsSpecs').innerHTML = specLines.map((line) => `<li>${esc(line)}</li>`).join('');
  } else {
    document.getElementById('accDetailsItem').hidden = true;
  }

  if (product.warranty) document.getElementById('accWarrantyText').textContent = product.warranty;
  else document.getElementById('accWarrantyItem').hidden = true;

  if (cfg.shippingPolicy) document.getElementById('accShippingText').textContent = cfg.shippingPolicy;
  else document.getElementById('accShippingItem').hidden = true;

  if (product.care) document.getElementById('accCareText').textContent = product.care;
  else document.getElementById('accCareItem').hidden = true;

  document.querySelectorAll('.acc-trigger').forEach((tr) => tr.addEventListener('click', () => {
    const exp = tr.getAttribute('aria-expanded') === 'true';
    tr.setAttribute('aria-expanded', String(!exp));
    tr.nextElementSibling.hidden = exp;
  }));

  // Size Guide Modal
  document.getElementById('guideTitle').textContent = cfg.sizeGuideTitle || 'Size Guide';
  document.getElementById('guideRows').innerHTML = (cfg.sizeGuideRows || [])
    .map((r) => `<div class="guide-row"><strong>${esc(r.size)}</strong><span>${esc(r.ideal)}</span></div>`).join('');
  const guideModal = document.getElementById('guideModal');
  document.getElementById('openGuideBtn')?.addEventListener('click', () => window.NofentraUI.openOverlay(guideModal));
  document.getElementById('closeGuideBtn')?.addEventListener('click', () => window.NofentraUI.closeOverlay(guideModal));
  guideModal?.addEventListener('click', (e) => { if (e.target === guideModal) window.NofentraUI.closeOverlay(guideModal); });

  // 2× High-Resolution Zoom Lightbox
  const zoomModal = document.getElementById('pdpZoomModal');
  const zoomStage = document.getElementById('zoomStage');
  const zoomImg = document.getElementById('zoomImg');
  const zoomCaption = document.getElementById('zoomCaption');
  const zoomScaleBtn = document.getElementById('zoomScaleBtn');

  function toggleZoomScale(forceState) {
    if (!zoomStage || !zoomScaleBtn) return;
    const zoomed = typeof forceState === 'boolean' ? forceState : !zoomStage.classList.contains('is-zoomed');
    zoomStage.classList.toggle('is-zoomed', zoomed);
    zoomScaleBtn.setAttribute('aria-pressed', String(zoomed));
    zoomScaleBtn.textContent = zoomed ? 'Fit View' : 'Zoom 2×';
  }

  function openZoom(src, alt) {
    if (!zoomModal || !zoomImg) return;
    zoomImg.src = src;
    zoomImg.alt = alt || displayName;
    if (zoomCaption) zoomCaption.textContent = product.title || displayName;
    toggleZoomScale(false);
    window.NofentraUI.openOverlay(zoomModal);
  }

  zoomScaleBtn?.addEventListener('click', () => toggleZoomScale());
  zoomImg?.addEventListener('click', () => toggleZoomScale());
  document.getElementById('closeZoomBtn')?.addEventListener('click', () => window.NofentraUI.closeOverlay(zoomModal));
  zoomModal?.addEventListener('click', (e) => { if (e.target === zoomModal) window.NofentraUI.closeOverlay(zoomModal); });

  // Related Products Grid
  const relatedGrid = document.getElementById('pdpRelatedGrid');
  const moreCatLink = document.getElementById('pdpMoreCatLink');
  if (moreCatLink) moreCatLink.href = `category.html?cat=${encodeURIComponent(product.category)}&sub=${encodeURIComponent(product.subcategory || 'all')}`;
  if (relatedGrid) {
    let rel = products.filter((p) => p.id !== product.id && p.subcategory === product.subcategory);
    if (rel.length < 4) {
      rel = rel.concat(products.filter((p) => p.id !== product.id && p.category === product.category && p.subcategory !== product.subcategory));
    }
    rel.slice(0, 4).forEach((r) => relatedGrid.appendChild(window.NofentraUI.buildProductCard(r)));
  }

  const initRes = syncResolvedOption();
  buildGallery(selectedVariant?.image || initRes.image || product.image);
})();
