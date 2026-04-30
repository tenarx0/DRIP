const Nav = (function () {

  function cartSVG() {
    return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M2.25 3h1.386c.51 0 .955.343 1.087.835l.383 1.437M7.5 14.25a3 3 0 0 0-3 3h15.75m-12.75-3h11.218c1.121-1.684 2.532-3.563 2.532-5.25a4.5 4.5 0 0 0-9 0c0 1.687 1.41 3.566 2.532 5.25H7.5zm-2.25-2.25 1.5-5.5"/></svg>`;
  }

  function searchSVG() {
    return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><circle cx="11" cy="11" r="8"/><path stroke-linecap="round" d="m21 21-4.35-4.35"/></svg>`;
  }

  function heartSVG() {
    return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z"/></svg>`;
  }

  function userSVG() {
    return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M15.75 6a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0zM4.501 20.118a7.5 7.5 0 0 1 14.998 0A17.933 17.933 0 0 1 12 21.75c-2.676 0-5.216-.584-7.499-1.632z"/></svg>`;
  }

  function render() {
    const session = Store.Auth.current();
    const cartCount = Store.Cart.count();
    const wishCount = Store.Wishlist.all().length;

    const actionsHTML = session
      ? `<div class="nav-user-wrap" id="nav-user-wrap">
           <div class="user-avatar-btn" id="user-avatar-btn" title="${session.name}">${session.avatar}</div>
           <div class="user-dropdown" id="user-dropdown" style="display:none;">
             <div class="user-dropdown-header">
               <div class="user-dropdown-name">${session.name}</div>
               <div class="user-dropdown-email">${session.email}</div>
             </div>
             ${session.role === "admin" ? `<div class="dropdown-item" data-nav="dashboard"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/></svg> Dashboard</div>` : ""}
             <div class="dropdown-item" data-nav="account"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M15.75 6a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0zM4.501 20.118a7.5 7.5 0 0 1 14.998 0"/></svg> My Account</div>
             <div class="dropdown-divider"></div>
             <div class="dropdown-item danger" id="nav-logout"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M15.75 9V5.25A2.25 2.25 0 0 0 13.5 3h-6a2.25 2.25 0 0 0-2.25 2.25v13.5A2.25 2.25 0 0 0 7.5 21h6a2.25 2.25 0 0 0 2.25-2.25V15m3 0 3-3m0 0-3-3m3 3H9"/></svg> Sign Out</div>
           </div>
         </div>`
      : `<button class="btn btn-sm btn-outline" data-nav="auth">Sign In</button>`;

    document.getElementById("app-nav").innerHTML = `
      <nav class="nav">
        <div class="nav-inner">
          <div class="nav-logo" data-nav="home">DRIP</div>
          <div class="nav-links">
            <div class="nav-link" data-nav="home">Home</div>
            <div class="nav-link" data-nav="shop">Shop</div>
            <div class="nav-link" data-nav="shop" data-cat="tops">Tops</div>
            <div class="nav-link" data-nav="shop" data-cat="bottoms">Bottoms</div>
            <div class="nav-link" data-nav="shop" data-cat="outerwear">Outerwear</div>
            <div class="nav-link" data-nav="shop" data-cat="dresses">Dresses</div>
          </div>
          <div class="nav-actions">
            <div class="nav-icon-btn" id="nav-search-btn" title="Search">${searchSVG()}</div>
            <div class="nav-icon-btn" data-nav="wishlist" title="Wishlist">
              ${heartSVG()}
              ${wishCount > 0 ? `<span class="cart-badge">${wishCount}</span>` : ""}
            </div>
            <div class="nav-icon-btn" id="nav-cart-btn" title="Cart">
              ${cartSVG()}
              <span class="cart-badge" id="cart-badge" style="${cartCount === 0 ? "display:none" : ""}">${cartCount}</span>
            </div>
            ${actionsHTML}
            <div class="nav-hamburger" id="nav-hamburger">
              <div class="hamburger-line"></div>
              <div class="hamburger-line"></div>
              <div class="hamburger-line"></div>
            </div>
          </div>
        </div>
      </nav>
      <div class="mobile-menu" id="mobile-menu">
        <div class="nav-link" data-nav="home">Home</div>
        <div class="nav-link" data-nav="shop">All Products</div>
        <div class="nav-link" data-nav="shop" data-cat="tops">Tops</div>
        <div class="nav-link" data-nav="shop" data-cat="bottoms">Bottoms</div>
        <div class="nav-link" data-nav="shop" data-cat="outerwear">Outerwear</div>
        <div class="nav-link" data-nav="shop" data-cat="dresses">Dresses</div>
        ${session ? `<div class="nav-link" data-nav="account">My Account</div>` : `<div class="nav-link" data-nav="auth">Sign In</div>`}
      </div>
    `;

    bindEvents();
  }

  function bindEvents() {
    document.querySelectorAll("[data-nav]").forEach(el => {
      el.addEventListener("click", function (e) {
        e.stopPropagation();
        const page = this.dataset.nav;
        const cat = this.dataset.cat || null;
        closeDropdown();
        closeMobileMenu();
        Router.go(page, cat ? { category: cat } : undefined);
      });
    });

    const cartBtn = document.getElementById("nav-cart-btn");
    if (cartBtn) cartBtn.addEventListener("click", () => CartDrawer.open());

    const searchBtn = document.getElementById("nav-search-btn");
    if (searchBtn) searchBtn.addEventListener("click", () => SearchOverlay.open());

    const avatarBtn = document.getElementById("user-avatar-btn");
    if (avatarBtn) {
      avatarBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        const dd = document.getElementById("user-dropdown");
        if (dd) dd.style.display = dd.style.display === "none" ? "block" : "none";
      });
    }

    const logoutBtn = document.getElementById("nav-logout");
    if (logoutBtn) {
      logoutBtn.addEventListener("click", () => {
        Store.Auth.logout();
        Store.Cart.clear();
        Toast.show("You have been signed out.", "success");
        Router.go("home");
      });
    }

    const hamburger = document.getElementById("nav-hamburger");
    if (hamburger) {
      hamburger.addEventListener("click", toggleMobileMenu);
    }

    document.addEventListener("click", () => closeDropdown());
  }

  function closeDropdown() {
    const dd = document.getElementById("user-dropdown");
    if (dd) dd.style.display = "none";
  }

  function closeMobileMenu() {
    const menu = document.getElementById("mobile-menu");
    const ham = document.getElementById("nav-hamburger");
    if (menu) menu.classList.remove("open");
    if (ham) ham.classList.remove("open");
  }

  function toggleMobileMenu() {
    const menu = document.getElementById("mobile-menu");
    const ham = document.getElementById("nav-hamburger");
    if (menu) menu.classList.toggle("open");
    if (ham) ham.classList.toggle("open");
  }

  function updateCartBadge() {
    const badge = document.getElementById("cart-badge");
    const count = Store.Cart.count();
    if (!badge) return;
    badge.textContent = count;
    badge.style.display = count === 0 ? "none" : "flex";
    badge.classList.remove("bump");
    void badge.offsetWidth;
    badge.classList.add("bump");
  }

  function setActiveLink(page) {
    document.querySelectorAll(".nav-link, .mobile-menu .nav-link").forEach(el => {
      el.classList.toggle("active", el.dataset.nav === page);
    });
  }

  return { render, updateCartBadge, setActiveLink };

})();
