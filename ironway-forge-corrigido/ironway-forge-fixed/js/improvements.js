/* ============================================
   IRONWAY FORGE — Improvements Module
   ============================================ */

/* === SEARCH OVERLAY === */
function initSearch() {
  const overlay  = document.getElementById('searchOverlay');
  const toggle   = document.getElementById('searchToggle');
  const closeBtn = document.getElementById('searchClose');
  const input    = document.getElementById('searchInput');
  const results  = document.getElementById('searchResults');
  const { PRODUCTS, SVG_IMAGES } = window.IRONWAY;

  function openSearch() {
    overlay.classList.add('open');
    document.body.classList.add('modal-open');
    setTimeout(() => input?.focus(), 80);
  }
  function closeSearch() {
    overlay.classList.remove('open');
    document.body.classList.remove('modal-open');
    if (input) input.value = '';
    if (results) results.innerHTML = '';
  }

  toggle?.addEventListener('click', openSearch);
  closeBtn?.addEventListener('click', closeSearch);
  overlay?.addEventListener('click', e => { if (e.target === overlay) closeSearch(); });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && overlay?.classList.contains('open')) closeSearch();
    if ((e.ctrlKey || e.metaKey) && e.key === 'k') { e.preventDefault(); openSearch(); }
  });

  let debounceTimer;
  input?.addEventListener('input', () => {
    clearTimeout(debounceTimer);
    debounceTimer = setTimeout(() => {
      const q = input.value.trim().toLowerCase();
      if (!q) { results.innerHTML = ''; return; }

      const matches = PRODUCTS.filter(p =>
        p.name.toLowerCase().includes(q) ||
        p.categoryLabel.toLowerCase().includes(q) ||
        p.desc.toLowerCase().includes(q)
      );

      if (!matches.length) {
        results.innerHTML = `<div class="search-no-results">Nenhum produto encontrado para "<strong>${input.value}</strong>"</div>`;
        return;
      }

      results.innerHTML = matches.map(p => {
        const imgHtml = p.image
          ? `<img class="search-result-item__img" src="${p.image}" alt="${p.name}" loading="lazy" onerror="this.style.display='none';this.nextElementSibling.style.display='flex'" /><div class="search-result-item__svg" style="display:none">${SVG_IMAGES[p.svgKey] || ''}</div>`
          : `<div class="search-result-item__svg">${SVG_IMAGES[p.svgKey] || ''}</div>`;
        return `
          <div class="search-result-item" data-open-product="${p.id}">
            <div class="search-result-item__img-wrap">${imgHtml}</div>
            <div>
              <div class="search-result-item__name">${p.name}</div>
              <div class="search-result-item__cat">${p.categoryLabel}</div>
            </div>
            <div class="search-result-item__price">R$${p.price}</div>
          </div>
        `;
      }).join('');

      results.querySelectorAll('[data-open-product]').forEach(el => {
        el.addEventListener('click', () => {
          closeSearch();
          openProductModal(parseInt(el.dataset.openProduct));
        });
      });
    }, 220);
  });
}

