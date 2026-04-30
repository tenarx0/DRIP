const AuthPage = (function () {

  function render(mode = "login") {
    document.getElementById("page-auth").innerHTML = `
      <div class="auth-page">
        <div class="auth-card">
          <div class="auth-logo">DRIP</div>
          <p class="auth-tagline">${mode === "login" ? "Welcome back. Sign in to your account." : "Create your account and start shopping."}</p>
          <div id="auth-form-wrap"></div>
          <p class="auth-switch" id="auth-switch">
            ${mode === "login"
              ? `Don't have an account? <span id="switch-mode">Create one</span>`
              : `Already have an account? <span id="switch-mode">Sign in</span>`}
          </p>
          <div style="margin-top:20px;padding:14px;background:var(--off-white);border-radius:var(--radius-sm);font-size:0.8rem;color:var(--text-light);line-height:1.7;">
            <strong style="color:var(--text);">Demo credentials</strong><br/>
            Admin: admin@drip.com / admin123<br/>
            Customer: user@drip.com / user123
          </div>
        </div>
      </div>
    `;

    renderForm(mode);

    document.getElementById("switch-mode")?.addEventListener("click", () => {
      render(mode === "login" ? "register" : "login");
    });
  }

  function renderForm(mode) {
    const wrap = document.getElementById("auth-form-wrap");
    if (!wrap) return;

    if (mode === "login") {
      wrap.innerHTML = `
        <div class="auth-form">
          <div class="form-group">
            <label class="form-label">Email</label>
            <input class="form-input" id="auth-email" type="email" placeholder="you@example.com" />
          </div>
          <div class="form-group">
            <label class="form-label">Password</label>
            <input class="form-input" id="auth-password" type="password" placeholder="Your password" />
            <div class="form-error" id="auth-error" style="display:none;"></div>
          </div>
          <button class="btn btn-primary btn-full" id="auth-submit-btn">Sign In</button>
        </div>
      `;
    } else {
      wrap.innerHTML = `
        <div class="auth-form">
          <div class="form-group">
            <label class="form-label">Full Name</label>
            <input class="form-input" id="auth-name" type="text" placeholder="Your full name" />
          </div>
          <div class="form-group">
            <label class="form-label">Email</label>
            <input class="form-input" id="auth-email" type="email" placeholder="you@example.com" />
          </div>
          <div class="form-group">
            <label class="form-label">Password</label>
            <input class="form-input" id="auth-password" type="password" placeholder="At least 6 characters" />
            <div class="form-error" id="auth-error" style="display:none;"></div>
          </div>
          <button class="btn btn-primary btn-full" id="auth-submit-btn">Create Account</button>
        </div>
      `;
    }

    document.getElementById("auth-submit-btn")?.addEventListener("click", () => {
      const email = document.getElementById("auth-email")?.value.trim();
      const password = document.getElementById("auth-password")?.value.trim();
      const errorEl = document.getElementById("auth-error");

      if (mode === "login") {
        if (!email || !password) {
          showError("Please fill in all fields.");
          return;
        }
        const result = Store.Auth.login(email, password);
        if (!result.ok) { showError(result.message); return; }
        Nav.render();
        Toast.show(`Welcome back, ${result.user.name}!`, "success");
        Router.go(result.user.role === "admin" ? "dashboard" : "home");
      } else {
        const name = document.getElementById("auth-name")?.value.trim();
        if (!name || !email || !password) { showError("Please fill in all fields."); return; }
        if (password.length < 6) { showError("Password must be at least 6 characters."); return; }
        const result = Store.Auth.register(name, email, password);
        if (!result.ok) { showError(result.message); return; }
        Nav.render();
        Toast.show(`Welcome to DRIP, ${result.user.name}!`, "success");
        Router.go("home");
      }
    });

    document.querySelectorAll(".form-input").forEach(input => {
      input.addEventListener("keydown", (e) => {
        if (e.key === "Enter") document.getElementById("auth-submit-btn")?.click();
      });
    });
  }

  function showError(msg) {
    const el = document.getElementById("auth-error");
    if (el) { el.textContent = msg; el.style.display = "block"; }
  }

  return { render };
})();


const CartPage = (function () {

  function render() {
    const items = Store.Cart.all();
    const el = document.getElementById("page-cart");

    if (!items.length) {
      el.innerHTML = `
        <div class="container" style="padding-top:48px;padding-bottom:80px;">
          <h1 style="font-family:var(--font-display);font-size:2rem;font-weight:400;margin-bottom:40px;">Your Cart</h1>
          <div class="empty-state">
            <div class="empty-state-icon">🛍</div>
            <h3>Your cart is empty</h3>
            <p>Looks like you haven't added anything yet.</p>
            <button class="btn btn-primary" data-nav="shop">Start Shopping</button>
          </div>
        </div>
      `;
      el.querySelector("[data-nav]")?.addEventListener("click", () => Router.go("shop"));
      return;
    }

    const subtotal = Store.Cart.total();

    el.innerHTML = `
      <div class="container" style="padding-top:48px;padding-bottom:80px;">
        <h1 style="font-family:var(--font-display);font-size:2rem;font-weight:400;margin-bottom:40px;">Your Cart</h1>
        <div style="display:grid;grid-template-columns:1fr 380px;gap:48px;align-items:start;">
          <div id="cart-items-list"></div>
          <div style="background:var(--off-white);border-radius:var(--radius-lg);padding:28px;position:sticky;top:calc(var(--nav-h) + 24px);">
            <h3 style="font-family:var(--font-display);font-size:1.25rem;font-weight:400;margin-bottom:20px;">Order Summary</h3>
            <div style="display:flex;flex-direction:column;gap:10px;">
              <div style="display:flex;justify-content:space-between;font-size:0.875rem;color:var(--text-light);"><span>Subtotal (${Store.Cart.count()} items)</span><span>$${subtotal.toFixed(2)}</span></div>
              <div style="display:flex;justify-content:space-between;font-size:0.875rem;color:var(--text-light);"><span>Shipping</span><span style="color:var(--success);">Free</span></div>
              <div style="height:1px;background:var(--border);margin:6px 0;"></div>
              <div style="display:flex;justify-content:space-between;font-weight:700;font-size:1.0625rem;"><span>Total</span><span>$${subtotal.toFixed(2)}</span></div>
            </div>
            <button class="btn btn-primary btn-full" style="margin-top:20px;" id="cart-checkout-btn">Proceed to Checkout</button>
            <button class="btn btn-ghost btn-full btn-sm" style="margin-top:8px;" id="cart-continue-btn">Continue Shopping</button>
            <div style="margin-top:16px;text-align:center;font-size:0.75rem;color:var(--text-light);display:flex;align-items:center;justify-content:center;gap:6px;">
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z"/></svg>
              Secure checkout
            </div>
          </div>
        </div>
      </div>
    `;

    renderItems();

    document.getElementById("cart-checkout-btn")?.addEventListener("click", () => {
      if (!Store.Auth.current()) { Router.go("auth", { mode: "login" }); Toast.show("Please sign in to checkout.", "warning"); return; }
      Router.go("checkout");
    });
    document.getElementById("cart-continue-btn")?.addEventListener("click", () => Router.go("shop"));
  }

  function renderItems() {
    const list = document.getElementById("cart-items-list");
    if (!list) return;
    const items = Store.Cart.all();
    list.innerHTML = items.map(item => `
      <div class="cart-item" data-key="${item.key}" style="padding:20px 0;">
        <img class="cart-item-img" src="${item.image}" alt="${item.name}" style="width:96px;height:120px;" loading="lazy" />
        <div class="cart-item-body">
          <div class="cart-item-name" style="font-size:1rem;">${item.name}</div>
          <div class="cart-item-variant">${item.size} / ${item.color}</div>
          <div class="cart-item-price" style="font-size:1rem;">$${(item.price * item.qty).toFixed(2)}</div>
          <div class="cart-item-actions">
            <div class="qty-control">
              <div class="qty-btn" data-action="dec" data-key="${item.key}">&#8722;</div>
              <div class="qty-val">${item.qty}</div>
              <div class="qty-btn" data-action="inc" data-key="${item.key}">&#43;</div>
            </div>
            <span class="cart-item-remove" data-key="${item.key}">Remove</span>
          </div>
        </div>
      </div>
    `).join("");

    list.querySelectorAll(".qty-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        const item = Store.Cart.all().find(i => i.key === btn.dataset.key);
        if (!item) return;
        Store.Cart.update(btn.dataset.key, item.qty + (btn.dataset.action === "inc" ? 1 : -1));
        Nav.updateCartBadge();
        render();
      });
    });

    list.querySelectorAll(".cart-item-remove").forEach(btn => {
      btn.addEventListener("click", () => {
        Store.Cart.remove(btn.dataset.key);
        Nav.updateCartBadge();
        render();
      });
    });
  }

  return { render };
})();


const WishlistPage = (function () {

  function render() {
    const ids = Store.Wishlist.all();
    const products = DRIP_DATA.PRODUCTS.filter(p => ids.includes(p.id));
    const el = document.getElementById("page-wishlist");

    el.innerHTML = `
      <div class="container" style="padding-top:48px;padding-bottom:80px;">
        <h1 style="font-family:var(--font-display);font-size:2rem;font-weight:400;margin-bottom:40px;">Saved Items</h1>
        ${!products.length
          ? `<div class="empty-state">
               <div class="empty-state-icon">&#9825;</div>
               <h3>Nothing saved yet</h3>
               <p>Tap the heart on any product to save it here.</p>
               <button class="btn btn-primary" id="wl-shop-btn">Browse Products</button>
             </div>`
          : `<div class="grid-4" id="wishlist-grid">${products.map(p => HomePage.productCardHTML(p)).join("")}</div>`}
      </div>
    `;

    document.getElementById("wl-shop-btn")?.addEventListener("click", () => Router.go("shop"));
    const grid = document.getElementById("wishlist-grid");
    if (grid) HomePage.bindProductCards(grid);
  }

  return { render };
})();


const CheckoutPage = (function () {

  function render() {
    const session = Store.Auth.current();
    if (!session) { Router.go("auth", { mode: "login" }); return; }
    const profile = Store.Auth.getProfile();
    const items = Store.Cart.all();
    if (!items.length) { Router.go("cart"); return; }

    const subtotal = Store.Cart.total();
    const addr = profile?.address || {};

    document.getElementById("page-checkout").innerHTML = `
      <div class="container">
        <div style="padding:32px 0 20px;">
          <h1 style="font-family:var(--font-display);font-size:2rem;font-weight:400;">Checkout</h1>
        </div>
        <div class="checkout-layout">
          <div class="checkout-form">
            <div>
              <h2 class="checkout-section-title">Contact Information</h2>
              <div class="form-group">
                <label class="form-label">Email</label>
                <input class="form-input" id="co-email" type="email" value="${session.email}" readonly style="background:var(--off-white);color:var(--text-light);" />
              </div>
            </div>
            <div>
              <h2 class="checkout-section-title">Shipping Address</h2>
              <div class="form-row">
                <div class="form-group">
                  <label class="form-label">First Name</label>
                  <input class="form-input" id="co-fname" type="text" value="${session.name.split(" ")[0] || ""}" />
                </div>
                <div class="form-group">
                  <label class="form-label">Last Name</label>
                  <input class="form-input" id="co-lname" type="text" value="${session.name.split(" ").slice(1).join(" ") || ""}" />
                </div>
              </div>
              <div class="form-group" style="margin-top:16px;">
                <label class="form-label">Address</label>
                <input class="form-input" id="co-address" type="text" value="${addr.line1 || ""}" placeholder="Street address" />
              </div>
              <div class="form-row" style="margin-top:16px;">
                <div class="form-group">
                  <label class="form-label">City</label>
                  <input class="form-input" id="co-city" type="text" value="${addr.city || ""}" />
                </div>
                <div class="form-group">
                  <label class="form-label">State</label>
                  <input class="form-input" id="co-state" type="text" value="${addr.state || ""}" />
                </div>
              </div>
              <div class="form-row" style="margin-top:16px;">
                <div class="form-group">
                  <label class="form-label">ZIP Code</label>
                  <input class="form-input" id="co-zip" type="text" value="${addr.zip || ""}" />
                </div>
                <div class="form-group">
                  <label class="form-label">Country</label>
                  <input class="form-input" id="co-country" type="text" value="United States" readonly style="background:var(--off-white);color:var(--text-light);" />
                </div>
              </div>
            </div>
            <div>
              <h2 class="checkout-section-title">Payment</h2>
              <div class="form-group">
                <label class="form-label">Card Number</label>
                <input class="form-input" id="co-card" type="text" placeholder="1234 5678 9012 3456" maxlength="19" />
              </div>
              <div class="form-row" style="margin-top:16px;">
                <div class="form-group">
                  <label class="form-label">Expiry</label>
                  <input class="form-input" id="co-expiry" type="text" placeholder="MM / YY" maxlength="7" />
                </div>
                <div class="form-group">
                  <label class="form-label">CVC</label>
                  <input class="form-input" id="co-cvc" type="text" placeholder="123" maxlength="4" />
                </div>
              </div>
              <div class="payment-icons" style="margin-top:12px;">
                <div class="payment-icon">VISA</div>
                <div class="payment-icon">MC</div>
                <div class="payment-icon">AMEX</div>
                <div class="payment-icon">PYPL</div>
              </div>
            </div>
            <div class="form-error" id="co-error" style="display:none;font-size:0.875rem;color:var(--error);"></div>
            <button class="btn btn-primary btn-full btn-lg" id="co-place-btn" style="margin-top:8px;">
              Place Order — $${subtotal.toFixed(2)}
            </button>
            <p style="font-size:0.8125rem;color:var(--text-light);text-align:center;margin-top:8px;">
              By placing your order you agree to our Terms of Service and Privacy Policy.
            </p>
          </div>

          <div class="checkout-order-summary">
            <h3 style="font-family:var(--font-display);font-size:1.25rem;font-weight:400;margin-bottom:20px;">Order Summary</h3>
            ${items.map(item => `
              <div class="checkout-item">
                <img class="checkout-item-img" src="${item.image}" alt="${item.name}" loading="lazy" />
                <div style="flex:1;min-width:0;">
                  <div class="checkout-item-name">${item.name}</div>
                  <div class="checkout-item-variant">${item.size} / ${item.color} x${item.qty}</div>
                </div>
                <div class="checkout-item-price">$${(item.price * item.qty).toFixed(2)}</div>
              </div>
            `).join("")}
            <div class="checkout-totals">
              <div class="checkout-total-row"><span>Subtotal</span><span>$${subtotal.toFixed(2)}</span></div>
              <div class="checkout-total-row"><span>Shipping</span><span style="color:var(--success);">Free</span></div>
              <div class="checkout-total-row"><span>Tax</span><span>$0.00</span></div>
              <div class="checkout-total-row grand"><span>Total</span><span>$${subtotal.toFixed(2)}</span></div>
            </div>
          </div>
        </div>
      </div>
    `;

    formatCardInput();
    bindSubmit(session, items, subtotal);
  }

  function formatCardInput() {
    document.getElementById("co-card")?.addEventListener("input", function () {
      let val = this.value.replace(/\D/g, "").slice(0, 16);
      this.value = val.replace(/(.{4})/g, "$1 ").trim();
    });
    document.getElementById("co-expiry")?.addEventListener("input", function () {
      let val = this.value.replace(/\D/g, "").slice(0, 4);
      if (val.length >= 2) val = val.slice(0, 2) + " / " + val.slice(2);
      this.value = val;
    });
  }

  function bindSubmit(session, items, subtotal) {
    document.getElementById("co-place-btn")?.addEventListener("click", () => {
      const fname   = document.getElementById("co-fname")?.value.trim();
      const lname   = document.getElementById("co-lname")?.value.trim();
      const address = document.getElementById("co-address")?.value.trim();
      const city    = document.getElementById("co-city")?.value.trim();
      const state   = document.getElementById("co-state")?.value.trim();
      const zip     = document.getElementById("co-zip")?.value.trim();
      const card    = document.getElementById("co-card")?.value.replace(/\s/g, "");
      const expiry  = document.getElementById("co-expiry")?.value.trim();
      const cvc     = document.getElementById("co-cvc")?.value.trim();
      const errEl   = document.getElementById("co-error");

      if (!fname || !lname || !address || !city || !state || !zip) {
        errEl.textContent = "Please complete your shipping address.";
        errEl.style.display = "block";
        return;
      }
      if (card.length < 13 || !expiry || cvc.length < 3) {
        errEl.textContent = "Please enter valid payment details.";
        errEl.style.display = "block";
        return;
      }

      errEl.style.display = "none";
      const btn = document.getElementById("co-place-btn");
      btn.disabled = true;
      btn.innerHTML = `<span class="loading-spinner"></span> Placing Order...`;

      setTimeout(() => {
        const order = Store.Orders.place(session.id, items, { line1: address, city, state, zip });
        Store.Cart.clear();
        Nav.updateCartBadge();
        showConfirmation(order);
      }, 1800);
    });
  }

  function showConfirmation(order) {
    document.getElementById("page-checkout").innerHTML = `
      <div class="container" style="padding:80px 24px;text-align:center;max-width:560px;margin:0 auto;">
        <div style="width:72px;height:72px;background:#d4edda;border-radius:50%;display:flex;align-items:center;justify-content:center;margin:0 auto 24px;">
          <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="var(--success)" stroke-width="2.5"><path stroke-linecap="round" stroke-linejoin="round" d="M4.5 12.75l6 6 9-13.5"/></svg>
        </div>
        <h1 style="font-family:var(--font-display);font-size:2.25rem;font-weight:400;margin-bottom:12px;">Order Confirmed!</h1>
        <p style="color:var(--text-light);font-size:1.0625rem;margin-bottom:8px;">Thank you for your order.</p>
        <p style="font-weight:600;font-size:1.125rem;margin-bottom:32px;">Order #${order.id}</p>
        <p style="color:var(--text-light);margin-bottom:40px;line-height:1.7;">We'll send a confirmation to your email once your order is shipped. You can track your order status in your account.</p>
        <div style="display:flex;gap:12px;justify-content:center;flex-wrap:wrap;">
          <button class="btn btn-primary" id="conf-orders-btn">View Orders</button>
          <button class="btn btn-outline" id="conf-shop-btn">Continue Shopping</button>
        </div>
      </div>
    `;
    document.getElementById("conf-orders-btn")?.addEventListener("click", () => Router.go("account-orders"));
    document.getElementById("conf-shop-btn")?.addEventListener("click", () => Router.go("shop"));
    Toast.show("Order placed successfully!", "success");
  }

  return { render };
})();
