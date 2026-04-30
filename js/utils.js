const Router = (function () {
  let currentPage = "home";
  let pageState = {};

  const pages = ["home", "shop", "product", "cart", "checkout", "auth", "account", "dashboard", "wishlist", "account-orders"];

  function go(page, state = {}) {
    if (!pages.includes(page)) return;

    pages.forEach(p => {
      const el = document.getElementById(`page-${p}`);
      if (el) el.classList.remove("active");
    });

    const target = document.getElementById(`page-${page}`);
    if (!target) return;

    currentPage = page;
    pageState = state;

    target.classList.add("active");
    window.scrollTo({ top: 0, behavior: "instant" });
    Nav.setActiveLink(page);

    if (page === "home")      HomePage.render();
    if (page === "shop")      ShopPage.render(state);
    if (page === "product")   ProductPage.render(state.productId);
    if (page === "cart")      CartPage.render();
    if (page === "checkout")  CheckoutPage.render();
    if (page === "auth")      AuthPage.render(state.mode || "login");
    if (page === "account")   AccountPage.render("profile");
    if (page === "account-orders") AccountPage.render("orders");
    if (page === "dashboard") DashboardPage.render();
    if (page === "wishlist")  WishlistPage.render();
  }

  function current() {
    return { page: currentPage, state: pageState };
  }

  return { go, current };
})();


const Toast = (function () {
  let container;

  function ensureContainer() {
    if (!container) {
      container = document.createElement("div");
      container.className = "toast-container";
      document.body.appendChild(container);
    }
  }

  function show(message, type = "default", duration = 3000) {
    ensureContainer();
    const icons = {
      success: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M4.5 12.75l6 6 9-13.5"/></svg>`,
      error:   `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12"/></svg>`,
      default: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M11.25 11.25l.041-.02a.75.75 0 011.063.852l-.708 2.836a.75.75 0 001.063.853l.041-.021M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-9-3.75h.008v.008H12V8.25z"/></svg>`
    };
    const el = document.createElement("div");
    el.className = `toast ${type !== "default" ? type : ""}`;
    el.innerHTML = `${icons[type] || icons.default}<span>${message}</span>`;
    container.appendChild(el);
    setTimeout(() => {
      el.style.animation = "toastOut .3s var(--ease) forwards";
      setTimeout(() => el.remove(), 300);
    }, duration);
  }

  return { show };
})();


const SearchOverlay = (function () {
  let overlay;

  function open() {
    if (!overlay) buildOverlay();
    overlay.style.display = "flex";
    setTimeout(() => {
      overlay.querySelector(".search-input").focus();
    }, 50);
  }

  function close() {
    if (overlay) overlay.style.display = "none";
  }

  function buildOverlay() {
    overlay = document.createElement("div");
    overlay.style.cssText = `
      position:fixed;inset:0;z-index:1100;background:rgba(10,10,10,.7);
      display:flex;align-items:flex-start;justify-content:center;
      padding-top:80px;padding-left:24px;padding-right:24px;
    `;

    overlay.innerHTML = `
      <div style="width:100%;max-width:620px;background:var(--white);border-radius:var(--radius-lg);overflow:hidden;box-shadow:var(--shadow-lg);">
        <div style="display:flex;align-items:center;padding:16px 20px;border-bottom:1px solid var(--border);gap:12px;">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--muted)" stroke-width="1.75"><circle cx="11" cy="11" r="8"/><path stroke-linecap="round" d="m21 21-4.35-4.35"/></svg>
          <input class="search-input" placeholder="Search products..." style="flex:1;border:none;outline:none;font-size:1.0625rem;font-family:var(--font-body);color:var(--text);" />
          <svg class="search-close-btn" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--muted)" stroke-width="1.75" style="cursor:pointer;"><path stroke-linecap="round" d="M6 18L18 6M6 6l12 12"/></svg>
        </div>
        <div class="search-results" style="max-height:420px;overflow-y:auto;padding:8px;"></div>
      </div>
    `;

    overlay.querySelector(".search-close-btn").addEventListener("click", close);
    overlay.addEventListener("click", (e) => { if (e.target === overlay) close(); });

    overlay.querySelector(".search-input").addEventListener("input", function () {
      const q = this.value.trim().toLowerCase();
      const results = overlay.querySelector(".search-results");

      if (!q) {
        results.innerHTML = `<div style="padding:20px;text-align:center;color:var(--text-light);font-size:0.875rem;">Start typing to search...</div>`;
        return;
      }

      const matched = DRIP_DATA.PRODUCTS.filter(p =>
        p.name.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q)
      ).slice(0, 6);

      if (!matched.length) {
        results.innerHTML = `<div style="padding:20px;text-align:center;color:var(--text-light);font-size:0.875rem;">No results for "${q}"</div>`;
        return;
      }

      results.innerHTML = matched.map(p => `
        <div class="search-result-item" data-id="${p.id}" style="display:flex;gap:14px;padding:10px;border-radius:var(--radius-sm);cursor:pointer;transition:background .15s;align-items:center;">
          <img src="${p.images[0]}" style="width:52px;height:64px;object-fit:cover;border-radius:var(--radius-sm);background:var(--off-white);" loading="lazy" />
          <div style="flex:1;min-width:0;">
            <div style="font-weight:500;font-size:0.9rem;">${p.name}</div>
            <div style="font-size:0.75rem;color:var(--text-light);text-transform:capitalize;">${p.category}</div>
            <div style="font-weight:600;font-size:0.875rem;margin-top:2px;">$${p.price.toFixed(2)}</div>
          </div>
        </div>
      `).join("");

      results.querySelectorAll(".search-result-item").forEach(el => {
        el.addEventListener("mouseenter", () => el.style.background = "var(--off-white)");
        el.addEventListener("mouseleave", () => el.style.background = "");
        el.addEventListener("click", () => {
          close();
          Router.go("product", { productId: parseInt(el.dataset.id) });
        });
      });
    });

    overlay.querySelector(".search-input").dispatchEvent(new Event("input"));
    document.body.appendChild(overlay);
  }

  return { open, close };
})();