/* === PRODUCT MODAL === */
function openProductModal(productId) {
  const { PRODUCTS, SVG_IMAGES } = window.IRONWAY;
  const p = PRODUCTS.find(x => x.id === productId);
  if (!p) return;

  const overlay = document.getElementById('productModalOverlay');
  const modal   = document.getElementById('productModal');
  const inner   = document.getElementById('productModalInner');

  const imgContent = p.image
    ? `<img src="${p.image}" alt="${p.name}" loading="lazy" style="width:100%;height:100%;object-fit:cover;" onerror="this.parentElement.innerHTML='${(SVG_IMAGES[p.svgKey]||'').replace(/'/g,'&apos;')}'" />`
    : (SVG_IMAGES[p.svgKey] || `<div style="display:flex;align-items:center;justify-content:center;height:100%;color:rgba(255,255,255,0.1);font-size:3rem;font-family:var(--font-display);">${p.name.substring(0,3).toUpperCase()}</div>`);

  inner.innerHTML = `
    <div class="product-modal__image">${imgContent}</div>
    <div class="product-modal__info">
      <div class="product-modal__category">${p.categoryLabel}</div>
      ${p.badge ? `<span class="badge badge--${p.badge==='SALE'?'solid-ember':p.badge==='NOVO'?'new':'solid-ember'}" style="width:fit-content;">${p.badge}</span>` : ''}
      <div class="product-modal__name">${p.name}</div>

      <div class="product-modal__rating">
        <span class="product-modal__stars">${'★'.repeat(Math.floor(p.rating))}${p.rating%1>=0.5?'☆':''}</span>
        <span>${p.rating} · ${p.reviews} avaliações</span>
      </div>

      <div class="product-modal__price-row">
        <div class="product-modal__price">R$${p.price}</div>
        ${p.oldPrice ? `<div class="product-modal__old-price">R$${p.oldPrice}</div>` : ''}
        ${p.discount ? `<div class="product-modal__discount">-${p.discount}%</div>` : ''}
      </div>

      <div class="product-modal__desc">${p.fullDesc || p.desc}</div>

      ${p.specs && p.specs.length ? `
        <div class="product-modal__specs">
          <div class="product-modal__specs-title">Especificações</div>
          <div class="product-modal__specs-list">
            ${p.specs.map(s => `<div class="product-modal__spec-item">${s}</div>`).join('')}
          </div>
        </div>
      ` : ''}

      <div class="product-modal__qty-row">
        <div class="product-modal__qty-label">Qtd:</div>
        <div class="product-modal__qty-controls">
          <button class="product-modal__qty-btn" id="modalQtyDec">&#x2212;</button>
          <span class="product-modal__qty-val" id="modalQtyVal">1</span>
          <button class="product-modal__qty-btn" id="modalQtyInc">+</button>
        </div>
      </div>

      <div class="product-modal__actions">
        <button class="btn btn--primary" id="modalAddToCart">Adicionar ao Carrinho</button>
        <button class="btn btn--ghost" id="modalWishlist">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>
          Favoritar
        </button>
      </div>
    </div>
  `;

  let qty = 1;
  document.getElementById('modalQtyDec')?.addEventListener('click', () => {
    qty = Math.max(1, qty - 1);
    document.getElementById('modalQtyVal').textContent = qty;
  });
  document.getElementById('modalQtyInc')?.addEventListener('click', () => {
    qty = Math.min(99, qty + 1);
    document.getElementById('modalQtyVal').textContent = qty;
  });
  document.getElementById('modalAddToCart')?.addEventListener('click', () => {
    window.CartInstance?.add(p, qty);
    closeProductModal();
  });
  document.getElementById('modalWishlist')?.addEventListener('click', function() {
    this.classList.toggle('active');
    window.Toast?.show('Produto adicionado aos favoritos.', 'default');
  });

  overlay.classList.add('open');
  modal.classList.add('open');
  document.body.classList.add('modal-open');
}

function closeProductModal() {
  document.getElementById('productModalOverlay')?.classList.remove('open');
  document.getElementById('productModal')?.classList.remove('open');
  document.body.classList.remove('modal-open');
}

function initProductModal() {
  document.getElementById('productModalOverlay')?.addEventListener('click', closeProductModal);
  document.getElementById('productModalClose')?.addEventListener('click', closeProductModal);
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeProductModal(); });
  document.addEventListener('click', e => {
    const btn = e.target.closest('[data-open-product]');
    if (btn) openProductModal(parseInt(btn.dataset.openProduct));
  });
}

/* === COUNTER ANIMATION === */
function animateCounters() {
  const counters = document.querySelectorAll('[data-count]');
  if (!counters.length) return;

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      const target = parseInt(el.dataset.count);
      const suffix = el.dataset.suffix || (target >= 1000 ? 'k+' : '');
      const display = target >= 1000 ? Math.round(target / 1000) : target;
      const duration = 1400;
      const startTime = performance.now();

      function update(now) {
        const elapsed = now - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        const current = Math.round(eased * display);
        el.textContent = current + suffix;
        if (progress < 1) requestAnimationFrame(update);
        else el.textContent = display + suffix;
      }
      requestAnimationFrame(update);
      observer.unobserve(el);
    });
  }, { threshold: 0.5 });

  counters.forEach(c => observer.observe(c));
}

