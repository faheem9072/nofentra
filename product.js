(() => {
  const products = window.PRODUCTS || [];
  const cfg = window.PDP_CONFIG || {};
  const params = new URLSearchParams(window.location.search);
  const id = params.get('id');
  const product = products.find((p) => p.id === id) || products[0];
  if (!product) return;

  document.title = `${product.shortTitle || product.title} — Nofentra`;

  // State
  let selectedVariant = product.variants && product.variants.length ? product.variants[0] : null;
  const hasMultipleSizes = Array.isArray(product.sizes) && product.sizes.length > 1;
  let selectedSize =
    Array.isArray(product.sizes) && product.sizes.length === 1 ? product.sizes[0] : null;
  let slideIndex = 0;
  let activeGallery = [];

  // Elements
  const pdpTitle = document.getElementById('pdpTitle');
  const pdpPrice = document.getElementById('pdpPrice');
  const variantBlock = document.getElementById('variantBlock');
  const variantLabel = document.getElementById('variantLabel');
  const swatchRow = document.getElementById('swatchRow');
  const sizeBlock = document.getElementById('sizeBlock');
  const selectedSizeText = document.getElementById('selectedSizeText');
  const sizeRow = document.getElementById('sizeRow');
  const sizeError = document.getElementById('sizeError');
  const addToCartBtn = document.getElementById('addToCartBtn');
  const galleryStage = document.getElementById('galleryStage');
  const galleryTrack = document.getElementById('galleryTrack');
  const galleryDots = document.getElementById('galleryDots');

  // Title & Price
  pdpTitle.textContent = product.shortTitle || product.title;
  pdpPrice.textContent = `₹${Number(product.price || 0).toLocaleString('en-IN')}`;

  // Config texts under CTA
  document.getElementById('deliveryNote').textContent = cfg.deliveryNote || '';
  const consultLink = document.getElementById('consultLink');
  consultLink.textContent = cfg.consultationText || '';
  const consultMsg = encodeURIComponent(
    `Hello Nofentra Team, I would like a private consultation on ${product.shortTitle || product.title}.`
  );
  consultLink.href = `https://wa.me/910000000000?text=${consultMsg}`;

  // Build Gallery
  function buildGallery(primaryImage) {
    const baseList = Array.isArray(product.gallery) && product.gallery.length
      ? product.gallery
      : [product.image];
    const dedup = [];
    if (primaryImage) dedup.push(primaryImage);
    baseList.forEach((src) => {
      if (src && !dedup.includes(src)) dedup.push(src);
    });
    activeGallery = dedup;

    galleryTrack.innerHTML = activeGallery
      .map(
        (src, i) => `
      <div class="gallery-slide ${product.studio ? 'is-studio' : ''}">
        <img src="${src}" alt="${product.shortTitle || product.title} — view ${i + 1}" decoding="async">
      </div>`
      )
      .join('');

    galleryDots.innerHTML = activeGallery.length > 1
      ? activeGallery
          .map(
            (_, i) =>
              `<button class="gallery-dot" type="button" aria-label="View image ${i + 1}" aria-current="${i === 0}" data-slide="${i}"></button>`
          )
          .join('')
      : '';

    galleryDots.querySelectorAll('.gallery-dot').forEach((dot) => {
      dot.addEventListener('click', () => goToSlide(Number(dot.dataset.slide)));
    });
    goToSlide(0);
  }

  function goToSlide(index) {
    const total = activeGallery.length;
    slideIndex = ((index % total) + total) % total;
    galleryTrack.style.transform = `translateX(-${slideIndex * 100}%)`;
    galleryDots.querySelectorAll('.gallery-dot').forEach((d, i) => {
      d.setAttribute('aria-current', String(i === slideIndex));
    });
  }

  document.getElementById('prevSlide').addEventListener('click', () => goToSlide(slideIndex - 1));
  document.getElementById('nextSlide').addEventListener('click', () => goToSlide(slideIndex + 1));

  // Touch swipe support
  let touchStartX = 0;
  galleryStage.addEventListener(
    'touchstart',
    (e) => {
      touchStartX = e.touches[0].clientX;
    },
    { passive: true }
  );
  galleryStage.addEventListener('touchend', (e) => {
    const dx = e.changedTouches[0].clientX - touchStartX;
    if (Math.abs(dx) > 40 && activeGallery.length > 1) {
      goToSlide(dx < 0 ? slideIndex + 1 : slideIndex - 1);
    }
  });

  // Render Swatches (hide cleanly if missing)
  if (Array.isArray(product.variants) && product.variants.length) {
    const labelName = product.variantLabel || 'Finish';
    const syncVariantLabel = () => {
      variantLabel.innerHTML = `${labelName}: <strong>${selectedVariant.label}</strong>`;
    };
    syncVariantLabel();

    swatchRow.innerHTML = product.variants
      .map(
        (v, idx) => `
      <button class="swatch-btn" type="button" aria-label="${labelName}: ${v.label}" aria-pressed="${idx === 0}" data-v="${idx}">
        <span class="swatch-dot" style="background:${v.color};"></span>
      </button>`
      )
      .join('');

    swatchRow.querySelectorAll('.swatch-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.dataset.v);
        selectedVariant = product.variants[idx];
        swatchRow.querySelectorAll('.swatch-btn').forEach((b) => {
          b.setAttribute('aria-pressed', String(b === btn));
        });
        syncVariantLabel();
        if (selectedVariant.image) {
          buildGallery(selectedVariant.image);
        }
      });
    });
  } else {
    variantBlock.hidden = true;
  }

  // Render Sizes (hide cleanly if missing)
  if (Array.isArray(product.sizes) && product.sizes.length) {
    selectedSizeText.textContent = selectedSize || 'Select';
    sizeRow.innerHTML = product.sizes
      .map(
        (sz) => `
      <button class="size-pill" type="button" aria-pressed="${sz === selectedSize}" data-sz="${sz}">${sz}</button>`
      )
      .join('');

    sizeRow.querySelectorAll('.size-pill').forEach((btn) => {
      btn.addEventListener('click', () => {
        selectedSize = btn.dataset.sz;
        selectedSizeText.textContent = selectedSize;
        sizeError.hidden = true;
        sizeError.textContent = '';
        sizeRow.querySelectorAll('.size-pill').forEach((b) => {
          b.setAttribute('aria-pressed', String(b === btn));
        });
      });
    });
  } else {
    sizeBlock.hidden = true;
  }

  // Accordions (all collapsed by default, hide missing fields cleanly)
  const accDetailsItem = document.getElementById('accDetailsItem');
  if (product.desc || product.specs) {
    document.getElementById('accDetailsDesc').textContent = `${product.title}. ${product.desc || ''}`.trim();
    const specsEl = document.getElementById('accDetailsSpecs');
    specsEl.innerHTML = product.specs
      ? Object.entries(product.specs)
          .map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`)
          .join('')
      : '';
  } else {
    accDetailsItem.hidden = true;
  }

  const accWarrantyItem = document.getElementById('accWarrantyItem');
  if (product.warranty) {
    document.getElementById('accWarrantyText').textContent = product.warranty;
  } else {
    accWarrantyItem.hidden = true;
  }

  const accShippingItem = document.getElementById('accShippingItem');
  if (cfg.shippingPolicy) {
    document.getElementById('accShippingText').textContent = cfg.shippingPolicy;
  } else {
    accShippingItem.hidden = true;
  }

  const accCareItem = document.getElementById('accCareItem');
  if (product.care) {
    document.getElementById('accCareText').textContent = product.care;
  } else {
    accCareItem.hidden = true;
  }

  document.querySelectorAll('.acc-trigger').forEach((trigger) => {
    trigger.addEventListener('click', () => {
      const expanded = trigger.getAttribute('aria-expanded') === 'true';
      trigger.setAttribute('aria-expanded', String(!expanded));
      trigger.nextElementSibling.hidden = expanded;
    });
  });

  // Add to Cart with inline size validation
  addToCartBtn.addEventListener('click', () => {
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
    renderCart();
    addToCartBtn.textContent = 'Added to Cart';
    setTimeout(() => {
      addToCartBtn.textContent = 'Add to Cart';
    }, 1500);
    openOverlay(cartDrawer);
  });

  // Cart Drawer rendering
  const cartBadge = document.getElementById('cartBadge');
  const cartList = document.getElementById('cartList');
  const cartSubtotal = document.getElementById('cartSubtotal');
  const checkoutWaBtn = document.getElementById('checkoutWaBtn');

  function renderCart() {
    const items = window.NofentraCart.get();
    const totalCount = items.reduce((s, i) => s + (i.qty || 1), 0);
    cartBadge.textContent = String(totalCount);
    cartBadge.hidden = totalCount === 0;

    if (!items.length) {
      cartList.innerHTML = '<p style="font-size:13px;color:var(--muted);padding:24px 0;">Your cart is empty.</p>';
      cartSubtotal.textContent = '₹0';
      checkoutWaBtn.href = 'https://wa.me/910000000000';
      return;
    }

    let subtotal = 0;
    cartList.innerHTML = items
      .map((item) => {
        subtotal += (item.price || 0) * (item.qty || 1);
        const meta = [item.variant, item.size].filter(Boolean).join(' • ');
        return `
        <div class="cart-row">
          <img src="${item.image}" alt="${item.title}">
          <div class="cart-row-info">
            <strong>${item.title}</strong>
            <span>${meta}</span>
            <span>₹${((item.price || 0) * (item.qty || 1)).toLocaleString('en-IN')}</span>
            <div class="cart-qty">
              <button type="button" data-pqty="${item.key}" data-delta="-1" aria-label="Decrease quantity">−</button>
              <span>${item.qty || 1}</span>
              <button type="button" data-pqty="${item.key}" data-delta="1" aria-label="Increase quantity">+</button>
            </div>
          </div>
          <button class="cart-row-rm" type="button" data-rm="${item.key}">Remove</button>
        </div>`;
      })
      .join('');

    cartList.querySelectorAll('[data-pqty]').forEach((btn) => {
      btn.addEventListener('click', () => {
        window.NofentraCart.updateQty(btn.dataset.pqty, Number(btn.dataset.delta));
        renderCart();
      });
    });

    cartList.querySelectorAll('[data-rm]').forEach((btn) => {
      btn.addEventListener('click', () => {
        window.NofentraCart.remove(btn.dataset.rm);
        renderCart();
      });
    });

    cartSubtotal.textContent = `₹${subtotal.toLocaleString('en-IN')}`;
    const summary = items
      .map((i, idx) => `${idx + 1}. ${i.title} (${[i.variant, i.size].filter(Boolean).join(', ')}) x${i.qty}`)
      .join('\n');
    checkoutWaBtn.href = `https://wa.me/910000000000?text=${encodeURIComponent(
      `Hello Nofentra Team, I would like to order:\n${summary}\nSubtotal: ₹${subtotal.toLocaleString('en-IN')}`
    )}`;
  }

  // Size Guide Modal
  const guideRows = document.getElementById('guideRows');
  document.getElementById('guideTitle').textContent = cfg.sizeGuideTitle || 'Size Guide';
  guideRows.innerHTML = (cfg.sizeGuideRows || [])
    .map((r) => `<div class="guide-row"><strong>${r.size}</strong><span>${r.ideal}</span></div>`)
    .join('');

  // Overlays
  const menuDrawer = document.getElementById('menuDrawer');
  const cartDrawer = document.getElementById('cartDrawer');
  const guideModal = document.getElementById('guideModal');

  function openOverlay(el) {
    el.classList.add('is-open');
    el.setAttribute('aria-hidden', 'false');
  }
  function closeOverlay(el) {
    el.classList.remove('is-open');
    el.setAttribute('aria-hidden', 'true');
  }

  document.getElementById('menuBtn').addEventListener('click', () => openOverlay(menuDrawer));
  document.getElementById('closeMenuBtn').addEventListener('click', () => closeOverlay(menuDrawer));
  document.getElementById('cartBtn').addEventListener('click', () => openOverlay(cartDrawer));
  document.getElementById('closeCartBtn').addEventListener('click', () => closeOverlay(cartDrawer));
  document.getElementById('openGuideBtn').addEventListener('click', () => openOverlay(guideModal));
  document.getElementById('closeGuideBtn').addEventListener('click', () => closeOverlay(guideModal));

  [menuDrawer, cartDrawer, guideModal].forEach((ov) => {
    ov.addEventListener('click', (e) => {
      if (e.target === ov) closeOverlay(ov);
    });
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      [menuDrawer, cartDrawer, guideModal].forEach(closeOverlay);
    }
  });

  // Init
  buildGallery(selectedVariant?.image || product.image);
  renderCart();
})();
