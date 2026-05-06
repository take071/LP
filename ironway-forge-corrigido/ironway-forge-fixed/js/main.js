/* ============================================
   IRONWAY FORGE — Main App
   ============================================ */

class ToastManager {
  constructor() {
    this.el     = document.getElementById('toast');
    this.iconEl = document.getElementById('toastIcon');
    this.textEl = document.getElementById('toastText');
    this._timer = null;
  }

  show(message, type = 'default', title = '') {
    if (!this.el) return;
    const icons = { success: '&#x2713;', gold: '&#x25C6;', default: '&#x2139;' };
    this.el.className = `toast${type !== 'default' ? ` toast--${type}` : ''}`;
    if (this.iconEl) this.iconEl.innerHTML = icons[type] || icons.default;
    if (this.textEl) {
      this.textEl.innerHTML = title ? `<strong>${title}</strong>${message}` : message;
    }
    void this.el.offsetWidth;
    this.el.classList.add('show');
    clearTimeout(this._timer);
    this._timer = setTimeout(() => this.el.classList.remove('show'), 3200);
  }
}

function initScrollAnimations() {
  const els = document.querySelectorAll('[data-animate]');
  if (!els.length) return;
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const delay = entry.target.dataset.delay || 0;
        setTimeout(() => entry.target.classList.add('animate-in'), delay);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  els.forEach(el => observer.observe(el));
}

function initNav() {
  const nav       = document.getElementById('mainNav');
  const hamburger = document.getElementById('hamburger');
  const mobileMenu = document.getElementById('mobileMenu');
  const annBar    = document.getElementById('announcementBar');
  const annClose  = document.getElementById('announcementClose');

  window.addEventListener('scroll', () => {
    nav?.classList.toggle('scrolled', window.scrollY > 20);
  }, { passive: true });

  hamburger?.addEventListener('click', () => {
    const open = mobileMenu?.classList.toggle('open');
    hamburger.setAttribute('aria-expanded', open ? 'true' : 'false');
  });

  mobileMenu?.querySelectorAll('.nav__mobile-link').forEach(link => {
    link.addEventListener('click', () => mobileMenu.classList.remove('open'));
  });

  annClose?.addEventListener('click', () => {
    if (annBar) {
      annBar.style.height = annBar.offsetHeight + 'px';
      annBar.style.overflow = 'hidden';
      annBar.style.transition = 'height 0.3s ease, opacity 0.3s ease';
      setTimeout(() => { annBar.style.height = '0'; annBar.style.opacity = '0'; }, 10);
      setTimeout(() => annBar.remove(), 350);
      sessionStorage.setItem('ann_dismissed', '1');
    }
  });

  if (sessionStorage.getItem('ann_dismissed') === '1') annBar?.remove();
}

function initCategoryFilter() {
  const chips      = document.querySelectorAll('.chip[data-cat]');
  const stripItems = document.querySelectorAll('.category-item[data-cat]');
  const grid       = document.getElementById('productsGrid');

  function filterProducts(cat) {
    if (!grid) return;
    chips.forEach(c => c.classList.toggle('active', c.dataset.cat === cat));
    stripItems.forEach(c => c.classList.toggle('active', c.dataset.cat === cat));
    const cards = grid.querySelectorAll('.product-card[data-cat]');
    cards.forEach(card => {
      const match = cat === 'all' || card.dataset.cat === cat;
      card.style.display = match ? '' : 'none';
      if (match) {
        card.classList.remove('animate-in');
        void card.offsetWidth;
        card.classList.add('animate-in');
      }
    });
  }

  chips.forEach(chip => chip.addEventListener('click', () => filterProducts(chip.dataset.cat)));
  stripItems.forEach(item => item.addEventListener('click', () => {
    filterProducts(item.dataset.cat);
    document.getElementById('productsSection')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }));
}

function renderProducts() {
  const { PRODUCTS } = window.IRONWAY;
  const grid = document.getElementById('productsGrid');
  if (!grid) return;
  grid.innerHTML = PRODUCTS.map((p, i) => {
    const imgContent = p.image
      ? `<img src="${p.image}" alt="${p.name}" loading="lazy" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover;" />`
      : `<div class="product-card__image-placeholder">${(p.name||'').substring(0,3).toUpperCase()}</div>`;
    return `
      <div class="product-card" data-cat="${p.category}" data-id="${p.id}" data-animate data-delay="${i*60}" role="article" aria-label="${p.name}">
        ${p.badge ? `<div class="product-card__badges"><span class="badge badge--${p.badge==='SALE'?'sale':p.badge==='NOVO'?'new':'solid-ember'}">${p.badge}</span></div>` : ''}
        <button class="product-card__wishlist" aria-label="Favoritar ${p.name}" data-wishlist="${p.id}">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>
        </button>
        <div class="product-card__image" style="position:relative;">
          ${imgContent}
          <div class="product-card__quick-add" data-quick-add="${p.id}">+ Adicionar ao Carrinho</div>
        </div>
        <div class="product-card__body">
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
          <button class="btn btn--primary btn--sm" data-add-to-cart="${p.id}">Comprar</button>
        </div>
      </div>`;
  }).join('');
  bindProductActions();
}

