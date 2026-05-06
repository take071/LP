/* ============================================
   IRONWAY FORGE — Signup, Plans & Account Modals
   ============================================ */

const IW_USER_KEY = 'ironway_user_v1';

function getUser() {
  try { return JSON.parse(localStorage.getItem(IW_USER_KEY)); } catch { return null; }
}
function saveUser(u) {
  try { localStorage.setItem(IW_USER_KEY, JSON.stringify(u)); } catch {}
}
function clearUser() {
  try { localStorage.removeItem(IW_USER_KEY); } catch {}
}

/* ---- OVERLAY HELPERS ---- */
function openOverlay(id) {
  document.getElementById(id)?.classList.add('open');
  document.body.classList.add('modal-open');
}
function closeOverlay(id) {
  document.getElementById(id)?.classList.remove('open');
  document.body.classList.remove('modal-open');
}

/* ============================================
   SIGNUP / CHECKOUT FLOW
   ============================================ */
let selectedPlan = 'annual'; // default

function openSignupModal(plan) {
  if (plan) selectedPlan = plan;
  // Reset to step 1
  showSignupStep(1);
  // Pre-select plan
  syncPlanUI();
  openOverlay('signupOverlay');
}

function showSignupStep(n) {
  [1, 2, 3, 4].forEach(i => {
    const el = document.getElementById('signupStep' + i);
    if (el) el.style.display = (i === n) ? '' : 'none';
  });
  // Scroll modal to top
  const modal = document.getElementById('signupModal');
  if (modal) modal.scrollTop = 0;
}

function syncPlanUI() {
  document.querySelectorAll('.iw-plan-opt').forEach(el => {
    el.classList.toggle('selected', el.dataset.plan === selectedPlan);
  });
  const labelAnn = 'Plano Anual — R$349/ano';
  const labelMon = 'Plano Mensal — R$49/mês';
  const label = selectedPlan === 'annual' ? labelAnn : labelMon;
  const l2 = document.getElementById('signupPlanLabel');
  const l3 = document.getElementById('signupPlanLabel3');
  if (l2) l2.textContent = label;
  if (l3) l3.textContent = label;
}

function validateSignupForm() {
  const name     = document.getElementById('signupName')?.value.trim();
  const email    = document.getElementById('signupEmail')?.value.trim();
  const pw       = document.getElementById('signupPassword')?.value;
  const pw2      = document.getElementById('signupPasswordConfirm')?.value;
  const err      = document.getElementById('signupError');

  const show = (msg) => { if (err) { err.textContent = msg; err.style.display = 'block'; } };
  const hide = () => { if (err) err.style.display = 'none'; };

  if (!name || name.length < 3) { show('Informe seu nome completo.'); return false; }
  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { show('Informe um e-mail válido.'); return false; }
  if (!pw || pw.length < 8) { show('A senha deve ter ao menos 8 caracteres.'); return false; }
  if (pw !== pw2) { show('As senhas não coincidem.'); return false; }
  hide();
  return true;
}

function validatePaymentForm() {
  const method = document.querySelector('.iw-pay-btn.active')?.dataset.method;
  const err = document.getElementById('paymentError');
  const show = (msg) => { if (err) { err.textContent = msg; err.style.display = 'block'; } };
  const hide = () => { if (err) err.style.display = 'none'; };

  if (method === 'pix' || method === 'boleto') { hide(); return true; }

  // Credit card validation
  const num  = document.getElementById('cardNumber')?.value.replace(/\s/g, '');
  const exp  = document.getElementById('cardExpiry')?.value.trim();
  const cvv  = document.getElementById('cardCvv')?.value.trim();
  const name = document.getElementById('cardName')?.value.trim();

  if (!num || num.length < 13) { show('Número de cartão inválido.'); return false; }
  if (!exp || !/^\d{2}\/\d{2}$/.test(exp)) { show('Data de validade inválida (MM/AA).'); return false; }
  if (!cvv || cvv.length < 3) { show('CVV inválido.'); return false; }
  if (!name || name.length < 3) { show('Informe o nome como está no cartão.'); return false; }
  hide();
  return true;
}

