/* ============================================
   IRONWAY FORGE — Admin Panel
   Acesso: Pressione Ctrl+Shift+A (ou Cmd+Shift+A no Mac)
   Senha: forge2025
   ============================================ */

const ADMIN_PASSWORD = 'forge2025';
const ADMIN_SESSION_KEY = 'ironway_admin_session';

function isAdminLoggedIn() {
  try { return sessionStorage.getItem(ADMIN_SESSION_KEY) === '1'; } catch { return false; }
}
function setAdminLoggedIn(v) {
  try {
    if (v) sessionStorage.setItem(ADMIN_SESSION_KEY, '1');
    else sessionStorage.removeItem(ADMIN_SESSION_KEY);
  } catch {}
}

/* === ADMIN TOGGLE BUTTON VISIBILITY === */
function updateAdminVisibility() {
  const btn = document.getElementById('adminToggle');
  if (btn) btn.style.display = isAdminLoggedIn() ? 'flex' : 'none';
}

/* === OPEN / CLOSE PANEL === */
function openAdminPanel() {
  document.getElementById('adminPanel')?.classList.add('open');
  document.getElementById('adminOverlay')?.classList.add('open');
  document.body.classList.add('modal-open');
  renderManageList();
}

function closeAdminPanel() {
  document.getElementById('adminPanel')?.classList.remove('open');
  document.getElementById('adminOverlay')?.classList.remove('open');
  document.body.classList.remove('modal-open');
}

/* === OPEN / CLOSE LOGIN === */
function showAdminLogin() {
  const overlay = document.getElementById('adminLoginOverlay');
  if (!overlay) return;
  overlay.classList.add('open');
  document.getElementById('adminLoginError').style.display = 'none';
  setTimeout(() => document.getElementById('adminPasswordInput')?.focus(), 80);
}

function hideAdminLogin() {
  const overlay = document.getElementById('adminLoginOverlay');
  if (overlay) overlay.classList.remove('open');
  const inp = document.getElementById('adminPasswordInput');
  if (inp) inp.value = '';
}

/* === TABS === */
function initAdminTabs() {
  document.querySelectorAll('.admin-tab').forEach(tab => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('.admin-tab').forEach(t => t.classList.remove('active'));
      document.querySelectorAll('.admin-tab-content').forEach(c => c.classList.remove('active'));
      tab.classList.add('active');
      const id = 'tab' + tab.dataset.tab.charAt(0).toUpperCase() + tab.dataset.tab.slice(1);
      document.getElementById(id)?.classList.add('active');
      if (tab.dataset.tab === 'manage') renderManageList();
    });
  });
}

/* === IMAGE UPLOAD === */
function initImageUpload() {
  const area     = document.getElementById('adminImgArea');
  const file     = document.getElementById('adminImgFile');
  const urlInput = document.getElementById('adminImgUrl');
  const preview  = document.getElementById('adminImgPreview');

  area?.addEventListener('click', () => file?.click());
  area?.addEventListener('dragover', e => { e.preventDefault(); area.classList.add('drag-over'); });
  area?.addEventListener('dragleave', () => area.classList.remove('drag-over'));
  area?.addEventListener('drop', e => {
    e.preventDefault();
    area.classList.remove('drag-over');
    const f = e.dataTransfer.files[0];
    if (f) handleFile(f);
  });
  file?.addEventListener('change', () => { if (file.files[0]) handleFile(file.files[0]); });
  urlInput?.addEventListener('input', () => showPreview(urlInput.value.trim()));

  function handleFile(f) {
    const reader = new FileReader();
    reader.onload = e => { if (urlInput) urlInput.value = e.target.result; showPreview(e.target.result); };
    reader.readAsDataURL(f);
  }

  function showPreview(src) {
    if (!preview) return;
    if (!src) { preview.style.display = 'none'; preview.innerHTML = ''; return; }
    preview.style.display = 'block';
    preview.innerHTML = `<img src="${src}" alt="Preview" style="max-height:160px;object-fit:contain;border-radius:4px;" onerror="this.parentElement.innerHTML='<span style=color:var(--ember-500)>URL inválida</span>'" />`;
  }

  window._adminGetImage  = () => urlInput?.value.trim() || null;
  window._adminClearImage = () => {
    if (urlInput) urlInput.value = '';
    if (preview)  { preview.style.display = 'none'; preview.innerHTML = ''; }
    if (file)     file.value = '';
  };
}