function renderCategories() {
  const { CATEGORIES } = window.IRONWAY;
  const strip = document.getElementById('categoriesStrip');
  if (!strip) return;

  const icons = {
    all: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/></svg>',
    halteres: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="1" y="9" width="4" height="6" rx="1"/><rect x="19" y="9" width="4" height="6" rx="1"/><line x1="5" y1="12" x2="19" y2="12" stroke-width="3"/><rect x="8" y="7" width="2" height="10" rx="1"/><rect x="14" y="7" width="2" height="10" rx="1"/></svg>',
    barras: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><line x1="2" y1="12" x2="22" y2="12" stroke-width="3"/><rect x="1" y="8" width="3" height="8" rx="1"/><rect x="20" y="8" width="3" height="8" rx="1"/></svg>',
    suplementos: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="8" y="2" width="8" height="20" rx="3"/><path d="M8 8h8"/></svg>',
    acessorios: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="10"/><path d="M12 8v4l3 3"/></svg>',
    vestuario: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M20.38 3.46L16 2a4 4 0 0 1-8 0L3.62 3.46a2 2 0 0 0-1.34 2.23l.58 3.57a1 1 0 0 0 .99.84H6v10c0 1.1.9 2 2 2h8a2 2 0 0 0 2-2V10h2.15a1 1 0 0 0 .99-.84l.58-3.57a2 2 0 0 0-1.34-2.23z"/></svg>',
  };

  strip.innerHTML = CATEGORIES.map(cat => `
    <div class="category-item${cat.id === 'all' ? ' active' : ''}" data-cat="${cat.id}">
      <div class="category-item__icon">${icons[cat.id] || ''}</div>
      <div class="category-item__name">${cat.label}</div>
      <div class="category-item__count">${cat.count} itens</div>
    </div>
  `).join('');
}

function renderPremium() {
  const { PREMIUM_PERKS, PLANS } = window.IRONWAY;

  const perksEl = document.getElementById('premiumPerks');
  if (perksEl) {
    const perkIcons = [
      '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>',
      '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="1" y="3" width="15" height="13" rx="1"/><path d="M16 8h4l3 3v5h-7V8z"/><circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/></svg>',
      '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>',
      '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>',
      '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.6 1.29h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.96a16 16 0 0 0 6.13 6.13l1.04-.96a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 21.93 16.92z"/></svg>',
      '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><polyline points="20 12 20 22 4 22 4 12"/><rect x="2" y="7" width="20" height="5"/><path d="M12 22V7"/><path d="M12 7H7.5a2.5 2.5 0 0 1 0-5C11 2 12 7 12 7z"/><path d="M12 7h4.5a2.5 2.5 0 0 0 0-5C13 2 12 7 12 7z"/></svg>',
    ];
    perksEl.innerHTML = PREMIUM_PERKS.map((perk, i) => `
      <div class="premium-perk" data-animate data-delay="${i * 80}">
        <div class="premium-perk__icon">${perkIcons[i] || ''}</div>
        <div class="premium-perk__content">
          <div class="premium-perk__title">${perk.title}</div>
          <div class="premium-perk__desc">${perk.desc}</div>
        </div>
      </div>
    `).join('');
  }

  const plansEl = document.getElementById('premiumPlans');
  if (plansEl) {
    plansEl.innerHTML = PLANS.map(plan => `
      <div class="plan-card${plan.featured ? ' plan-card--featured' : ''}" data-plan="${plan.id}">
        ${plan.featured ? '<div class="plan-card__crown">Mais Popular</div>' : ''}
        <div class="plan-card__name">${plan.name}</div>
        <div class="plan-card__price-row">
          <div class="plan-card__price">R$${plan.price}</div>
          <div class="plan-card__per">${plan.per}</div>
        </div>
        ${plan.save ? `<div class="plan-card__save">${plan.save}</div>` : ''}
        <div class="plan-card__desc">${plan.desc}</div>
      </div>
    `).join('') + `
      <button class="btn btn--gold btn--full btn--lg" id="premiumCta">Começar Premium Agora</button>
      <p class="premium-plans__guarantee">Pagamento seguro · Sem taxas ocultas · Cancele a qualquer hora</p>
    `;

    plansEl.querySelectorAll('.plan-card').forEach(card => {
      card.addEventListener('click', () => {
        plansEl.querySelectorAll('.plan-card').forEach(c => { c.style.borderColor = ''; c.removeAttribute('data-selected'); });
        card.style.borderColor = 'var(--gold-500)';
        card.setAttribute('data-selected', 'true');
      });
    });

    // Pre-select featured plan
    plansEl.querySelector('.plan-card--featured')?.setAttribute('data-selected', 'true');

    document.getElementById('premiumCta')?.addEventListener('click', () => {
      const selected = plansEl.querySelector('.plan-card[data-selected]') || plansEl.querySelector('.plan-card--featured');
      const planId = selected?.dataset.plan || 'annual';
      if (window.openSignupModal) window.openSignupModal(planId);
    });
  }
}

