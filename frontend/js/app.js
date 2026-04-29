/* ============================================
   VAVH.STUDIO — Core Application JavaScript
   ============================================ */

const API = 'http://localhost:3001/api';

/* ===== STATE ===== */
const state = {
  cart: JSON.parse(localStorage.getItem('vavh_cart') || '[]'),
  wishlist: JSON.parse(localStorage.getItem('vavh_wishlist') || '[]'),
  user: JSON.parse(localStorage.getItem('vavh_user') || 'null'),
  token: localStorage.getItem('vavh_token') || null,
};

/* ===== SAVE STATE ===== */
function saveCart() { localStorage.setItem('vavh_cart', JSON.stringify(state.cart)); }
function saveWishlist() { localStorage.setItem('vavh_wishlist', JSON.stringify(state.wishlist)); }

/* ===== API HELPER ===== */
async function apiCall(endpoint, options = {}) {
  const headers = { 'Content-Type': 'application/json' };
  if (state.token) headers['Authorization'] = `Bearer ${state.token}`;
  try {
    const res = await fetch(`${API}${endpoint}`, { ...options, headers: { ...headers, ...options.headers } });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || 'Request failed');
    return data;
  } catch (err) {
    throw err;
  }
}

/* ===== TOAST ===== */
function toast(message, type = 'success', duration = 3500) {
  let container = document.getElementById('toast-container');
  if (!container) {
    container = document.createElement('div');
    container.id = 'toast-container';
    container.className = 'toast-container';
    document.body.appendChild(container);
  }
  const icons = { success: '<i class="fas fa-check"></i>', error: '<i class="fas fa-times"></i>', info: '<i class="fas fa-info-circle"></i>' };
  const t = document.createElement('div');
  t.className = `toast ${type}`;
  t.innerHTML = `<span class="toast-icon">${icons[type] || icons.info}</span><span>${message}</span>`;
  container.appendChild(t);
  setTimeout(() => {
    t.classList.add('fade-out');
    setTimeout(() => t.remove(), 300);
  }, duration);
}

/* ===== NAVBAR ===== */
function initNavbar() {
  const navbar = document.getElementById('navbar');
  if (!navbar) return;

  window.addEventListener('scroll', () => {
    if (window.scrollY > 40) {
      navbar.classList.add('scrolled');
      navbar.classList.remove('transparent');
    } else {
      navbar.classList.remove('scrolled');
      if (navbar.dataset.transparent) navbar.classList.add('transparent');
    }
  });

  // Hamburger
  const hamburger = document.getElementById('hamburger');
  const mobileNav = document.getElementById('mobile-nav');
  const mobileClose = document.getElementById('mobile-nav-close');

  if (hamburger && mobileNav) {
    hamburger.addEventListener('click', () => mobileNav.classList.add('open'));
    mobileClose?.addEventListener('click', () => mobileNav.classList.remove('open'));
    mobileNav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => mobileNav.classList.remove('open')));
  }

  updateNavUI();
}

function updateNavUI() {
  const cartBadge = document.getElementById('cart-badge');
  const wishBadge = document.getElementById('wish-badge');
  const userBtn = document.getElementById('nav-user-btn');
  const loginBtn = document.getElementById('nav-login-btn');

  const cartCount = state.cart.reduce((sum, i) => sum + i.quantity, 0);
  if (cartBadge) {
    cartBadge.textContent = cartCount;
    cartBadge.style.display = cartCount > 0 ? 'flex' : 'none';
  }

  const wishCount = state.wishlist.length;
  if (wishBadge) {
    wishBadge.textContent = wishCount;
    wishBadge.style.display = wishCount > 0 ? 'flex' : 'none';
  }

  if (state.user) {
    if (userBtn) {
      userBtn.style.display = 'flex';
      userBtn.title = state.user.name;
      userBtn.innerHTML = `<span style="font-size:13px;font-weight:700;color:var(--green-500)">${state.user.name.charAt(0).toUpperCase()}</span>`;
    }
    if (loginBtn) loginBtn.style.display = 'none';
  } else {
    if (userBtn) userBtn.style.display = 'none';
    if (loginBtn) loginBtn.style.display = 'flex';
  }
}

/* ===== CART ===== */
function openCart() {
  document.getElementById('cart-overlay')?.classList.add('open');
  document.getElementById('cart-sidebar')?.classList.add('open');
  document.body.style.overflow = 'hidden';
  renderCart();
}

function closeCart() {
  document.getElementById('cart-overlay')?.classList.remove('open');
  document.getElementById('cart-sidebar')?.classList.remove('open');
  document.body.style.overflow = '';
}