/* === SAVE PRODUCT === */
function initSaveProduct() {
  document.getElementById('adminSaveBtn')?.addEventListener('click', () => {
    const name     = document.getElementById('adminName')?.value.trim();
    const price    = parseFloat(document.getElementById('adminPrice')?.value);
    const oldPrice = parseFloat(document.getElementById('adminOldPrice')?.value) || null;
    const category = document.getElementById('adminCategory')?.value;
    const badge    = document.getElementById('adminBadge')?.value || null;
    const rating   = parseFloat(document.getElementById('adminRating')?.value) || 4.5;
    const desc     = document.getElementById('adminDesc')?.value.trim();
    const specsRaw = document.getElementById('adminSpecs')?.value.trim();
    const image    = window._adminGetImage?.() || null;

    if (!name || !price || !category || !desc) {
      window.Toast?.show('Preencha os campos obrigatórios: Nome, Preço, Categoria e Descrição.', 'default', 'Atenção');
      return;
    }

    const catLabels = { halteres:'Halteres', barras:'Barras', suplementos:'Suplementos', acessorios:'Acessórios', vestuario:'Vestuário' };
    const discount  = oldPrice ? Math.round((1 - price / oldPrice) * 100) : 0;
    const specs     = specsRaw ? specsRaw.split('\n').map(s => s.trim()).filter(Boolean) : [];

    const newProduct = {
      id: Date.now(), name, category,
      categoryLabel: catLabels[category] || category,
      price, oldPrice, discount, badge,
      rating, reviews: 0,
      desc, fullDesc: desc, specs,
      svgKey: null, image, featured: false,
    };

    const adminData = window.IRONWAY.getAdminData() || { products: [] };
    adminData.products.push(newProduct);
    window.IRONWAY.saveAdminData(adminData);
    window.IRONWAY.PRODUCTS.push(newProduct);

    window.IRONWAY.CATEGORIES.forEach(c => {
      if (c.id === 'all') c.count = window.IRONWAY.PRODUCTS.length;
      else c.count = window.IRONWAY.PRODUCTS.filter(p => p.category === c.id).length;
    });

    if (window.renderProducts) window.renderProducts();
    if (window.bindProductActions) window.bindProductActions();

    window.Toast?.show(`"${name}" adicionado ao catálogo!`, 'success', 'Produto salvo');

    ['adminName','adminPrice','adminOldPrice','adminDesc','adminSpecs'].forEach(id => {
      const el = document.getElementById(id); if (el) el.value = '';
    });
    document.getElementById('adminCategory').value = '';
    document.getElementById('adminBadge').value     = '';
    document.getElementById('adminRating').value    = '';
    window._adminClearImage?.();
  });
}

/* === MANAGE LIST === */
function renderManageList() {
  const list = document.getElementById('adminManageList');
  if (!list) return;
  const { PRODUCTS, SVG_IMAGES } = window.IRONWAY;

  if (!PRODUCTS.length) {
    list.innerHTML = '<div style="text-align:center;color:var(--iron-200);padding:2rem;">Nenhum produto cadastrado.</div>';
    return;
  }

  list.innerHTML = PRODUCTS.map(p => {
    const thumb = p.image
      ? `<img src="${p.image}" alt="${p.name}" style="width:48px;height:48px;object-fit:cover;border-radius:4px;flex-shrink:0;" onerror="this.style.display='none'" />`
      : `<div style="width:48px;height:48px;flex-shrink:0;overflow:hidden;border-radius:4px;background:var(--iron-600);">${SVG_IMAGES[p.svgKey] || ''}</div>`;
    return `
      <div class="admin-manage-item" data-product-id="${p.id}">
        ${thumb}
        <div class="admin-manage-item__info">
          <div class="admin-manage-item__name">${p.name}</div>
          <div class="admin-manage-item__meta">R$${p.price} · ${p.categoryLabel}</div>
        </div>
        <div class="admin-manage-item__actions">
          <button class="admin-manage-btn" data-edit-img="${p.id}" title="Trocar imagem">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/></svg>
          </button>
          <button class="admin-manage-btn admin-manage-btn--danger" data-delete-product="${p.id}" title="Remover">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6M14 11v6"/><path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/></svg>
          </button>
        </div>
      </div>`;
  }).join('');

  list.querySelectorAll('[data-edit-img]').forEach(btn => {
    btn.addEventListener('click', () => openImageEditor(parseInt(btn.dataset.editImg)));
  });
  list.querySelectorAll('[data-delete-product]').forEach(btn => {
    btn.addEventListener('click', () => {
      if (!confirm('Remover este produto?')) return;
      deleteProduct(parseInt(btn.dataset.deleteProduct));
    });
  });
}

