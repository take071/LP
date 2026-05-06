/* ============================================
   IRONWAY FORGE — Cart Module
   ============================================ */

class Cart {
  constructor() {
    this.items = JSON.parse(localStorage.getItem('ironway_cart') || '[]');
    this.drawer = document.getElementById('cartDrawer');
    this.overlay = document.getElementById('cartOverlay');
    this.itemsContainer = document.getElementById('cartItems');
    this.countBadges = document.querySelectorAll('.nav__cart-badge, .cart-count-badge');
    this.subtotalEl = document.getElementById('cartSubtotal');
    this.totalEl = document.getElementById('cartTotal');
    this.shippingEl = document.getElementById('cartShipping');
    this.init();
  }

  init() {
    this._bindDrawerControls();
    this.render();
  }

  _bindDrawerControls() {
    const openBtns = document.querySelectorAll('[data-cart-open]');
    openBtns.forEach(btn => btn.addEventListener('click', () => this.open()));

    const closeBtns = document.querySelectorAll('[data-cart-close]');
    closeBtns.forEach(btn => btn.addEventListener('click', () => this.close()));

    if (this.overlay) {
      this.overlay.addEventListener('click', () => this.close());
    }

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') this.close();
    });
  }

  open() {
    this.drawer?.classList.add('open');
    this.overlay?.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  close() {
    this.drawer?.classList.remove('open');
    this.overlay?.classList.remove('open');
    document.body.style.overflow = '';
  }

  add(product, qty = 1) {
    const existing = this.items.find(i => i.id === product.id);
    if (existing) {
      existing.qty = Math.min(existing.qty + qty, 99);
    } else {
      this.items.push({ ...product, qty });
    }
    this._save();
    this.render();
    this._animateBadge();
    this.open();
    window.Toast?.show(`${product.name} adicionado ao carrinho!`, 'success');
  }

  remove(id) {
    this.items = this.items.filter(i => i.id !== id);
    this._save();
    this.render();
  }

  updateQty(id, delta) {
    const item = this.items.find(i => i.id === id);
    if (!item) return;
    item.qty = Math.max(1, Math.min(item.qty + delta, 99));
    this._save();
    this.render();
  }

  clear() {
    this.items = [];
    this._save();
    this.render();
  }

  get count() {
    return this.items.reduce((acc, i) => acc + i.qty, 0);
  }

  get subtotal() {
    return this.items.reduce((acc, i) => acc + i.price * i.qty, 0);
  }

  get shipping() {
    return this.subtotal === 0 ? 0 : this.subtotal >= 399 ? 0 : 29.90;
  }

  get total() {
    return this.subtotal + this.shipping;
  }

  _save() {
    localStorage.setItem('ironway_cart', JSON.stringify(this.items));
  }

  _animateBadge() {
    this.countBadges.forEach(badge => {
      badge.style.animation = 'none';
      void badge.offsetWidth;
      badge.style.animation = 'cartBounce 0.5s ease';
    });
  }

  _formatPrice(value) {
    return `R$${value.toFixed(2).replace('.', ',')}`;
  }

  render() {
    // Update badges
    this.countBadges.forEach(badge => {
      badge.textContent = this.count;
      badge.style.display = this.count === 0 ? 'none' : 'flex';
    });

    // Update totals
    if (this.subtotalEl) this.subtotalEl.textContent = this._formatPrice(this.subtotal);
    if (this.shippingEl) this.shippingEl.textContent = this.shipping === 0 ? 'Grátis' : this._formatPrice(this.shipping);
    if (this.totalEl) this.totalEl.textContent = this._formatPrice(this.total);

    // Render items
    if (!this.itemsContainer) return;

    if (this.items.length === 0) {
      this.itemsContainer.innerHTML = `
        <div class="cart-drawer__empty">
          <div class="cart-drawer__empty-icon">
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" opacity="0.4"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>
          </div>
          <div>
            <p style="font-family:var(--font-display);font-size:.9rem;font-weight:700;letter-spacing:.08em;text-transform:uppercase;margin-bottom:.35rem;">Carrinho Vazio</p>
            <p style="font-size:.8rem;color:var(--iron-100);">Adicione produtos para começar</p>
          </div>
        </div>
      `;
      return;
    }

    this.itemsContainer.innerHTML = this.items.map(item => {
      const svgImgs = window.IRONWAY?.SVG_IMAGES || {};
      const imgContent = item.image
        ? `<img src="${item.image}" alt="${item.name}" style="width:100%;height:100%;object-fit:cover;" onerror="this.style.display='none'" />`
        : (svgImgs[item.svgKey] ? `<div style="width:100%;height:100%;overflow:hidden;">${svgImgs[item.svgKey]}</div>` : item.name.substring(0,3).toUpperCase());
      return `
      <div class="cart-item" data-id="${item.id}">
        <div class="cart-item__image" style="overflow:hidden;">${imgContent}</div>
        <div class="cart-item__details">
          <div class="cart-item__name">${item.name}</div>
          <div class="cart-item__category">${item.categoryLabel}</div>
          <div class="cart-item__controls">
            <button class="qty-btn" data-action="decrease" data-id="${item.id}">−</button>
            <span class="qty-value">${item.qty}</span>
            <button class="qty-btn" data-action="increase" data-id="${item.id}">+</button>
            <span class="cart-item__remove" data-action="remove" data-id="${item.id}">Remover</span>
          </div>
        </div>
        <div class="cart-item__price">${this._formatPrice(item.price * item.qty)}</div>
      </div>`;
    }).join('');

    // Bind item controls
    this.itemsContainer.querySelectorAll('[data-action]').forEach(el => {
      el.addEventListener('click', (e) => {
        const id = parseInt(e.currentTarget.dataset.id);
        const action = e.currentTarget.dataset.action;
        if (action === 'increase')  this.updateQty(id, +1);
        if (action === 'decrease')  this.updateQty(id, -1);
        if (action === 'remove')    this.remove(id);
      });
    });
  }
}

window.CartInstance = null;
document.addEventListener('DOMContentLoaded', () => {
  window.CartInstance = new Cart();
});