const CartDrawer = (function () {
  let drawer;

  function open() {
    if (!drawer) build();
    refresh();
    drawer.classList.add("open");
    document.body.style.overflow = "hidden";
  }

  function close() {
    if (drawer) drawer.classList.remove("open");
    document.body.style.overflow = "";
  }

  function build() {
    drawer = document.createElement("div");
    drawer.className = "cart-drawer";
    drawer.innerHTML = `
      <div class="cart-overlay"></div>
      <div class="cart-panel">
        <div class="cart-header">
          <h2 class="cart-title">Your Cart</h2>
          <div class="cart-close">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path stroke-linecap="round" d="M6 18L18 6M6 6l12 12"/></svg>
          </div>
        </div>
        <div class="cart-items" id="drawer-items"></div>
        <div class="cart-footer" id="drawer-footer"></div>
      </div>
    `;
    drawer.querySelector(".cart-overlay").addEventListener("click", close);
    drawer.querySelector(".cart-close").addEventListener("click", close);
    document.body.appendChild(drawer);
  }

  function refresh() {
    if (!drawer) return;
    const items = Store.Cart.all();
    const itemsEl = document.getElementById("drawer-items");
    const footerEl = document.getElementById("drawer-footer");

    if (!items.length) {
      itemsEl.innerHTML = `
        <div class="empty-state">
          <div class="empty-state-icon">🛍</div>
          <h3>Your cart is empty</h3>
          <p>Add some pieces you love.</p>
          <button class="btn btn-primary btn-sm" id="drawer-shop-btn">Shop Now</button>
        </div>
      `;
      itemsEl.querySelector("#drawer-shop-btn")?.addEventListener("click", () => { close(); Router.go("shop"); });
      footerEl.innerHTML = "";
      return;
    }

    itemsEl.innerHTML = items.map(item => `
      <div class="cart-item" data-key="${item.key}">
        <img class="cart-item-img" src="${item.image}" alt="${item.name}" loading="lazy" />
        <div class="cart-item-body">
          <div class="cart-item-name">${item.name}</div>
          <div class="cart-item-variant">${item.size} / ${item.color}</div>
          <div class="cart-item-price">$${(item.price * item.qty).toFixed(2)}</div>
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

    itemsEl.querySelectorAll(".qty-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        const item = Store.Cart.all().find(i => i.key === btn.dataset.key);
        if (!item) return;
        const delta = btn.dataset.action === "inc" ? 1 : -1;
        Store.Cart.update(btn.dataset.key, item.qty + delta);
        refresh();
        Nav.updateCartBadge();
      });
    });

    itemsEl.querySelectorAll(".cart-item-remove").forEach(btn => {
      btn.addEventListener("click", () => {
        Store.Cart.remove(btn.dataset.key);
        refresh();
        Nav.updateCartBadge();
      });
    });

    const subtotal = Store.Cart.total();
    footerEl.innerHTML = `
      <div class="cart-summary-row"><span>Subtotal</span><span>$${subtotal.toFixed(2)}</span></div>
      <div class="cart-summary-row"><span>Shipping</span><span>Free</span></div>
      <div class="cart-summary-row total"><span>Total</span><span>$${subtotal.toFixed(2)}</span></div>
      <button class="btn btn-primary btn-full" style="margin-top:16px;" id="drawer-checkout-btn">Proceed to Checkout</button>
      <button class="btn btn-ghost btn-full btn-sm" style="margin-top:8px;" id="drawer-view-cart-btn">View Full Cart</button>
    `;
    footerEl.querySelector("#drawer-checkout-btn").addEventListener("click", () => {
      close();
      if (!Store.Auth.current()) {
        Router.go("auth", { mode: "login" });
        Toast.show("Please sign in to checkout.", "warning");
      } else {
        Router.go("checkout");
      }
    });
    footerEl.querySelector("#drawer-view-cart-btn").addEventListener("click", () => { close(); Router.go("cart"); });
  }

  return { open, close, refresh };
})();