function addToCart(product) {
  const existing = state.cart.find(i => i.id === product.id);
  if (existing) {
    existing.quantity += 1;
  } else {
    state.cart.push({ ...product, quantity: 1 });
  }
  saveCart();
  updateNavUI();
  toast(`${product.name} added to cart <i class="fas fa-shopping-cart"></i>`, 'success');
  renderCart();
}

function removeFromCart(id) {
  state.cart = state.cart.filter(i => i.id !== id);
  saveCart();
  updateNavUI();
  renderCart();
}

function updateQty(id, delta) {
  const item = state.cart.find(i => i.id === id);
  if (!item) return;
  item.quantity = Math.max(1, item.quantity + delta);
  saveCart();
  updateNavUI();
  renderCart();
}

function getCartTotal() {
  return state.cart.reduce((sum, i) => sum + i.price * i.quantity, 0);
}

function renderCart() {
  const itemsEl = document.getElementById('cart-items');
  const totalEl = document.getElementById('cart-total-amount');
  const subtotalEl = document.getElementById('cart-subtotal-amount');
  const shippingEl = document.getElementById('cart-shipping-amount');
  const freeNote = document.getElementById('free-shipping-note');
  if (!itemsEl) return;

  if (state.cart.length === 0) {
    itemsEl.innerHTML = `
      <div class="cart-empty">
        <div class="empty-icon"><i class="fas fa-shopping-cart fa-3x"></i></div>
        <p>Your cart is empty</p>
        <a href="products.html" class="btn btn-outline" style="margin-top:16px">Browse Products</a>
      </div>`;
  } else {
    itemsEl.innerHTML = state.cart.map(item => `
      <div class="cart-item">
        <div class="cart-item-img">${item.image ? `<img src="${item.image}" alt="${item.name}" style="width:100%;height:100%;object-fit:cover;border-radius:8px">` : '<i class="fas fa-leaf" style="font-size:28px;color:var(--green-500)"></i>'}</div>
        <div class="cart-item-details">
          <div class="cart-item-name">${item.name}</div>
          <div class="cart-item-price">৳${(item.price * item.quantity).toLocaleString()}</div>
          <div class="cart-qty">
            <button class="qty-btn" onclick="updateQty(${item.id}, -1)">−</button>
            <span class="qty-num">${item.quantity}</span>
            <button class="qty-btn" onclick="updateQty(${item.id}, 1)">+</button>
          </div>
        </div>
        <button class="cart-item-remove" onclick="removeFromCart(${item.id})"><i class="fas fa-times"></i></button>
      </div>`).join('');
  }

  const subtotal = getCartTotal();
  const shipping = subtotal >= 3000 ? 0 : 120;
  const total = subtotal + shipping;

  if (subtotalEl) subtotalEl.textContent = `৳${subtotal.toLocaleString()}`;
  if (shippingEl) shippingEl.textContent = shipping === 0 ? 'Free' : `৳${shipping}`;
  if (totalEl) totalEl.textContent = `৳${total.toLocaleString()}`;
  if (freeNote) freeNote.style.display = subtotal < 3000 && subtotal > 0 ? 'block' : 'none';
}

/* ===== WISHLIST ===== */
function toggleWishlist(product) {
  if (!state.user) { openAuthModal(); return; }
  const idx = state.wishlist.findIndex(i => i.id === product.id);
  if (idx > -1) {
    state.wishlist.splice(idx, 1);
    toast('Removed from wishlist', 'info');
  } else {
    state.wishlist.push(product);
    toast('Added to wishlist <i class="fas fa-heart"></i>', 'success');
  }
  saveWishlist();
  updateNavUI();
  updateWishlistButtons();
}

function isWishlisted(id) { return state.wishlist.some(i => i.id === id); }

function updateWishlistButtons() {
  document.querySelectorAll('[data-wish-id]').forEach(btn => {
    const id = parseInt(btn.dataset.wishId);
    btn.classList.toggle('active', isWishlisted(id));
    btn.innerHTML = isWishlisted(id) ? '<i class="fas fa-heart"></i>' : '<i class="far fa-heart"></i>';
  });
}

/* ===== AUTH MODAL ===== */
function openAuthModal(mode = 'login') {
  const overlay = document.getElementById('auth-modal');
  if (!overlay) return;
  overlay.classList.add('open');
  document.body.style.overflow = 'hidden';
  switchAuthMode(mode);
}

function closeAuthModal() {
  document.getElementById('auth-modal')?.classList.remove('open');
  document.body.style.overflow = '';
}