/* === SORT PRODUCTS === */
function initSort() {
  const select = document.getElementById('sortSelect');
  if (!select) return;

  select.addEventListener('change', () => {
    const { PRODUCTS } = window.IRONWAY;
    const val = select.value;
    let sorted = [...PRODUCTS];
    if (val === 'price-asc')  sorted.sort((a, b) => a.price - b.price);
    if (val === 'price-desc') sorted.sort((a, b) => b.price - a.price);
    if (val === 'rating')     sorted.sort((a, b) => b.rating - a.rating);
    if (val === 'reviews')    sorted.sort((a, b) => b.reviews - a.reviews);
    rerenderProducts(sorted);
  });
}

function rerenderProducts(products) {
  const grid = document.getElementById('productsGrid');
  if (!grid) return;
  grid.innerHTML = products.map((p, i) => buildProductCard(p, i)).join('');
  window.bindProductActions?.();
  grid.querySelectorAll('.product-card[data-animate]').forEach((el, i) => {
    el.classList.remove('animate-in');
    setTimeout(() => el.classList.add('animate-in'), i * 60);
  });
}

function buildProductCard(p, i) {
  const { SVG_IMAGES } = window.IRONWAY;
  const imgContent = p.image
    ? `<img src="${p.image}" alt="${p.name}" loading="lazy" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover;transition:transform 0.5s var(--ease-out);" onerror="this.style.display='none';this.parentElement.querySelector('.product-card__svg-wrap').style.display='flex'" /><div class="product-card__svg-wrap" style="display:none;position:absolute;inset:0;align-items:center;justify-content:center;">${SVG_IMAGES[p.svgKey] || ''}</div>`
    : `<div class="product-card__svg-wrap" style="position:absolute;inset:0;display:flex;align-items:center;justify-content:center;">${SVG_IMAGES[p.svgKey] || `<span style="font-family:var(--font-display);font-size:2.5rem;color:rgba(255,255,255,0.1);">${(p.name||'').substring(0,3).toUpperCase()}</span>`}</div>`;

  return `
    <div class="product-card" data-cat="${p.category}" data-id="${p.id}" data-animate data-delay="${i * 60}" role="article" aria-label="${p.name}">
      ${p.badge ? `<div class="product-card__badges"><span class="badge badge--${p.badge==='SALE'?'sale':p.badge==='NOVO'?'new':'solid-ember'}">${p.badge}</span></div>` : ''}
      <button class="product-card__wishlist" aria-label="Favoritar ${p.name}" data-wishlist="${p.id}">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>
      </button>

      <div class="product-card__image" style="position:relative;cursor:pointer;" data-open-product="${p.id}">
        ${imgContent}
        <div class="product-card__quick-add" data-quick-add="${p.id}">+ Adicionar ao Carrinho</div>
      </div>

      <div class="product-card__body" data-open-product="${p.id}" style="cursor:pointer;">
        <div class="product-card__category">${p.categoryLabel}</div>
        <div class="product-card__name">${p.name}</div>
        <div class="product-card__desc">${p.desc}</div>
        <div class="product-card__rating">
          <span class="product-card__stars">${'★'.repeat(Math.floor(p.rating))}${p.rating%1>=0.5?'☆':''}</span>
          <span>${p.rating} (${p.reviews})</span>
        </div>
      </div>

      <div class="product-card__footer">
        <div class="product-card__price">
          <span class="product-card__price-current">R$${p.price}</span>
          ${p.oldPrice ? `<span class="product-card__price-old">R$${p.oldPrice}</span>` : ''}
        </div>
        <div style="display:flex;gap:.5rem;">
          <button class="btn btn--ghost btn--sm" data-open-product="${p.id}" title="Ver detalhes">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/></svg>
          </button>
          <button class="btn btn--primary btn--sm" data-add-to-cart="${p.id}">Comprar</button>
        </div>
      </div>
    </div>
  `;
}

/* === OVERRIDE renderProducts === */
function renderProducts() {
  const { PRODUCTS } = window.IRONWAY;
  const grid = document.getElementById('productsGrid');
  if (!grid) return;
  grid.innerHTML = PRODUCTS.map((p, i) => buildProductCard(p, i)).join('');
  window.bindProductActions?.();
}

