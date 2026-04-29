/* ============================================
   VAVH.STUDIO — Shared Components Injector
   ============================================ */

function injectSharedComponents() {
  // ===== NAVBAR =====
  const navHTML = `
  <nav class="navbar" id="navbar" data-transparent="true">
    <a href="index.html" class="nav-logo">VAVH<span>.</span>Studio</a>
    <ul class="nav-links">
      <li><a href="index.html">Home</a></li>
      <li><a href="products.html">Products</a></li>
      <li><a href="services.html">Services</a></li>
      <li><a href="index.html#about">About</a></li>
    </ul>
    <div class="nav-actions">
      <button class="nav-icon-btn" id="nav-wish-btn" title="Wishlist" aria-label="Wishlist">
        <i class="far fa-heart"></i>
        <span class="nav-badge" id="wish-badge" style="display:none">0</span>
      </button>
      <button class="nav-icon-btn" id="nav-cart-btn" title="Cart" aria-label="Cart">
        <i class="fas fa-shopping-cart"></i>
        <span class="nav-badge" id="cart-badge" style="display:none">0</span>
      </button>
      <button class="nav-icon-btn" id="nav-login-btn" title="Login" aria-label="Login" style="font-size:18px"><i class="fas fa-user"></i></button>
      <button class="nav-icon-btn" id="nav-user-btn" title="Profile" aria-label="Profile" style="display:none;background:var(--green-50);border-radius:50%"></button>
      <button class="hamburger" id="hamburger" aria-label="Menu">
        <span></span><span></span><span></span>
      </button>
    </div>
  </nav>

  <!-- Mobile Nav -->
  <div class="mobile-nav" id="mobile-nav">
  <button class="mobile-nav-close" id="mobile-nav-close"><i class="fas fa-times"></i></button>
    <a href="index.html">Home</a>
    <a href="products.html">Products</a>
    <a href="services.html">Services</a>
    <a href="index.html#about">About</a>
    <div style="display:flex;gap:16px;margin-top:16px">
      <button class="btn btn-outline" onclick="document.getElementById('mobile-nav').classList.remove('open'); openAuthModal('login')">Sign In</button>
      <button class="btn btn-primary" onclick="document.getElementById('mobile-nav').classList.remove('open'); openAuthModal('register')">Register</button>
    </div>
  </div>`;

  // ===== CART SIDEBAR =====
  const cartHTML = `
  <div class="cart-overlay" id="cart-overlay"></div>
  <div class="cart-sidebar" id="cart-sidebar">
    <div class="cart-header">
      <h3>Your Cart</h3>
      <button class="cart-close" id="cart-close-btn"><i class="fas fa-times"></i></button>
    </div>
    <div class="cart-items" id="cart-items"></div>
    <div class="cart-footer">
      <div class="cart-subtotal">
        <span>Subtotal</span>
        <span id="cart-subtotal-amount">৳0</span>
      </div>
      <div class="cart-shipping">
        <span>Shipping</span>
        <span id="cart-shipping-amount">৳120</span>
      </div>
      <div class="cart-total">
        <span class="cart-total-label">Total</span>
        <span class="cart-total-amount" id="cart-total-amount">৳0</span>
      </div>
      <p class="free-shipping-note" id="free-shipping-note" style="display:none">
        <i class="fas fa-gift" style="margin-right:6px"></i> Add ৳<span id="free-shipping-remaining"></span> more for free shipping!
      </p>
      <button class="btn btn-primary" style="width:100%;justify-content:center" id="checkout-btn">
        Checkout — Cash on Delivery
      </button>
      <button class="btn btn-ghost" style="width:100%;justify-content:center;margin-top:8px" onclick="closeCart()">
        Continue Shopping
      </button>
    </div>
  </div>`;

  // ===== AUTH MODAL =====
  const authHTML = `
  <div class="modal-overlay" id="auth-modal">
    <div class="modal" role="dialog" aria-modal="true">
      <button class="modal-close" id="auth-close"><i class="fas fa-times"></i></button>
      <div class="modal-logo"><span>VAVH<em>.</em>Studio</span></div>
      <h2 id="auth-modal-title">Welcome back</h2>
      <p class="modal-subtitle" id="auth-modal-sub">Sign in to your account</p>

      <!-- Login Form -->
      <form id="login-form">
        <div class="form-group">
          <label>Email Address</label>
          <input type="email" id="login-email" placeholder="you@example.com" required autocomplete="email">
        </div>
        <div class="form-group">
          <label>Password</label>
          <input type="password" id="login-password" placeholder="••••••••" required autocomplete="current-password">
        </div>
        <button type="submit" class="btn btn-primary" style="width:100%;justify-content:center;margin-top:8px">Sign In</button>
      </form>

      <!-- Register Form -->
      <form id="register-form" style="display:none">
        <div class="form-group">
          <label>Full Name</label>
          <input type="text" id="reg-name" placeholder="Your name" required autocomplete="name">
        </div>
        <div class="form-group">
          <label>Email Address</label>
          <input type="email" id="reg-email" placeholder="you@example.com" required autocomplete="email">
        </div>
        <div class="form-group">
          <label>Password</label>
          <input type="password" id="reg-password" placeholder="At least 6 characters" required autocomplete="new-password" minlength="6">
        </div>
        <button type="submit" class="btn btn-primary" style="width:100%;justify-content:center;margin-top:8px">Create Account</button>
      </form>

      <div class="modal-switch" id="login-switch">
        Don't have an account? <a id="switch-to-register">Sign up</a>
      </div>
      <div class="modal-switch" id="register-switch" style="display:none">
        Already have an account? <a id="switch-to-login">Sign in</a>
      </div>
    </div>
  </div>`;

  // ===== FOOTER =====
  const footerHTML = `
  <footer>
    <div class="footer-inner">
      <div class="footer-grid">
        <div>
          <span class="footer-logo">VAVH<span>.</span>Studio</span>
          <p class="footer-about">Curating premium home décor and architectural design services for discerning spaces in Bangladesh. Where luxury meets everyday living.</p>
          <div class="footer-social">
            <a href="#" title="Facebook" aria-label="Facebook">f</a>
            <a href="#" title="Instagram" aria-label="Instagram">ig</a>
            <a href="#" title="WhatsApp" aria-label="WhatsApp">w</a>
            <a href="#" title="Pinterest" aria-label="Pinterest">p</a>
          </div>
        </div>
        <div>
          <div class="footer-heading">Shop</div>
          <ul class="footer-links">
            <li><a href="products.html?category=mirrors">Mirrors</a></li>
            <li><a href="products.html?category=wooden-furniture">Wooden Furniture</a></li>
            <li><a href="products.html?category=3d-planters">3D Planters</a></li>
            <li><a href="products.html?category=planter-pots">Planter Pots</a></li>
          </ul>
        </div>
        <div>
          <div class="footer-heading">Company</div>
          <ul class="footer-links">
            <li><a href="services.html">Services</a></li>
            <li><a href="index.html#about">About Us</a></li>
            <li><a href="#">Privacy Policy</a></li>
            <li><a href="#">Return Policy</a></li>
          </ul>
        </div>
        <div class="footer-contact">
          <div class="footer-heading">Contact</div>
          <p><span class="icon"><i class="fas fa-map-marker-alt"></i></span> Gulshan, Dhaka, Bangladesh</p>
          <p><span class="icon"><i class="fas fa-phone"></i></span> +880 1700-000000</p>
          <p><span class="icon"><i class="fas fa-envelope"></i></span> hello@vavh.studio</p>
          <p><span class="icon"><i class="fas fa-clock"></i></span> Sun–Thu, 10AM – 8PM</p>
        </div>
      </div>
      <div class="footer-bottom">
        <span>© 2024 VAVH.Studio. All rights reserved.</span>
        <span>Made with <i class="fas fa-heart" style="color:#e84c4c;margin:0 6px"></i> in Bangladesh</span>
      </div>
    </div>
  </footer>`;

  // Inject into body
  document.body.insertAdjacentHTML('afterbegin', navHTML);
  document.body.insertAdjacentHTML('beforeend', cartHTML + authHTML + footerHTML);

  // Wire up mode switch
  document.getElementById('switch-to-register')?.addEventListener('click', () => {
    document.getElementById('login-form').style.display = 'none';
    document.getElementById('register-form').style.display = 'block';
    document.getElementById('auth-modal-title').textContent = 'Create account';
    document.getElementById('auth-modal-sub').textContent = 'Join VAVH.Studio today';
    document.getElementById('login-switch').style.display = 'none';
    document.getElementById('register-switch').style.display = 'block';
  });
  document.getElementById('switch-to-login')?.addEventListener('click', () => {
    document.getElementById('register-form').style.display = 'none';
    document.getElementById('login-form').style.display = 'block';
    document.getElementById('auth-modal-title').textContent = 'Welcome back';
    document.getElementById('auth-modal-sub').textContent = 'Sign in to your account';
    document.getElementById('login-switch').style.display = 'block';
    document.getElementById('register-switch').style.display = 'none';
  });

  // Admin shortcut: Ctrl+Shift+A opens the admin panel (ignore when typing)
  function registerAdminShortcut() {
    document.addEventListener('keydown', function (e) {
      if (e.ctrlKey && e.shiftKey && (e.key === 'A' || e.key === 'a')) {
        const active = document.activeElement;
        const tag = active && active.tagName ? active.tagName.toLowerCase() : null;
        if (tag === 'input' || tag === 'textarea' || active?.isContentEditable) return;
        e.preventDefault();
        window.location.href = 'admin.html';
      }
    });
  }
  registerAdminShortcut();
}

// Auto-inject when DOM is ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', injectSharedComponents);
} else {
  injectSharedComponents();
}