function switchAuthMode(mode) {
  const loginForm = document.getElementById('login-form');
  const registerForm = document.getElementById('register-form');
  const modalTitle = document.getElementById('auth-modal-title');
  const modalSub = document.getElementById('auth-modal-sub');

  if (mode === 'login') {
    if (loginForm) loginForm.style.display = 'block';
    if (registerForm) registerForm.style.display = 'none';
    if (modalTitle) modalTitle.textContent = 'Welcome back';
    if (modalSub) modalSub.textContent = 'Sign in to your account';
  } else {
    if (loginForm) loginForm.style.display = 'none';
    if (registerForm) registerForm.style.display = 'block';
    if (modalTitle) modalTitle.textContent = 'Create account';
    if (modalSub) modalSub.textContent = 'Join VAVH.Studio today';
  }
}

async function handleLogin(e) {
  e.preventDefault();
  const email = document.getElementById('login-email').value;
  const password = document.getElementById('login-password').value;
  const btn = e.target.querySelector('button[type="submit"]');
  btn.textContent = 'Signing in...';
  btn.disabled = true;
  try {
    const data = await apiCall('/auth/login', { method: 'POST', body: JSON.stringify({ email, password }) });
    state.user = data.user;
    state.token = data.token;
    localStorage.setItem('vavh_user', JSON.stringify(data.user));
    localStorage.setItem('vavh_token', data.token);
    closeAuthModal();
    updateNavUI();
    toast(`Welcome back, ${data.user.name}! 👋`, 'success');
    if (data.user.role === 'admin') {
      setTimeout(() => { if (confirm('Go to Admin Panel?')) window.location.href = 'admin.html'; }, 500);
    }
  } catch (err) {
    toast(err.message, 'error');
  } finally {
    btn.textContent = 'Sign In';
    btn.disabled = false;
  }
}

async function handleRegister(e) {
  e.preventDefault();
  const name = document.getElementById('reg-name').value;
  const email = document.getElementById('reg-email').value;
  const password = document.getElementById('reg-password').value;
  const btn = e.target.querySelector('button[type="submit"]');
  btn.textContent = 'Creating account...';
  btn.disabled = true;
  try {
    const data = await apiCall('/auth/register', { method: 'POST', body: JSON.stringify({ name, email, password }) });
    state.user = data.user;
    state.token = data.token;
    localStorage.setItem('vavh_user', JSON.stringify(data.user));
    localStorage.setItem('vavh_token', data.token);
    closeAuthModal();
    updateNavUI();
    toast(`Account created! Welcome, ${data.user.name} 🎉`, 'success');
  } catch (err) {
    toast(err.message, 'error');
  } finally {
    btn.textContent = 'Create Account';
    btn.disabled = false;
  }
}

function logout() {
  state.user = null;
  state.token = null;
  localStorage.removeItem('vavh_user');
  localStorage.removeItem('vavh_token');
  updateNavUI();
  toast('Logged out successfully', 'info');
  window.location.href = 'index.html';
}

/* ===== SCROLL REVEAL ===== */
function initScrollReveal() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  document.querySelectorAll('.reveal, .reveal-left, .reveal-right').forEach(el => observer.observe(el));
}

/* ===== PARALLAX ===== */
function initParallax() {
  const parallaxEls = document.querySelectorAll('[data-parallax]');
  if (!parallaxEls.length) return;
  window.addEventListener('scroll', () => {
    const scrollY = window.scrollY;
    parallaxEls.forEach(el => {
      const speed = parseFloat(el.dataset.parallax) || 0.3;
      el.style.transform = `translateY(${scrollY * speed}px)`;
    });
  }, { passive: true });
}