/* ---- CARD NUMBER FORMAT ---- */
function formatCardNumber(input) {
  let val = input.value.replace(/\D/g, '').substring(0, 16);
  input.value = val.replace(/(.{4})/g, '$1 ').trim();
}
function formatExpiry(input) {
  let val = input.value.replace(/\D/g, '').substring(0, 4);
  if (val.length >= 3) val = val.substring(0, 2) + '/' + val.substring(2);
  input.value = val;
}

/* ============================================
   ACCOUNT MODAL
   ============================================ */
function openAccountModal() {
  const user = getUser();
  if (user) {
    showAccountLoggedIn(user);
  } else {
    showAccountLogin();
  }
  openOverlay('accountOverlay');
}

function showAccountLogin() {
  document.getElementById('accountViewLogin').style.display = '';
  document.getElementById('accountViewLoggedIn').style.display = 'none';
}

function showAccountLoggedIn(user) {
  document.getElementById('accountViewLogin').style.display = 'none';
  document.getElementById('accountViewLoggedIn').style.display = '';

  const firstName = (user.name || 'Atleta').split(' ')[0];
  const nameEl = document.getElementById('accountWelcomeName');
  if (nameEl) nameEl.textContent = `Olá, ${firstName}!`;

  const badge = document.getElementById('accountPlanBadge');
  const upg   = document.getElementById('accUpgrade');
  if (user.plan) {
    if (badge) { badge.textContent = user.plan === 'annual' ? 'Premium Anual ✦' : 'Premium Mensal ✦'; badge.classList.add('premium'); }
    if (upg) upg.style.display = 'none';
  } else {
    if (badge) { badge.textContent = 'Membro Free'; badge.classList.remove('premium'); }
    if (upg) upg.style.display = '';
  }
}

function updateNavAccount() {
  const user = getUser();
  const btn = document.getElementById('accountBtn');
  if (!btn) return;
  if (user) {
    btn.title = `Minha Conta — ${user.name.split(' ')[0]}`;
    btn.setAttribute('aria-label', `Minha Conta — ${user.name.split(' ')[0]}`);
  } else {
    btn.title = 'Minha Conta';
    btn.setAttribute('aria-label', 'Minha Conta');
  }
}

/* ============================================
   INIT
   ============================================ */
