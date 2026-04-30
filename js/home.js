const HomePage = (function () {

  function starHTML(rating) {
    const full = Math.floor(rating);
    const half = rating % 1 >= 0.5;
    let s = "";
    for (let i = 0; i < full; i++) s += "★";
    if (half) s += "½";
    return s;
  }

  function productCardHTML(product) {
    const inWishlist = Store.Wishlist.has(product.id);
    const saleTag = product.comparePrice ? `<span class="badge badge-sale">Sale</span>` : "";
    const newTag = product.isNew ? `<span class="badge badge-new">New</span>` : "";
    return `
      <div class="product-card" data-product-id="${product.id}">
        <div class="product-card-image-wrap">
          <img src="${product.images[0]}" alt="${product.name}" loading="lazy" onerror="this.onerror=null; this.src='data:image/svg+xml;utf8,<svg xmlns=\\'http://www.w3.org/2000/svg\\' width=\\'700\\' height=\\'900\\'><rect width=\\'100%\\' height=\\'100%\\' fill=\\'%23f5f5f5\\'/></svg>';" />
          <div class="product-card-badges">${newTag}${saleTag}</div>
          <div class="product-card-wishlist ${inWishlist ? "active" : ""}" data-wishlist-id="${product.id}">
            <svg viewBox="0 0 24 24" fill="${inWishlist ? "currentColor" : "none"}" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z"/></svg>
          </div>
          <div class="product-card-quick-add">
            <button class="btn btn-primary btn-sm btn-full" data-quick-add="${product.id}">Quick Add</button>
          </div>
        </div>
        <div class="product-card-body">
          <div class="product-card-meta">
            <span class="product-card-category">${product.category}</span>
            <span class="product-card-rating"><span class="stars">${starHTML(product.rating)}</span> ${product.rating}</span>
          </div>
          <div class="product-card-name">${product.name}</div>
          <div class="product-card-price">
            <span class="price-current ${product.comparePrice ? "price-sale" : ""} ">$${product.price.toFixed(2)}</span>
            ${product.comparePrice ? `<span class="price-compare">$${product.comparePrice.toFixed(2)}</span>` : ""}
          </div>
          <div class="product-card-colors">
            ${product.colors.slice(0, 4).map(c => `<span class="color-dot" style="background:${c.hex}" title="${c.name}"></span>`).join("")}
          </div>
        </div>
      </div>
    `;
  }

  function bindProductCards(container) {
    container.querySelectorAll(".product-card").forEach(card => {
      card.addEventListener("click", (e) => {
        if (e.target.closest("[data-wishlist-id]") || e.target.closest("[data-quick-add]")) return;
        Router.go("product", { productId: parseInt(card.dataset.productId) });
      });
    });

    container.querySelectorAll("[data-wishlist-id]").forEach(btn => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        const id = parseInt(btn.dataset.wishlistId);
        const added = Store.Wishlist.toggle(id);
        btn.classList.toggle("active", added);
        btn.querySelector("svg").setAttribute("fill", added ? "currentColor" : "none");
        Toast.show(added ? "Added to wishlist" : "Removed from wishlist", added ? "success" : "default");
        Nav.render();
      });
    });

    container.querySelectorAll("[data-quick-add]").forEach(btn => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        const product = DRIP_DATA.PRODUCTS.find(p => p.id === parseInt(btn.dataset.quickAdd));
        if (!product) return;
        Store.Cart.add(product, product.sizes[0], product.colors[0].name);
        Nav.updateCartBadge();
        Toast.show(`${product.name} added to cart`, "success");
      });
    });
  }

  function render() {
    const featured = DRIP_DATA.PRODUCTS.filter(p => p.isFeatured).slice(0, 8);
    const newArrivals = DRIP_DATA.PRODUCTS.filter(p => p.isNew).slice(0, 4);

    const marqueeItems = ["Free Shipping Over $75", "New Arrivals Every Week", "Sustainably Made", "Easy 30-Day Returns", "Exclusive Member Offers", "Size XS to XXL"];
    const marqueeHTML = [...marqueeItems, ...marqueeItems].map(t =>
      `<span class="marquee-item"><span class="marquee-dot"></span>${t}</span>`
    ).join("");

    document.getElementById("page-home").innerHTML = `
      <section class="hero">
        <div class="hero-content">
          <div class="hero-eyebrow">New Season Collection</div>
          <h1 class="hero-title">Dress For<br/><em>Every Story</em><br/>You Tell.</h1>
          <p class="hero-desc">Modern essentials and considered pieces. Built to fit the life you actually live, not the one on a mood board.</p>
          <div class="hero-actions">
            <button class="btn btn-primary btn-lg" data-nav="shop">Shop Now</button>
            <button class="btn btn-ghost btn-lg" data-nav="shop" data-cat="outerwear">New Arrivals</button>
          </div>
        </div>
        <div class="hero-image">
          <img src="https://cdn.shopify.com/s/files/1/1367/5201/files/images-TrainingOversizedFleeceHoodieGSPeriBlueB5A7N_UDR2_1092_2048x.jpg?v=1752762521" alt="Hero" onerror="this.onerror=null; this.src='data:image/svg+xml;utf8,<svg xmlns=\\'http://www.w3.org/2000/svg\\' width=\\'900\\' height=\\'1200\\'><rect width=\\'100%\\' height=\\'100%\\' fill=\\'%23f5f5f5\\'/></svg>';" />
          <div class="hero-image-badge">
            <div class="hero-image-badge-title">Oversized Fleece Hoodie</div>
            <div class="hero-image-badge-sub">$64.99 — New Arrival</div>
          </div>
        </div>
      </section>

      <div class="marquee-wrap">
        <div class="marquee-track">${marqueeHTML}</div>
      </div>

      <section class="categories-section">
        <div class="container">
          <div class="section-header">
            <div>
              <h2 class="section-title">Shop by Category</h2>
              <p class="section-subtitle">Find exactly what you're looking for.</p>
            </div>
            <button class="btn btn-outline btn-sm" data-nav="shop">View All</button>
          </div>
          <div class="categories-grid">
            ${DRIP_DATA.CATEGORIES.map(cat => `
              <div class="category-card" data-nav="shop" data-cat="${cat.id}">
                <div class="category-card-image">
                  <img src="${cat.image}" alt="${cat.label}" loading="lazy" onerror="this.onerror=null; this.src='data:image/svg+xml;utf8,<svg xmlns=\\'http://www.w3.org/2000/svg\\' width=\\'400\\' height=\\'400\\'><rect width=\\'100%\\' height=\\'100%\\' fill=\\'%23f5f5f5\\'/></svg>';" />
                </div>
                <div class="category-card-name">${cat.label}</div>
                <div class="category-card-count">${cat.count} pieces</div>
              </div>
            `).join("")}
          </div>
        </div>
      </section>

      <section class="featured-section">
        <div class="container">
          <div class="section-header">
            <div>
              <h2 class="section-title">Featured Picks</h2>
              <p class="section-subtitle">The pieces people keep coming back for.</p>
            </div>
            <button class="btn btn-outline btn-sm" data-nav="shop">See All</button>
          </div>
          <div class="grid-4" id="featured-grid"></div>
        </div>
      </section>
    `;

    const featuredGrid = document.getElementById("featured-grid");
    featuredGrid.innerHTML = featured.map(productCardHTML).join("");
    bindProductCards(featuredGrid);

    document.querySelectorAll("[data-nav]").forEach(el => {
      el.addEventListener("click", function () {
        const page = this.dataset.nav;
        const cat = this.dataset.cat;
        Router.go(page, cat ? { category: cat } : undefined);
      });
    });
  }

  return { render, productCardHTML, bindProductCards };
})();