/* ===== PRODUCT CARD BUILDER ===== */
function buildProductCard(product) {
  const discount = product.original_price
    ? Math.round((1 - product.price / product.original_price) * 100)
    : null;
  const stars = '★'.repeat(Math.round(product.rating || 4)) + '☆'.repeat(5 - Math.round(product.rating || 4));
  const wishlisted = isWishlisted(product.id);
  const imgEmojis = { 1: '<i class="fas fa-image"></i>', 2: '<i class="fas fa-chair"></i>', 3: '<i class="fas fa-leaf"></i>', 4: '<i class="fas fa-seedling"></i>' };
  const emoji = imgEmojis[product.category_id] || '<i class="fas fa-leaf"></i>';

  return `
    <div class="product-card reveal" onclick="goToProduct('${product.slug}')">
      <div class="product-img-wrap">
        ${product.image && product.image !== 'mirror1.jpg' && !product.image.includes('.jpg')
          ? `<img src="/uploads/${product.image}" alt="${product.name}" loading="lazy">`
          : `<div class="product-img-placeholder">${emoji}</div>`}
        ${discount ? `<div class="product-badge sale">-${discount}%</div>` : (product.is_featured ? `<div class="product-badge">Featured</div>` : '')}
        <button class="wishlist-btn ${wishlisted ? 'active' : ''}" 
          data-wish-id="${product.id}"
          onclick="event.stopPropagation(); toggleWishlist({id:${product.id}, name:'${product.name.replace(/'/g,"\\'")}', price:${product.price}, category_id:${product.category_id}})"
          title="Add to wishlist">${wishlisted ? '<i class="fas fa-heart"></i>' : '<i class="far fa-heart"></i>'}</button>
      </div>
      <div class="product-info">
        <div class="product-category">${product.category_name || 'Home Décor'}</div>
        <div class="product-name">${product.name}</div>
        <div class="product-rating">
          <span class="stars">${stars}</span>
          <span class="count">(${product.review_count || 0})</span>
        </div>
        <div class="product-price-row">
          <div>
            <div class="product-price">৳${Number(product.price).toLocaleString()}</div>
            ${product.original_price ? `<div class="product-price-original">৳${Number(product.original_price).toLocaleString()}</div>` : ''}
          </div>
            <button class="add-cart-btn" title="Add to Cart"
            onclick="event.stopPropagation(); addToCart({id:${product.id}, name:'${product.name.replace(/'/g,"\\'")}', price:${product.price}, category_id:${product.category_id}})">+</button>
        </div>
      </div>
    </div>`;
}

function goToProduct(slug) {
  window.location.href = `product.html?slug=${slug}`;
}

/* ===== CHECKOUT ===== */
async function placeOrder(shippingAddress, notes) {
  if (!state.user) { openAuthModal(); return; }
  if (!state.cart.length) { toast('Your cart is empty', 'error'); return; }
  try {
    const items = state.cart.map(i => ({
      product_id: i.id, name: i.name, price: i.price,
      quantity: i.quantity, image: i.image || null
    }));
    const data = await apiCall('/orders', {
      method: 'POST',
      body: JSON.stringify({ items, shipping_address: shippingAddress, payment_method: 'cod', notes })
    });
    state.cart = [];
    saveCart();
    updateNavUI();
    renderCart();
    closeCart();
    toast(`Order placed! #${data.order_number} 🎉`, 'success', 6000);
    return data;
  } catch (err) {
    toast(err.message, 'error');
  }
}

/* ===== ACTIVE NAV ===== */
function setActiveNav() {
  const page = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a').forEach(a => {
    const href = a.getAttribute('href');
    if (href === page || (page === '' && href === 'index.html') || (page === 'index.html' && href === 'index.html')) {
      a.classList.add('active');
    }
  });
}

/* ===== INIT ===== */
document.addEventListener('DOMContentLoaded', () => {
  initNavbar();
  initScrollReveal();
  initParallax();
  setActiveNav();

  // Cart events
  document.getElementById('cart-overlay')?.addEventListener('click', closeCart);
  document.getElementById('cart-close-btn')?.addEventListener('click', closeCart);
  document.getElementById('nav-cart-btn')?.addEventListener('click', openCart);

  // Auth events
  document.getElementById('nav-login-btn')?.addEventListener('click', () => openAuthModal('login'));
  document.getElementById('auth-modal-overlay')?.addEventListener('click', (e) => {
    if (e.target === e.currentTarget) closeAuthModal();
  });
  document.getElementById('auth-close')?.addEventListener('click', closeAuthModal);
  document.getElementById('login-form')?.addEventListener('submit', handleLogin);
  document.getElementById('register-form')?.addEventListener('submit', handleRegister);
  document.getElementById('switch-to-register')?.addEventListener('click', () => switchAuthMode('register'));
  document.getElementById('switch-to-login')?.addEventListener('click', () => switchAuthMode('login'));

  // User menu
  document.getElementById('nav-user-btn')?.addEventListener('click', () => {
    if (state.user?.role === 'admin') {
      window.location.href = 'admin.html';
    } else {
      const menu = document.getElementById('user-dropdown');
      if (menu) menu.classList.toggle('open');
    }
  });
  document.getElementById('logout-btn')?.addEventListener('click', logout);

  // Wishlist page link
  document.getElementById('nav-wish-btn')?.addEventListener('click', () => {
    if (!state.user) { openAuthModal(); return; }
    window.location.href = 'wishlist.html';
  });

  // Checkout button
  document.getElementById('checkout-btn')?.addEventListener('click', () => {
    if (!state.user) { closeCart(); openAuthModal(); return; }
    closeCart();
    const addr = prompt('Enter your delivery address:');
    if (addr) placeOrder({ address: addr }, '');
  });

  renderCart();
  updateWishlistButtons();
});
