const DRIP_DATA = (function () {

  const PRODUCTS = [
    {
      id: 1, slug: "classic-white-tee", name: "Classic White Tee",
      price: 29.99, comparePrice: null, category: "tops",
      tags: ["new", "bestseller"], isNew: true, isFeatured: true, stock: 58,
      sizes: ["XS","S","M","L","XL","XXL"],
      colors: [{name:"White",hex:"#f5f5f5"},{name:"Black",hex:"#111"},{name:"Sage",hex:"#8fa888"}],
      rating: 4.6, reviews: 142,
      images: ["https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=700&q=80"],
      description: "A wardrobe staple cut from 100% organic cotton. Clean lines, relaxed silhouette, and a finish that holds up wash after wash.",
      material: "100% Organic Cotton, 180 GSM",
      care: "Machine wash cold. Tumble dry low. Do not bleach."
    },
    {
      id: 2, slug: "slim-dark-jeans", name: "Slim Dark Jeans",
      price: 79.99, comparePrice: 99.99, category: "bottoms",
      tags: ["sale"], isNew: false, isFeatured: true, stock: 34,
      sizes: ["28","30","32","34","36"],
      colors: [{name:"Indigo",hex:"#2c3e7a"},{name:"Black",hex:"#111"},{name:"Gray",hex:"#6e6e6e"}],
      rating: 4.4, reviews: 89,
      images: ["https://images.unsplash.com/photo-1542272604-787c3835535d?auto=format&fit=crop&w=700&q=80"],
      description: "Slim-fit jeans in a rich indigo wash. Structured enough for a dinner out, comfortable enough for a full day.",
      material: "98% Cotton, 2% Elastane",
      care: "Machine wash cold. Line dry. Do not bleach."
    },
    {
      id: 3, slug: "oversized-hoodie", name: "Oversized Fleece Hoodie",
      price: 64.99, comparePrice: null, category: "tops",
      tags: ["new"], isNew: true, isFeatured: true, stock: 41,
      sizes: ["XS","S","M","L","XL"],
      colors: [{name:"Sand",hex:"#d4b896"},{name:"Slate",hex:"#6b7a8d"},{name:"Onyx",hex:"#1a1a1a"}],
      rating: 4.8, reviews: 204,
      images: ["https://cdn.shopify.com/s/files/1/1367/5201/files/images-TrainingOversizedFleeceHoodieGSPeriBlueB5A7N_UDR2_1092_2048x.jpg?v=1752762521"],
      description: "Heavyweight fleece in an oversized drop-shoulder cut. The kind of hoodie you reach for on repeat.",
      material: "80% Cotton, 20% Polyester, 320 GSM",
      care: "Machine wash cold. Tumble dry low."
    },
    {
      id: 4, slug: "leather-moto-jacket", name: "Leather Moto Jacket",
      price: 249.99, comparePrice: 320.00, category: "outerwear",
      tags: ["sale", "bestseller"], isNew: false, isFeatured: true, stock: 12,
      sizes: ["XS","S","M","L","XL"],
      colors: [{name:"Jet Black",hex:"#0d0d0d"},{name:"Cognac",hex:"#8b4513"}],
      rating: 4.9, reviews: 67,
      images: ["https://images.unsplash.com/photo-1551537482-f2075a1d41f2?auto=format&fit=crop&w=700&q=80"],
      description: "Full-grain leather with asymmetric zip and quilted lining. Built to last a decade, styled to outlast trends.",
      material: "Full-Grain Leather, Polyester Lining",
      care: "Spot clean only. Leather conditioner recommended."
    },
    {
      id: 5, slug: "linen-midi-dress", name: "Linen Midi Dress",
      price: 89.99, comparePrice: null, category: "dresses",
      tags: ["new"], isNew: true, isFeatured: false, stock: 27,
      sizes: ["XS","S","M","L"],
      colors: [{name:"Ecru",hex:"#f0e8d5"},{name:"Terracotta",hex:"#c16a45"},{name:"Dusty Blue",hex:"#8da7bb"}],
      rating: 4.5, reviews: 53,
      images: ["https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?auto=format&fit=crop&w=700&q=80"],
      description: "Relaxed midi dress in washed linen. A-line silhouette with side slits and a V-neckline. Effortlessly warm-weather ready.",
      material: "100% Linen",
      care: "Machine wash cold. Line dry. Iron while damp."
    },
    {
      id: 6, slug: "tapered-chinos", name: "Tapered Chinos",
      price: 69.99, comparePrice: null, category: "bottoms",
      tags: ["bestseller"], isNew: false, isFeatured: false, stock: 46,
      sizes: ["28","30","32","34","36"],
      colors: [{name:"Khaki",hex:"#c8b47a"},{name:"Olive",hex:"#6b6b3a"},{name:"Navy",hex:"#1e2a4a"}],
      rating: 4.3, reviews: 118,
      images: ["https://taperedmenswear.com/cdn/shop/files/Beige-tapered-fit-chinos.jpg?v=1749472210&width=1080"],
      description: "Tapered chinos with a clean front and mid-rise waist. Versatile enough to run from meetings to evenings.",
      material: "97% Cotton, 3% Elastane, Twill Weave",
      care: "Machine wash cold. Tumble dry low."
    },
    {
      id: 7, slug: "wool-overcoat", name: "Wool Blend Overcoat",
      price: 199.99, comparePrice: null, category: "outerwear",
      tags: ["new", "bestseller"], isNew: true, isFeatured: true, stock: 18,
      sizes: ["XS","S","M","L","XL"],
      colors: [{name:"Camel",hex:"#c19a6b"},{name:"Charcoal",hex:"#3a3a3a"},{name:"Cream",hex:"#f2ece4"}],
      rating: 4.7, reviews: 91,
      images: ["https://images.unsplash.com/photo-1539533018447-63fcce2678e3?auto=format&fit=crop&w=700&q=80"],
      description: "Single-breasted overcoat in a mid-weight wool blend. Notched lapels, two front pockets, and a clean back vent.",
      material: "60% Wool, 30% Polyester, 10% Nylon",
      care: "Dry clean only."
    },
    {
      id: 8, slug: "striped-long-sleeve", name: "Breton Stripe L/S",
      price: 44.99, comparePrice: null, category: "tops",
      tags: [], isNew: false, isFeatured: false, stock: 64,
      sizes: ["XS","S","M","L","XL"],
      colors: [{name:"Navy/White",hex:"#1e2a4a"},{name:"Black/White",hex:"#111"}],
      rating: 4.2, reviews: 76,
      images: ["https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?auto=format&fit=crop&w=700&q=80"],
      description: "Classic Breton stripe in a fitted long-sleeve cut. Soft cotton rib with a slightly cropped length.",
      material: "100% Cotton, Rib Knit",
      care: "Machine wash cold. Lay flat to dry."
    },
    {
      id: 9, slug: "wrap-skirt", name: "Satin Wrap Skirt",
      price: 54.99, comparePrice: null, category: "bottoms",
      tags: ["new"], isNew: true, isFeatured: false, stock: 22,
      sizes: ["XS","S","M","L"],
      colors: [{name:"Champagne",hex:"#e8d5b0"},{name:"Forest",hex:"#2d4a3a"},{name:"Burgundy",hex:"#6d1a2f"}],
      rating: 4.4, reviews: 38,
      images: ["https://images.unsplash.com/photo-1583496661160-fb5886a0aaaa?auto=format&fit=crop&w=700&q=80"],
      description: "Bias-cut satin wrap skirt with self-tie waist. Falls to midi length with a subtle sheen.",
      material: "100% Polyester Satin",
      care: "Hand wash cold. Line dry."
    },
    {
      id: 10, slug: "denim-jacket", name: "Classic Denim Jacket",
      price: 94.99, comparePrice: 120.00, category: "outerwear",
      tags: ["sale"], isNew: false, isFeatured: false, stock: 30,
      sizes: ["XS","S","M","L","XL"],
      colors: [{name:"Mid Wash",hex:"#5c7fa0"},{name:"Bleached",hex:"#a8bdd4"},{name:"Indigo",hex:"#2c3e7a"}],
      rating: 4.5, reviews: 112,
      images: ["https://images.unsplash.com/photo-1601333144130-8cbb312386b6?auto=format&fit=crop&w=700&q=80"],
      description: "A trucker-style denim jacket with button front and chest pockets. Works equally well over a tee or a dress.",
      material: "100% Cotton Denim, 12oz",
      care: "Machine wash cold. Line dry."
    },
    {
      id: 11, slug: "floral-sundress", name: "Floral Sundress",
      price: 74.99, comparePrice: null, category: "dresses",
      tags: ["new"], isNew: true, isFeatured: true, stock: 19,
      sizes: ["XS","S","M","L"],
      colors: [{name:"Floral Print",hex:"#e8a87c"}],
      rating: 4.6, reviews: 47,
      images: ["https://thatssofetch.com/cdn/shop/products/solem_mini_dres_blue_floral_4_6afae488-011a-4848-88e6-7bc710dfd3f3_680x.jpg?v=1762376347"],
      description: "Smocked bodice sundress in a vintage floral print. Adjustable straps, tiered skirt, and a relaxed mini length.",
      material: "100% Rayon",
      care: "Machine wash delicate. Line dry."
    },
    {
      id: 12, slug: "cargo-trousers", name: "Utility Cargo Trousers",
      price: 84.99, comparePrice: null, category: "bottoms",
      tags: ["bestseller"], isNew: false, isFeatured: false, stock: 38,
      sizes: ["XS","S","M","L","XL"],
      colors: [{name:"Olive",hex:"#5a5e3a"},{name:"Stone",hex:"#a89f8a"},{name:"Black",hex:"#111"}],
      rating: 4.3, reviews: 95,
      images: ["https://images.unsplash.com/photo-1594938298603-c8148c4dae35?auto=format&fit=crop&w=700&q=80"],
      description: "Relaxed cargo trousers with side pockets and an adjustable drawstring waist. Functional and forward-looking.",
      material: "100% Cotton Ripstop",
      care: "Machine wash cold. Tumble dry low."
    },
    {
      id: 13, slug: "merino-crewneck", name: "Merino Wool Crewneck",
      price: 119.99, comparePrice: null, category: "tops",
      tags: ["new", "bestseller"], isNew: true, isFeatured: true, stock: 25,
      sizes: ["XS","S","M","L","XL"],
      colors: [{name:"Oatmeal",hex:"#d6c9b0"},{name:"Navy",hex:"#1e2a4a"},{name:"Burgundy",hex:"#6d1a2f"}],
      rating: 4.8, reviews: 163,
      images: ["https://images.unsplash.com/photo-1620799140188-3b2a02fd9a77?auto=format&fit=crop&w=700&q=80"],
      description: "Fine-gauge merino wool crewneck with a clean rib at neck, cuffs, and hem. Naturally temperature-regulating and itch-free.",
      material: "100% Merino Wool, Extra Fine",
      care: "Hand wash cold or machine wash on wool cycle. Lay flat to dry."
    },
    {
      id: 14, slug: "blazer-structured", name: "Structured Blazer",
      price: 159.99, comparePrice: 195.00, category: "outerwear",
      tags: ["sale"], isNew: false, isFeatured: true, stock: 14,
      sizes: ["XS","S","M","L","XL"],
      colors: [{name:"Cream",hex:"#f2ece4"},{name:"Charcoal",hex:"#3a3a3a"},{name:"Camel",hex:"#c19a6b"}],
      rating: 4.6, reviews: 81,
      images: ["https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=700&q=80"],
      description: "Tailored single-breasted blazer with padded shoulders and a clean back vent. Pairs as easily with trousers as with jeans.",
      material: "55% Polyester, 43% Viscose, 2% Elastane",
      care: "Dry clean recommended."
    },
    {
      id: 15, slug: "mini-crossbody", name: "Mini Crossbody Bag",
      price: 49.99, comparePrice: null, category: "accessories",
      tags: ["new"], isNew: true, isFeatured: false, stock: 33,
      sizes: ["One Size"],
      colors: [{name:"Black",hex:"#111"},{name:"Tan",hex:"#c8a96e"},{name:"White",hex:"#f5f5f5"}],
      rating: 4.4, reviews: 59,
      images: ["https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=700&q=80"],
      description: "Compact crossbody with an adjustable strap and interior zip pocket. Fits your essentials without the bulk.",
      material: "Vegan Leather",
      care: "Wipe clean with a damp cloth."
    },
    {
      id: 16, slug: "ribbed-tank", name: "Ribbed Cotton Tank",
      price: 24.99, comparePrice: null, category: "tops",
      tags: ["bestseller"], isNew: false, isFeatured: false, stock: 72,
      sizes: ["XS","S","M","L","XL"],
      colors: [{name:"White",hex:"#f5f5f5"},{name:"Black",hex:"#111"},{name:"Sage",hex:"#8fa888"},{name:"Terracotta",hex:"#c16a45"}],
      rating: 4.5, reviews: 187,
      images: ["https://images.unsplash.com/photo-1602810316693-3667c854239a?auto=format&fit=crop&w=700&q=80"],
      description: "Fine-rib cotton tank with a scooped neckline. A layering essential that works equally well on its own.",
      material: "95% Cotton, 5% Elastane, Fine Rib",
      care: "Machine wash cold. Tumble dry low."
    }
  ];

  const CATEGORIES = [
    { id: "tops", label: "Tops", count: 5, image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=400&q=80" },
    { id: "bottoms", label: "Bottoms", count: 4, image: "https://images.unsplash.com/photo-1542272604-787c3835535d?auto=format&fit=crop&w=400&q=80" },
    { id: "outerwear", label: "Outerwear", count: 4, image: "https://images.unsplash.com/photo-1551537482-f2075a1d41f2?auto=format&fit=crop&w=400&q=80" },
    { id: "dresses", label: "Dresses", count: 2, image: "https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?auto=format&fit=crop&w=400&q=80" },
    { id: "accessories", label: "Accessories", count: 1, image: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=400&q=80" }
  ];

  const DEMO_USERS = [
    {
      id: "usr_001", name: "Alex Morgan", email: "admin@drip.com", password: "admin123",
      role: "admin", avatar: "AM", phone: "+1 (555) 000-0001",
      address: { line1: "1 Fashion Ave", city: "New York", state: "NY", zip: "10001", country: "US" },
      createdAt: "2024-01-15"
    },
    {
      id: "usr_002", name: "Jamie Lee", email: "user@drip.com", password: "user123",
      role: "customer", avatar: "JL", phone: "+1 (555) 000-0002",
      address: { line1: "204 Market St", city: "San Francisco", state: "CA", zip: "94103", country: "US" },
      createdAt: "2024-03-22"
    }
  ];

  const DEMO_ORDERS = [
    {
      id: "ORD-8821", userId: "usr_002", status: "delivered",
      items: [{ productId: 1, name: "Classic White Tee", size: "M", color: "White", qty: 2, price: 29.99, image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=700&q=80" },
              { productId: 6, name: "Tapered Chinos", size: "32", color: "Khaki", qty: 1, price: 69.99, image: "https://images.unsplash.com/photo-1473966968600-fa4cbed554eb?auto=format&fit=crop&w=700&q=80" }],
      subtotal: 129.97, shipping: 0, total: 129.97,
      address: { line1: "204 Market St", city: "San Francisco", state: "CA", zip: "94103" },
      createdAt: "2025-03-10", deliveredAt: "2025-03-14"
    }
  ];

  return { PRODUCTS, CATEGORIES, DEMO_USERS, DEMO_ORDERS };

})();