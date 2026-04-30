const AccountPage = (function () {

  function render(section = "profile") {
    const session = Store.Auth.current();
    if (!session) { Router.go("auth", { mode: "login" }); return; }
    const profile = Store.Auth.getProfile();

    document.getElementById("page-account").innerHTML = `
      <div class="container">
        <div class="account-layout">
          <div class="account-sidebar">
            <div class="account-avatar">${session.avatar}</div>
            <div class="account-name">${session.name}</div>
            <div class="account-email-text">${session.email}</div>
            <nav class="account-nav">
              <div class="account-nav-item ${section === "profile" ? "active" : ""}" data-section="profile">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M15.75 6a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0zM4.501 20.118a7.5 7.5 0 0 1 14.998 0"/></svg>
                Profile
              </div>
              <div class="account-nav-item ${section === "orders" ? "active" : ""}" data-section="orders">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M8.25 6.75h7.5M8.25 12h7.5m-7.5 5.25h7.5M3.75 6.75h.007v.008H3.75V6.75zm.375 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0z"/></svg>
                Orders
              </div>
              <div class="account-nav-item ${section === "wishlist" ? "active" : ""}" data-section="wishlist">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z"/></svg>
                Saved Items
              </div>
              <div class="account-nav-item" id="acc-logout">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M15.75 9V5.25A2.25 2.25 0 0 0 13.5 3h-6a2.25 2.25 0 0 0-2.25 2.25v13.5A2.25 2.25 0 0 0 7.5 21h6a2.25 2.25 0 0 0 2.25-2.25V15m3 0 3-3m0 0-3-3m3 3H9"/></svg>
                Sign Out
              </div>
            </nav>
          </div>
          <div class="account-content" id="account-content"></div>
        </div>
      </div>
    `;

    document.querySelectorAll(".account-nav-item[data-section]").forEach(item => {
      item.addEventListener("click", () => render(item.dataset.section));
    });
    document.getElementById("acc-logout")?.addEventListener("click", () => {
      Store.Auth.logout();
      Store.Cart.clear();
      Nav.render();
      Toast.show("Signed out.", "success");
      Router.go("home");
    });

    renderSection(section, profile, session);
  }

  function renderSection(section, profile, session) {
    const content = document.getElementById("account-content");
    if (!content) return;

    if (section === "profile") {
      const addr = profile?.address || {};
      content.innerHTML = `
        <h2 class="account-section-title">My Profile</h2>
        <div style="display:flex;flex-direction:column;gap:20px;">
          <div class="form-row">
            <div class="form-group">
              <label class="form-label">Full Name</label>
              <input class="form-input" id="prof-name" value="${profile?.name || ""}" />
            </div>
            <div class="form-group">
              <label class="form-label">Email</label>
              <input class="form-input" id="prof-email" value="${profile?.email || ""}" readonly style="background:var(--off-white);color:var(--text-light);" />
            </div>
          </div>
          <div class="form-group">
            <label class="form-label">Phone</label>
            <input class="form-input" id="prof-phone" value="${profile?.phone || ""}" placeholder="+1 (555) 000-0000" />
          </div>
          <h3 style="font-size:1rem;font-weight:600;margin-top:8px;">Default Address</h3>
          <div class="form-group">
            <label class="form-label">Street Address</label>
            <input class="form-input" id="prof-line1" value="${addr.line1 || ""}" />
          </div>
          <div class="form-row">
            <div class="form-group">
              <label class="form-label">City</label>
              <input class="form-input" id="prof-city" value="${addr.city || ""}" />
            </div>
            <div class="form-group">
              <label class="form-label">State</label>
              <input class="form-input" id="prof-state" value="${addr.state || ""}" />
            </div>
          </div>
          <div class="form-row">
            <div class="form-group">
              <label class="form-label">ZIP Code</label>
              <input class="form-input" id="prof-zip" value="${addr.zip || ""}" />
            </div>
            <div class="form-group">
              <label class="form-label">Country</label>
              <input class="form-input" id="prof-country" value="${addr.country || "US"}" />
            </div>
          </div>
          <div>
            <button class="btn btn-primary" id="save-profile-btn">Save Changes</button>
          </div>
        </div>
      `;

      document.getElementById("save-profile-btn")?.addEventListener("click", () => {
        const name   = document.getElementById("prof-name").value.trim();
        const phone  = document.getElementById("prof-phone").value.trim();
        const line1  = document.getElementById("prof-line1").value.trim();
        const city   = document.getElementById("prof-city").value.trim();
        const state  = document.getElementById("prof-state").value.trim();
        const zip    = document.getElementById("prof-zip").value.trim();
        const country = document.getElementById("prof-country").value.trim();
        const result = Store.Auth.updateProfile({ name, phone, address: { line1, city, state, zip, country } });
        if (result.ok) {
          Nav.render();
          Toast.show("Profile updated.", "success");
        }
      });
    }

    if (section === "orders") {
      const orders = Store.Orders.forUser(session.id);
      content.innerHTML = `
        <h2 class="account-section-title">My Orders</h2>
        ${!orders.length
          ? `<div class="empty-state"><div class="empty-state-icon">📦</div><h3>No orders yet</h3><p>Your orders will appear here once you make a purchase.</p><button class="btn btn-primary btn-sm" id="orders-shop-btn">Shop Now</button></div>`
          : orders.map(order => `
            <div class="order-card" data-order-id="${order.id}">
              <div class="order-card-header">
                <div>
                  <div class="order-card-id">${order.id}</div>
                  <div class="order-card-date" style="margin-top:3px;">${order.createdAt}</div>
                </div>
                <div style="display:flex;align-items:center;gap:16px;">
                  <span class="badge badge-${order.status}">${order.status}</span>
                  <div class="order-card-total">$${order.total.toFixed(2)}</div>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="order-chevron" style="transition:transform .2s;"><path stroke-linecap="round" stroke-linejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5"/></svg>
                </div>
              </div>
              <div class="order-card-body">
                ${order.items.map(item => {
                  const product = DRIP_DATA.PRODUCTS.find(p => p.id === item.productId);
                  return `
                    <div class="order-item-row">
                      <img class="order-item-img" src="${product ? product.images[0] : ""}" alt="${item.name}" loading="lazy" />
                      <div class="order-item-info">
                        <div class="order-item-name">${item.name}</div>
                        <div class="order-item-variant">${item.size} / ${item.color} x${item.qty}</div>
                      </div>
                      <div class="order-item-price">$${(item.price * item.qty).toFixed(2)}</div>
                    </div>
                  `;
                }).join("")}
                <div style="margin-top:12px;font-size:0.8125rem;color:var(--text-light);">
                  Ship to: ${order.address.line1}, ${order.address.city}, ${order.address.state} ${order.address.zip}
                </div>
              </div>
            </div>
          `).join("")}
      `;

      document.getElementById("orders-shop-btn")?.addEventListener("click", () => Router.go("shop"));
      document.querySelectorAll(".order-card").forEach(card => {
        card.querySelector(".order-card-header").addEventListener("click", () => {
          card.classList.toggle("expanded");
          const chevron = card.querySelector(".order-chevron");
          if (chevron) chevron.style.transform = card.classList.contains("expanded") ? "rotate(180deg)" : "";
        });
      });
    }

    if (section === "wishlist") {
      const ids = Store.Wishlist.all();
      const products = DRIP_DATA.PRODUCTS.filter(p => ids.includes(p.id));
      content.innerHTML = `
        <h2 class="account-section-title">Saved Items</h2>
        ${!products.length
          ? `<div class="empty-state"><div class="empty-state-icon">&#9825;</div><h3>Nothing saved yet</h3><p>Tap the heart on products to save them here.</p><button class="btn btn-primary btn-sm" id="wl-acc-shop">Browse Products</button></div>`
          : `<div class="grid-4" id="acc-wishlist-grid">${products.map(p => HomePage.productCardHTML(p)).join("")}</div>`}
      `;
      document.getElementById("wl-acc-shop")?.addEventListener("click", () => Router.go("shop"));
      const grid = document.getElementById("acc-wishlist-grid");
      if (grid) HomePage.bindProductCards(grid);
    }
  }

  return { render };
})();


const DashboardPage = (function () {

  function render() {
    const session = Store.Auth.current();
    if (!session || session.role !== "admin") { Router.go("home"); return; }

    const allOrders  = Store.Orders.all();
    const allUsers   = Store.Auth.getAllUsers();
    const products   = DRIP_DATA.PRODUCTS;
    const revenue    = allOrders.filter(o => o.status === "delivered").reduce((s, o) => s + o.total, 0);
    const pending    = allOrders.filter(o => o.status === "processing").length;

    document.getElementById("page-dashboard").innerHTML = `
      <div class="container" style="padding-top:40px;padding-bottom:80px;">
        <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:32px;">
          <div>
            <h1 style="font-family:var(--font-display);font-size:2rem;font-weight:400;">Admin Dashboard</h1>
            <p style="color:var(--text-light);margin-top:4px;">Welcome back, ${session.name}.</p>
          </div>
          <button class="btn btn-outline btn-sm" data-nav="home">Back to Store</button>
        </div>

        <div class="dashboard-grid">
          <div class="stat-card">
            <div class="stat-card-label">Total Revenue</div>
            <div class="stat-card-value">$${revenue.toFixed(0)}</div>
            <div class="stat-card-change up">&#8593; 12.4% vs last month</div>
          </div>
          <div class="stat-card">
            <div class="stat-card-label">Total Orders</div>
            <div class="stat-card-value">${allOrders.length}</div>
            <div class="stat-card-change up">&#8593; 8.1% vs last month</div>
          </div>
          <div class="stat-card">
            <div class="stat-card-label">Customers</div>
            <div class="stat-card-value">${allUsers.length}</div>
            <div class="stat-card-change up">&#8593; 3.6% vs last month</div>
          </div>
          <div class="stat-card">
            <div class="stat-card-label">Pending Orders</div>
            <div class="stat-card-value">${pending}</div>
            <div class="stat-card-change ${pending > 2 ? "down" : "up"}">${pending > 2 ? "&#8593; Needs attention" : "&#8595; Under control"}</div>
          </div>
        </div>

        <div class="admin-tabs">
          <div class="admin-tab active" data-tab="orders">Orders</div>
          <div class="admin-tab" data-tab="products">Products</div>
          <div class="admin-tab" data-tab="customers">Customers</div>
        </div>

        <div class="admin-panel active" id="tab-orders">
          <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:16px;">
            <input type="text" class="form-input" id="orders-search" placeholder="Search orders..." style="max-width:280px;" />
          </div>
          <div style="border:1px solid var(--border);border-radius:var(--radius);overflow:hidden;">
            <table class="admin-table">
              <thead><tr>
                <th>Order ID</th><th>Customer</th><th>Date</th><th>Items</th><th>Total</th><th>Status</th><th>Action</th>
              </tr></thead>
              <tbody id="orders-tbody">
                ${allOrders.map(order => {
                  const user = allUsers.find(u => u.id === order.userId);
                  return `<tr data-order-row="${order.id}">
                    <td style="font-weight:600;">${order.id}</td>
                    <td>${user ? user.name : order.userId}</td>
                    <td>${order.createdAt}</td>
                    <td>${order.items.length} item${order.items.length !== 1 ? "s" : ""}</td>
                    <td style="font-weight:600;">$${order.total.toFixed(2)}</td>
                    <td><span class="badge badge-${order.status}">${order.status}</span></td>
                    <td>
                      <select class="form-input" style="padding:5px 8px;font-size:0.8rem;" data-order-status="${order.id}">
                        ${["processing","shipped","delivered","cancelled"].map(s =>
                          `<option value="${s}" ${order.status === s ? "selected" : ""}>${s}</option>`
                        ).join("")}
                      </select>
                    </td>
                  </tr>`;
                }).join("")}
              </tbody>
            </table>
          </div>
        </div>

        <div class="admin-panel" id="tab-products">
          <div style="border:1px solid var(--border);border-radius:var(--radius);overflow:hidden;">
            <table class="admin-table">
              <thead><tr>
                <th>Product</th><th>Category</th><th>Price</th><th>Stock</th><th>Rating</th><th>Tags</th>
              </tr></thead>
              <tbody>
                ${products.map(p => `
                  <tr>
                    <td>
                      <div style="display:flex;align-items:center;gap:12px;">
                        <img class="admin-product-img" src="${p.images[0]}" alt="${p.name}" loading="lazy" />
                        <span style="font-weight:500;">${p.name}</span>
                      </div>
                    </td>
                    <td style="text-transform:capitalize;">${p.category}</td>
                    <td style="font-weight:600;">$${p.price.toFixed(2)}${p.comparePrice ? ` <span style="text-decoration:line-through;color:var(--muted);font-weight:400;font-size:.8rem;">$${p.comparePrice.toFixed(2)}</span>` : ""}</td>
                    <td>
                      <span style="color:${p.stock <= 15 ? "var(--error)" : "var(--success)"};">${p.stock}</span>
                    </td>
                    <td>${p.rating} (${p.reviews})</td>
                    <td>${p.tags.map(t => `<span class="badge badge-${t === "new" ? "new" : t === "sale" ? "sale" : "best"}" style="margin-right:4px;">${t}</span>`).join("")}</td>
                  </tr>
                `).join("")}
              </tbody>
            </table>
          </div>
        </div>

        <div class="admin-panel" id="tab-customers">
          <div style="border:1px solid var(--border);border-radius:var(--radius);overflow:hidden;">
            <table class="admin-table">
              <thead><tr>
                <th>Name</th><th>Email</th><th>Role</th><th>Orders</th><th>Joined</th>
              </tr></thead>
              <tbody>
                ${allUsers.map(user => {
                  const userOrders = allOrders.filter(o => o.userId === user.id);
                  return `<tr>
                    <td>
                      <div style="display:flex;align-items:center;gap:10px;">
                        <div style="width:32px;height:32px;border-radius:50%;background:var(--cream);display:flex;align-items:center;justify-content:center;font-size:0.75rem;font-weight:600;">${user.avatar}</div>
                        ${user.name}
                      </div>
                    </td>
                    <td>${user.email}</td>
                    <td><span class="badge ${user.role === "admin" ? "badge-new" : "badge-best"}">${user.role}</span></td>
                    <td>${userOrders.length}</td>
                    <td>${user.createdAt}</td>
                  </tr>`;
                }).join("")}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    `;

    document.querySelector("[data-nav]")?.addEventListener("click", function () {
      Router.go(this.dataset.nav);
    });

    document.querySelectorAll(".admin-tab").forEach(tab => {
      tab.addEventListener("click", () => {
        document.querySelectorAll(".admin-tab").forEach(t => t.classList.remove("active"));
        document.querySelectorAll(".admin-panel").forEach(p => p.classList.remove("active"));
        tab.classList.add("active");
        document.getElementById(`tab-${tab.dataset.tab}`)?.classList.add("active");
      });
    });

    document.querySelectorAll("[data-order-status]").forEach(sel => {
      sel.addEventListener("change", () => {
        Store.Orders.updateStatus(sel.dataset.orderStatus, sel.value);
        const row = document.querySelector(`[data-order-row="${sel.dataset.orderStatus}"]`);
        if (row) {
          const badge = row.querySelector(".badge");
          if (badge) {
            badge.className = `badge badge-${sel.value}`;
            badge.textContent = sel.value;
          }
        }
        Toast.show(`Order ${sel.dataset.orderStatus} updated to "${sel.value}"`, "success");
      });
    });

    document.getElementById("orders-search")?.addEventListener("input", function () {
      const q = this.value.toLowerCase();
      document.querySelectorAll("#orders-tbody tr").forEach(row => {
        row.style.display = row.textContent.toLowerCase().includes(q) ? "" : "none";
      });
    });
  }

  return { render };
})();
