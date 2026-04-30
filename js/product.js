const ProductPage = (function () {

  let selectedSize = null;
  let selectedColor = null;

  function starHTML(rating) {
    let s = "";
    const full = Math.floor(rating);
    const half = rating % 1 >= 0.5;
    for (let i = 0; i < 5; i++) {
      if (i < full) s += `<span style="color:var(--accent)">&#9733;</span>`;
      else if (i === full && half) s += `<span style="color:var(--accent);opacity:.5">&#9733;</span>`;
      else s += `<span style="color:var(--border)">&#9733;</span>`;
    }
    return s;
  }

  function render(productId) {
    const product = DRIP_DATA.PRODUCTS.find(p => p.id === productId);
    if (!product) { Router.go("shop"); return; }

    selectedSize = product.sizes[0];
    selectedColor = product.colors[0].name;

    const inWishlist = Store.Wishlist.has(product.id);
    const related = DRIP_DATA.PRODUCTS.filter(p => p.category === product.category && p.id !== product.id).slice(0, 4);

    document.getElementById("page-product").innerHTML = `
      <div class="container">
        <div class="product-detail-grid">
          <div class="product-images-col">
            <div class="product-images-main" id="main-img-wrap">
              <img id="main-img" src="${product.images[0]}" alt="${product.name}" onerror="this.onerror=null; this.src='data:image/svg+xml;utf8,<svg xmlns=\\'http://www.w3.org/2000/svg\\' width=\\'700\\' height=\\'900\\'><rect width=\\'100%\\' height=\\'100%\\' fill=\\'%23f5f5f5\\'/></svg>';" />
            </div>
            ${product.images.length > 1 ? `
            <div class="product-images-thumbs">
              ${product.images.map((img, i) => `
                <div class="product-thumb ${i === 0 ? "active" : ""}" data-img-idx="${i}">
                  <img src="${img}" alt="${product.name} view ${i + 1}" loading="lazy" />
                </div>
              `).join("")}
            </div>` : ""}
          </div>

          <div class="product-info-col">
            <div class="product-breadcrumb">
              <span data-nav="home">Home</span>
              <span style="opacity:.4">/</span>
              <span data-nav="shop">Shop</span>
              <span style="opacity:.4">/</span>
              <span data-nav="shop" data-cat="${product.category}" style="text-transform:capitalize">${product.category}</span>
              <span style="opacity:.4">/</span>
              <span style="color:var(--text)">${product.name}</span>
            </div>

            <div>
              <h1 class="product-detail-title">${product.name}</h1>
              <div class="product-detail-meta" style="margin-top:12px;">
                <div class="product-detail-rating">
                  ${starHTML(product.rating)}
                  <span style="margin-left:6px;">${product.rating} (${product.reviews} reviews)</span>
                </div>
              </div>
            </div>

            <div class="product-detail-price">
              <span class="price-current ${product.comparePrice ? "price-sale" : ""} ">$${product.price.toFixed(2)}</span>
            </div>

            <p style="color:var(--text-light);line-height:1.7;">${product.description}</p>

            <div class="product-option-section">
              <div class="product-option-header">
                <span class="option-label">Color</span>
                <span class="option-selected" id="color-selected-label">${selectedColor}</span>
              </div>
              <div class="color-options" id="color-options">
                ${product.colors.map((c, i) => `
                  <div class="color-option ${i === 0 ? "active" : ""}"
                       data-color="${c.name}"
                       style="background:${c.hex};border:2px solid ${i === 0 ? "transparent" : "rgba(0,0,0,.1)"}"
                       title="${c.name}"></div>
                `).join("")}
              </div>
            </div>

            <div class="product-option-section">
              <div class="product-option-header">
                <span class="option-label">Size</span>
              </div>
              <div class="size-options" id="size-options">
                ${product.sizes.map((s, i) => `
                  <div class="size-chip ${i === 0 ? "active" : ""}" data-size="${s}">${s}</div>
                `).join("")}
              </div>
            </div>

            <div class="product-add-actions">
              <div class="product-add-row">
                <button class="btn btn-primary" id="add-to-cart-btn">Add to Cart</button>
                <div class="product-wishlist-btn ${inWishlist ? "active" : ""}" id="product-wishlist-btn">
                  <svg viewBox="0 0 24 24" fill="${inWishlist ? "var(--error)" : "none"}" stroke="${inWishlist ? "var(--error)" : "currentColor"}" stroke-width="1.75"><path stroke-linecap="round" stroke-linejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z"/></svg>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    `;

    bindEvents(product);
  }

  function bindEvents(product) {
    document.querySelectorAll(".color-option").forEach(opt => {
      opt.addEventListener("click", () => {
        selectedColor = opt.dataset.color;
        document.getElementById("color-selected-label").textContent = selectedColor;
        document.querySelectorAll(".color-option").forEach(o => o.classList.remove("active"));
        opt.classList.add("active");
      });
    });

    document.querySelectorAll(".size-chip").forEach(chip => {
      chip.addEventListener("click", () => {
        selectedSize = chip.dataset.size;
        document.querySelectorAll(".size-chip").forEach(c => c.classList.remove("active"));
        chip.classList.add("active");
      });
    });

    document.getElementById("add-to-cart-btn")?.addEventListener("click", () => {
      Store.Cart.add(product, selectedSize, selectedColor);
      Nav.updateCartBadge();
      Toast.show(`${product.name} added to cart`, "success");
      CartDrawer.open();
    });

    document.querySelectorAll("[data-nav]").forEach(el => {
      el.addEventListener("click", function () {
        Router.go(this.dataset.nav, this.dataset.cat ? { category: this.dataset.cat } : undefined);
      });
    });
  }

  return { render };
})();