document.addEventListener('DOMContentLoaded', () => {

  /* ----- PLAN CARDS (section) click → open signup ---- */
  document.getElementById('premiumPlans')?.addEventListener('click', e => {
    const btn = e.target.closest('#premiumCta');
    if (btn) {
      const selected = document.querySelector('.plan-card.selected, .plan-card--featured');
      const planId = selected?.dataset.plan || 'annual';
      openSignupModal(planId);
    }
  });

  /* ----- SIGNUP OVERLAY ----- */
  document.getElementById('signupClose')?.addEventListener('click', () => closeOverlay('signupOverlay'));
  document.getElementById('signupOverlay')?.addEventListener('click', e => {
    if (e.target === document.getElementById('signupOverlay')) closeOverlay('signupOverlay');
  });

  // Plan option selection
  document.getElementById('planToggleArea')?.addEventListener('click', e => {
    const opt = e.target.closest('.iw-plan-opt');
    if (opt) { selectedPlan = opt.dataset.plan; syncPlanUI(); }
  });

  // Step 1 → 2
  document.getElementById('signupStep1Next')?.addEventListener('click', () => showSignupStep(2));

  // Step 2 → 3
  document.getElementById('signupStep2Next')?.addEventListener('click', () => {
    if (validateSignupForm()) showSignupStep(3);
  });
  document.getElementById('signupStep2Back')?.addEventListener('click', () => showSignupStep(1));

  // Payment method toggle
  document.querySelectorAll('.iw-pay-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.iw-pay-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      document.getElementById('formCredit').style.display  = btn.dataset.method === 'credit' ? '' : 'none';
      document.getElementById('formPix').style.display     = btn.dataset.method === 'pix'    ? '' : 'none';
      document.getElementById('formBoleto').style.display  = btn.dataset.method === 'boleto' ? '' : 'none';
    });
  });

  // Card number formatting
  document.getElementById('cardNumber')?.addEventListener('input', function() { formatCardNumber(this); });
  document.getElementById('cardExpiry')?.addEventListener('input', function() { formatExpiry(this); });
  document.getElementById('cardCvv')?.addEventListener('input', function() {
    this.value = this.value.replace(/\D/g, '').substring(0, 4);
  });

  // Step 3 → 4 (submit)
  document.getElementById('signupStep3Submit')?.addEventListener('click', () => {
    if (!validatePaymentForm()) return;

    const name  = document.getElementById('signupName')?.value.trim();
    const email = document.getElementById('signupEmail')?.value.trim();

    // Save user
    const user = { name, email, plan: selectedPlan, joinedAt: Date.now() };
    saveUser(user);
    updateNavAccount();

    const planNameEl = document.getElementById('successPlanName');
    if (planNameEl) planNameEl.textContent = selectedPlan === 'annual' ? 'Anual' : 'Mensal';

    showSignupStep(4);
  });

  document.getElementById('signupStep3Back')?.addEventListener('click', () => showSignupStep(2));

  // Success done
  document.getElementById('signupDone')?.addEventListener('click', () => {
    closeOverlay('signupOverlay');
    window.Toast?.show('Conta criada! Bem-vindo ao Ironway Premium.', 'gold', 'Premium ✦');
  });

  /* ----- ACCOUNT MODAL ----- */
  document.getElementById('accountBtn')?.addEventListener('click', openAccountModal);
  document.getElementById('accountClose')?.addEventListener('click', () => closeOverlay('accountOverlay'));
  document.getElementById('accountOverlay')?.addEventListener('click', e => {
    if (e.target === document.getElementById('accountOverlay')) closeOverlay('accountOverlay');
  });

  // Login submit (mock — checks locally saved users)
  document.getElementById('loginSubmit')?.addEventListener('click', () => {
    const email = document.getElementById('loginEmail')?.value.trim();
    const pw    = document.getElementById('loginPassword')?.value;
    const err   = document.getElementById('loginError');
    const show  = (msg) => { if (err) { err.textContent = msg; err.style.display = 'block'; } };
    const hide  = () => { if (err) err.style.display = 'none'; };

    if (!email || !pw) { show('Preencha e-mail e senha.'); return; }

    const user = getUser();
    if (user && user.email === email) {
      hide();
      closeOverlay('accountOverlay');
      updateNavAccount();
      window.Toast?.show(`Bem-vindo de volta, ${user.name.split(' ')[0]}!`, 'gold', 'Minha Conta');
    } else {
      show('E-mail ou senha incorretos. Se ainda não tem conta, crie uma abaixo.');
    }
  });

  // Go to signup from account modal
  document.getElementById('loginToSignup')?.addEventListener('click', () => {
    closeOverlay('accountOverlay');
    openSignupModal('annual');
  });

  // Forgot password (mock)
  document.getElementById('loginForgotPw')?.addEventListener('click', e => {
    e.preventDefault();
    window.Toast?.show('Link de recuperação enviado para seu e-mail.', 'default', 'Conta');
  });

  // Upgrade from account
  document.getElementById('accUpgrade')?.addEventListener('click', () => {
    closeOverlay('accountOverlay');
    openSignupModal('annual');
  });

  // Logout
  document.getElementById('accountLogout')?.addEventListener('click', () => {
    clearUser();
    updateNavAccount();
    closeOverlay('accountOverlay');
    window.Toast?.show('Você saiu da conta.', 'default', 'Conta');
  });

  // Escape closes modals
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') {
      closeOverlay('signupOverlay');
      closeOverlay('accountOverlay');
    }
  });

  /* ----- INITIAL STATE ----- */
  updateNavAccount();

  // Pre-select annual plan in plan options
  syncPlanUI();
  document.getElementById('planOptAnnual')?.classList.add('selected');
});

// Expose for use from main.js plan cards
window.openSignupModal = openSignupModal;