/* === FREE SHIPPING BAR === */
function updateFreeShippingBar(subtotal) {
  const bar    = document.getElementById('freeShippingBar');
  const text   = document.getElementById('freeShippingText');
  const fill   = document.getElementById('freeShippingFill');
  if (!bar) return;

  const threshold = 399;
  const pct = Math.min((subtotal / threshold) * 100, 100);
  if (fill) fill.style.width = pct + '%';

  if (subtotal >= threshold) {
    bar.classList.add('done');
    if (text) text.innerHTML = 'Frete grátis desbloqueado!';
  } else {
    bar.classList.remove('done');
    const remaining = (threshold - subtotal).toFixed(2).replace('.', ',');
    if (text) text.innerHTML = `Faltam <strong>R$${remaining}</strong> para frete grátis!`;
  }
}

document.addEventListener('DOMContentLoaded', () => {
  const patchCart = setInterval(() => {
    if (!window.CartInstance) return;
    clearInterval(patchCart);
    const originalRender = window.CartInstance.render.bind(window.CartInstance);
    window.CartInstance.render = function() {
      originalRender();
      updateFreeShippingBar(this.subtotal);
    };
    window.CartInstance.render();
  }, 100);
});

/* === BACK TO TOP === */
function initBackToTop() {
  const btn = document.createElement('button');
  btn.className = 'back-to-top';
  btn.innerHTML = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="18 15 12 9 6 15"/></svg>';
  btn.title = 'Voltar ao topo';
  btn.setAttribute('aria-label', 'Voltar ao topo');
  document.body.appendChild(btn);

  window.addEventListener('scroll', () => {
    btn.classList.toggle('visible', window.scrollY > 500);
  }, { passive: true });

  btn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
}

/* === TESTIMONIAL AVATARS === */
function patchTestimonials() {
  const check = setInterval(() => {
    const avatarEls = document.querySelectorAll('.testimonial-card__avatar');
    if (!avatarEls.length) return;
    clearInterval(check);
    const { TESTIMONIALS } = window.IRONWAY;
    avatarEls.forEach((el, i) => {
      const t = TESTIMONIALS[i];
      if (t) el.textContent = t.avatarFallback || t.name.substring(0, 2).toUpperCase();
    });
  }, 100);
}

/* === HERO SVG IMAGES === */
function injectHeroImages() {
  const { SVG_IMAGES } = window.IRONWAY;
  const heroImg = document.getElementById('heroFeaturedImg');
  if (heroImg && SVG_IMAGES.barra) {
    heroImg.innerHTML = SVG_IMAGES.barra;
    heroImg.querySelector('svg').style.cssText = 'width:100%;height:100%;';
  }
  const kitImg = document.getElementById('featuredKitImg');
  if (kitImg && SVG_IMAGES.suporte) {
    kitImg.innerHTML = SVG_IMAGES.suporte;
    const svg = kitImg.querySelector('svg');
    if (svg) svg.style.cssText = 'width:100%;height:100%;';
    kitImg.style.cssText += ';min-height:280px;';
    const badge = document.createElement('div');
    badge.style.cssText = 'position:absolute;top:.75rem;left:.75rem;';
    badge.innerHTML = '<span class="badge badge--solid-ember">EXCLUSIVO</span>';
    kitImg.appendChild(badge);
  }
}

/* === MINI CARD FILTER === */
function initMiniCardFilters() {
  document.querySelectorAll('[data-filter-cat]').forEach(el => {
    el.addEventListener('click', () => {
      const cat = el.dataset.filterCat;
      const chip = document.querySelector(`.chip[data-cat="${cat}"]`);
      chip?.click();
    });
  });
}

/* === INIT ALL === */
document.addEventListener('DOMContentLoaded', () => {
  // Re-render product grid with full SVG support (overrides main.js basic render)
  renderProducts();
  window.bindProductActions?.();

  initSearch();
  initProductModal();
  animateCounters();
  initSort();
  initBackToTop();
  patchTestimonials();
  injectHeroImages();
  initMiniCardFilters();

  // Export final render functions for admin.js
  window.renderProducts = renderProducts;
  window.buildProductCard = buildProductCard;
  window.rerenderProducts = rerenderProducts;
  window.openProductModal = openProductModal;
});
