const ShopPage = (function () {

  let state = {
    category: null,
    tags: [],
    minPrice: 0,
    maxPrice: 350,
    sort: "featured",
    view: "grid"
  };

  function filtered() {
    let list = [...DRIP_DATA.PRODUCTS];
    if (state.category) list = list.filter(p => p.category === state.category);
    if (state.tags.length) list = list.filter(p => state.tags.every(t => p.tags.includes(t)));
    list = list.filter(p => p.price >= state.minPrice && p.price <= state.maxPrice);
    if (state.sort === "price-asc")  list.sort((a, b) => a.price - b.price);
    if (state.sort === "price-desc") list.sort((a, b) => b.price - a.price);
    if (state.sort === "rating")     list.sort((a, b) => b.rating - a.rating);
    if (state.sort === "newest")     list.sort((a, b) => (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0));
    return list;
  }

  function renderSidebar() {
    return `
      <aside class="shop-sidebar">
        <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:4px;">
          <h3 style="font-size:1.125rem;font-weight:600;">Filters</h3>
          <button class="btn btn-ghost btn-sm" id="clear-filters-btn">Clear all</button>
        </div>

        <div class="sidebar-filters-wrap" id="sidebar-filters">
          <div class="filter-section">
            <div class="filter-title">Category</div>
            <div class="filter-options">
              <label class="filter-option ${!state.category ? "active" : ""}">
                <input type="radio" name="cat" value="" ${!state.category ? "checked" : ""} /> All
              </label>
              ${DRIP_DATA.CATEGORIES.map(c => `
                <label class="filter-option ${state.category === c.id ? "active" : ""}">
                  <input type="radio" name="cat" value="${c.id}" ${state.category === c.id ? "checked" : ""} /> ${c.label}
                </label>
              `).join("")}
            </div>
          </div>

          <div class="filter-section">
            <div class="filter-title">Tags</div>
            <div class="filter-options">
              ${["new", "sale", "bestseller"].map(tag => `
                <label class="filter-option">
                  <input type="checkbox" name="tag" value="${tag}" ${state.tags.includes(tag) ? "checked" : ""} />
                  ${tag.charAt(0).toUpperCase() + tag.slice(1)}
                </label>
              `).join("")}
            </div>
          </div>

          <div class="filter-section">
            <div class="filter-title">Price Range</div>
            <input type="range" id="price-range" min="0" max="350" value="${state.maxPrice}" step="5" />
            <div class="price-range-row">
              <span>$0</span>
              <span>Up to $<span id="price-range-val">${state.maxPrice}</span></span>
            </div>
          </div>
        </div>
      </aside>
    `;
  }

  function renderGrid(products) {
    if (!products.length) {
      return `<div class="empty-state">
        <div class="empty-state-icon">🔍</div>
        <h3>No results found</h3>
        <p>Try adjusting your filters or browse all products.</p>
        <button class="btn btn-primary btn-sm" id="reset-filters-btn">Reset Filters</button>
      </div>`;
    }
    const cls = state.view === "list" ? "list-view" : "grid-4";
    return `<div class="${cls}" id="products-grid">
      ${products.map(p => HomePage.productCardHTML(p)).join("")}
    </div>`;
  }

  function render(opts = {}) {
    if (opts && opts.category !== undefined) state.category = opts.category || null;

    const products = filtered();

    document.getElementById("page-shop").innerHTML = `
      <div class="container">
        <div style="padding:32px 0 8px;">
          <h1 style="font-family:var(--font-display);font-size:2.25rem;font-weight:400;letter-spacing:-0.02em;">
            ${state.category ? DRIP_DATA.CATEGORIES.find(c => c.id === state.category)?.label || "Shop" : "All Products"}
          </h1>
          <p style="color:var(--text-light);margin-top:6px;font-size:0.9rem;">
            ${DRIP_DATA.PRODUCTS.length} styles — free shipping over $75
          </p>
        </div>
        <div class="shop-layout">
          ${renderSidebar()}
          <div class="shop-main">
            <div class="shop-toolbar">
              <span class="shop-count">${products.length} product${products.length !== 1 ? "s" : ""}</span>
              <div style="display:flex;align-items:center;gap:12px;">
                <div class="shop-sort">
                  <span>Sort:</span>
                  <select id="sort-select">
                    <option value="featured" ${state.sort === "featured" ? "selected" : ""}>Featured</option>
                    <option value="newest"   ${state.sort === "newest"   ? "selected" : ""}>Newest</option>
                    <option value="price-asc" ${state.sort === "price-asc" ? "selected" : ""}>Price: Low to High</option>
                    <option value="price-desc" ${state.sort === "price-desc" ? "selected" : ""}>Price: High to Low</option>
                    <option value="rating"   ${state.sort === "rating"   ? "selected" : ""}>Top Rated</option>
                  </select>
                </div>
                <div class="view-toggle">
                  <div class="view-toggle-btn ${state.view === "grid" ? "active" : ""}" id="view-grid">
                    <svg viewBox="0 0 24 24" fill="currentColor"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/></svg>
                  </div>
                  <div class="view-toggle-btn ${state.view === "list" ? "active" : ""}" id="view-list">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="8" y1="6" x2="21" y2="6"/><line x1="8" y1="12" x2="21" y2="12"/><line x1="8" y1="18" x2="21" y2="18"/><line x1="3" y1="6" x2="3.01" y2="6"/><line x1="3" y1="12" x2="3.01" y2="12"/><line x1="3" y1="18" x2="3.01" y2="18"/></svg>
                  </div>
                </div>
              </div>
            </div>
            <div id="shop-grid-wrap">${renderGrid(products)}</div>
          </div>
        </div>
      </div>
    `;

    bindEvents();
  }

  function bindEvents() {
    document.querySelectorAll('input[name="cat"]').forEach(radio => {
      radio.addEventListener("change", () => {
        state.category = radio.value || null;
        rerender();
      });
    });

    document.querySelectorAll('input[name="tag"]').forEach(cb => {
      cb.addEventListener("change", () => {
        const tag = cb.value;
        if (cb.checked) {
          if (!state.tags.includes(tag)) state.tags.push(tag);
        } else {
          state.tags = state.tags.filter(t => t !== tag);
        }
        rerender();
      });
    });

    const priceRange = document.getElementById("price-range");
    if (priceRange) {
      priceRange.addEventListener("input", () => {
        state.maxPrice = parseInt(priceRange.value);
        const lbl = document.getElementById("price-range-val");
        if (lbl) lbl.textContent = state.maxPrice;
        rerender();
      });
    }

    const sortSel = document.getElementById("sort-select");
    if (sortSel) {
      sortSel.addEventListener("change", () => {
        state.sort = sortSel.value;
        rerender();
      });
    }

    document.getElementById("view-grid")?.addEventListener("click", () => { state.view = "grid"; rerender(); });
    document.getElementById("view-list")?.addEventListener("click", () => { state.view = "list"; rerender(); });

    document.getElementById("clear-filters-btn")?.addEventListener("click", () => {
      state = { category: null, tags: [], minPrice: 0, maxPrice: 350, sort: "featured", view: state.view };
      render();
    });

    document.getElementById("reset-filters-btn")?.addEventListener("click", () => {
      state = { category: null, tags: [], minPrice: 0, maxPrice: 350, sort: "featured", view: state.view };
      render();
    });

    const wrap = document.getElementById("shop-grid-wrap");
    if (wrap) HomePage.bindProductCards(wrap);
  }

  function rerender() {
    const products = filtered();
    const countEl = document.querySelector(".shop-count");
    if (countEl) countEl.textContent = `${products.length} product${products.length !== 1 ? "s" : ""}`;
    const wrap = document.getElementById("shop-grid-wrap");
    if (wrap) {
      wrap.innerHTML = renderGrid(products);
      HomePage.bindProductCards(wrap);
    }
    document.getElementById("reset-filters-btn")?.addEventListener("click", () => {
      state = { category: null, tags: [], minPrice: 0, maxPrice: 350, sort: "featured", view: state.view };
      render();
    });
  }

  return { render };
})();