function renderTestimonials() {
  const { TESTIMONIALS } = window.IRONWAY;
  const grid = document.getElementById('testimonialsGrid');
  if (!grid) return;

  grid.innerHTML = TESTIMONIALS.map((t, i) => `
    <div class="testimonial-card" data-animate data-delay="${i * 100}">
      <div class="testimonial-card__quote">${t.quote}</div>
      <div class="testimonial-card__author">
        <div class="testimonial-card__avatar">${t.avatarFallback || t.name.substring(0,2)}</div>
        <div>
          <div class="testimonial-card__name">${t.name}</div>
          <div class="testimonial-card__role">${t.role}</div>
        </div>
      </div>
      <div class="testimonial-card__stars">${'★'.repeat(t.stars)}</div>
    </div>
  `).join('');
}

function bindProductActions() {
  const { PRODUCTS } = window.IRONWAY;

  document.querySelectorAll('[data-add-to-cart], [data-quick-add]').forEach(btn => {
    btn.addEventListener('click', e => {
      e.stopPropagation();
      const id = parseInt(btn.dataset.addToCart || btn.dataset.quickAdd);
      const product = PRODUCTS.find(p => p.id === id);
      if (product) window.CartInstance?.add(product);
    });
  });

  document.querySelectorAll('[data-wishlist]').forEach(btn => {
    btn.addEventListener('click', e => {
      e.stopPropagation();
      const active = btn.classList.toggle('active');
      if (active) window.Toast?.show('Produto adicionado aos favoritos.', 'default');
    });
  });
}

function initSmoothScroll() {
  document.querySelectorAll('[data-scroll-to]').forEach(el => {
    el.addEventListener('click', () => {
      const target = document.getElementById(el.dataset.scrollTo);
      target?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });
}

function initNewsletter() {
  const form = document.getElementById('newsletterForm');
  form?.addEventListener('submit', e => {
    e.preventDefault();
    const input = form.querySelector('input[type="email"]');
    const btn   = form.querySelector('button');
    if (!input?.value) return;
    btn.textContent = 'Inscrito!';
    btn.disabled = true;
    input.value = '';
    window.Toast?.show('Você foi inscrito na nossa newsletter!', 'success', 'Obrigado!');
    setTimeout(() => { btn.textContent = 'Inscrever'; btn.disabled = false; }, 3000);
  });
}

function initNavHighlight() {
  const sections = ['hero', 'productsSection', 'premiumSection'];
  const links = document.querySelectorAll('.nav__link[data-section]');

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        links.forEach(link => link.classList.toggle('active', link.dataset.section === entry.target.id));
      }
    });
  }, { threshold: 0.3 });

  sections.forEach(id => { const el = document.getElementById(id); if (el) observer.observe(el); });
}

document.addEventListener('DOMContentLoaded', () => {
  window.Toast = new ToastManager();

  renderCategories();
  renderProducts();
  renderPremium();
  renderTestimonials();

  initNav();
  initCategoryFilter();
  initScrollAnimations();
  initSmoothScroll();
  initNewsletter();
  initNavHighlight();

  document.getElementById('heroCta')?.addEventListener('click', () => {
    document.getElementById('productsSection')?.scrollIntoView({ behavior: 'smooth' });
  });

  document.getElementById('heroPremiumCta')?.addEventListener('click', () => {
    document.getElementById('premiumSection')?.scrollIntoView({ behavior: 'smooth' });
  });

  // accountBtn is handled by modals.js

  setTimeout(() => {
    window.Toast?.show('Frete grátis acima de R$399 — aproveite!', 'default', 'Oferta');
  }, 1500);
});

window.bindProductActions = bindProductActions;
window.renderProducts = renderProducts;