/* === IMAGE EDITOR === */
function openImageEditor(productId) {
  const { PRODUCTS } = window.IRONWAY;
  const p = PRODUCTS.find(x => x.id === productId);
  if (!p) return;

  document.getElementById('adminImgEditorModal')?.remove();

  const modal = document.createElement('div');
  modal.id = 'adminImgEditorModal';
  modal.innerHTML = `
    <div class="admin-img-editor-overlay"></div>
    <div class="admin-img-editor-modal">
      <div class="admin-img-editor-modal__header">
        <span>Trocar imagem — ${p.name}</span>
        <button class="admin-img-editor-close">&#x2715;</button>
      </div>
      <div style="padding:1.5rem;">
        <div class="admin-img-upload" id="editorImgArea">
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/></svg>
          <span>Clique para enviar uma imagem</span>
          <input type="file" id="editorImgFile" accept="image/*" style="display:none" />
        </div>
        <input class="admin-form__input" id="editorImgUrl" type="url" placeholder="Ou cole uma URL de imagem..." style="margin-top:.75rem;" value="${p.image || ''}" />
        <div id="editorImgPreview" style="margin-top:.75rem;">${p.image ? `<img src="${p.image}" style="max-height:140px;object-fit:contain;border-radius:4px;" />` : ''}</div>
        <button class="btn btn--ghost btn--sm" id="editorRemoveImg" style="margin-top:.5rem;width:100%;">Remover imagem (usar SVG padrão)</button>
        <div style="display:flex;gap:.75rem;margin-top:1rem;">
          <button class="btn btn--primary btn--full" id="editorSaveBtn">Salvar</button>
          <button class="btn btn--ghost btn--full admin-img-editor-close">Cancelar</button>
        </div>
      </div>
    </div>`;
  document.body.appendChild(modal);

  const area     = document.getElementById('editorImgArea');
  const file     = document.getElementById('editorImgFile');
  const urlInput = document.getElementById('editorImgUrl');
  const preview  = document.getElementById('editorImgPreview');

  area?.addEventListener('click', () => file?.click());
  file?.addEventListener('change', () => {
    if (file.files[0]) {
      const reader = new FileReader();
      reader.onload = e => { if (urlInput) urlInput.value = e.target.result; showPrev(e.target.result); };
      reader.readAsDataURL(file.files[0]);
    }
  });
  urlInput?.addEventListener('input', () => showPrev(urlInput.value.trim()));

  function showPrev(src) {
    if (!preview) return;
    preview.innerHTML = src ? `<img src="${src}" alt="Preview" style="max-height:140px;object-fit:contain;border-radius:4px;" onerror="this.parentElement.innerHTML='<span style=color:var(--ember-500)>URL inválida</span>'" />` : '';
  }

  document.getElementById('editorRemoveImg')?.addEventListener('click', () => {
    if (urlInput) urlInput.value = '';
    if (preview)  preview.innerHTML = '<span style="color:var(--iron-200);font-size:.8rem;">SVG padrão será usado.</span>';
  });

  document.getElementById('editorSaveBtn')?.addEventListener('click', () => {
    const newImg = urlInput?.value.trim() || null;
    updateProductImage(productId, newImg);
    modal.remove();
    renderManageList();
    window.Toast?.show('Imagem atualizada com sucesso!', 'success', 'Salvo');
  });

  modal.querySelectorAll('.admin-img-editor-close').forEach(btn => btn.addEventListener('click', () => modal.remove()));
  modal.querySelector('.admin-img-editor-overlay')?.addEventListener('click', () => modal.remove());
}

/* === UPDATE IMAGE IN LIVE GRID === */
function updateProductImage(productId, newImage) {
  const { PRODUCTS, SVG_IMAGES } = window.IRONWAY;
  const p = PRODUCTS.find(x => x.id === productId);
  if (!p) return;
  p.image = newImage;

  const adminData = window.IRONWAY.getAdminData() || { products: [] };
  const idx = adminData.products.findIndex(x => x.id === productId);
  if (idx !== -1) adminData.products[idx].image = newImage;
  else adminData.products.push({ id: productId, image: newImage });
  window.IRONWAY.saveAdminData(adminData);

  const cardImg = document.querySelector(`.product-card[data-id="${productId}"] .product-card__image`);
  if (cardImg) {
    const svg = SVG_IMAGES[p.svgKey] || '';
    if (newImage) {
      cardImg.innerHTML = `<img src="${newImage}" alt="${p.name}" loading="lazy" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover;" onerror="this.style.display='none'" /><div class="product-card__svg-wrap" style="display:none;">${svg}</div><div class="product-card__quick-add" data-quick-add="${p.id}">+ Adicionar ao Carrinho</div>`;
    } else {
      cardImg.innerHTML = `<div class="product-card__svg-wrap">${svg}</div><div class="product-card__quick-add" data-quick-add="${p.id}">+ Adicionar ao Carrinho</div>`;
    }
  }
}

/* === DELETE === */
function deleteProduct(productId) {
  window.IRONWAY.PRODUCTS = window.IRONWAY.PRODUCTS.filter(p => p.id !== productId);
  window.IRONWAY.CATEGORIES.forEach(c => {
    if (c.id === 'all') c.count = window.IRONWAY.PRODUCTS.length;
    else c.count = window.IRONWAY.PRODUCTS.filter(p => p.category === c.id).length;
  });
  const adminData = window.IRONWAY.getAdminData() || { products: [] };
  adminData.products = adminData.products.filter(p => p.id !== productId);
  if (!adminData.deleted) adminData.deleted = [];
  adminData.deleted.push(productId);
  window.IRONWAY.saveAdminData(adminData);
  if (window.renderProducts) window.renderProducts();
  if (window.bindProductActions) window.bindProductActions();
  renderManageList();
  window.Toast?.show('Produto removido do catálogo.', 'default');
}

/* === LOGIN HANDLER === */
function handleAdminLogin() {
  const pw  = document.getElementById('adminPasswordInput')?.value;
  const err = document.getElementById('adminLoginError');
  if (pw === ADMIN_PASSWORD) {
    setAdminLoggedIn(true);
    updateAdminVisibility();
    hideAdminLogin();
    openAdminPanel();
  } else {
    if (err) err.style.display = 'block';
  }
}

/* === KEYBOARD SHORTCUT: Ctrl+Shift+A === */
function initAdminShortcut() {
  document.addEventListener('keydown', e => {
    if ((e.ctrlKey || e.metaKey) && e.shiftKey && e.key === 'A') {
      e.preventDefault();
      if (isAdminLoggedIn()) {
        const panel = document.getElementById('adminPanel');
        if (panel?.classList.contains('open')) closeAdminPanel();
        else openAdminPanel();
      } else {
        showAdminLogin();
      }
    }
  });
}

/* === INIT === */
document.addEventListener('DOMContentLoaded', () => {
  updateAdminVisibility();
  initAdminTabs();
  initImageUpload();
  initSaveProduct();
  initAdminShortcut();

  // Admin toggle button — requires authentication
  document.getElementById('adminToggle')?.addEventListener('click', () => {
    if (!isAdminLoggedIn()) { showAdminLogin(); return; }
    const panel = document.getElementById('adminPanel');
    if (panel?.classList.contains('open')) closeAdminPanel();
    else openAdminPanel();
  });

  // Close button inside panel
  document.getElementById('adminClose')?.addEventListener('click', closeAdminPanel);
  document.getElementById('adminOverlay')?.addEventListener('click', closeAdminPanel);

  // Escape key closes panel
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') {
      closeAdminPanel();
      hideAdminLogin();
    }
  });

  // Login form
  document.getElementById('adminLoginSubmit')?.addEventListener('click', handleAdminLogin);
  document.getElementById('adminLoginCancel')?.addEventListener('click', hideAdminLogin);
  document.getElementById('adminPasswordInput')?.addEventListener('keydown', e => {
    if (e.key === 'Enter') handleAdminLogin();
  });
  document.getElementById('adminLoginOverlay')?.addEventListener('click', e => {
    if (e.target === document.getElementById('adminLoginOverlay')) hideAdminLogin();
  });
});
