const Store = (function () {

  const KEYS = {
    auth: "drip_auth",
    cart: "drip_cart",
    wishlist: "drip_wishlist",
    users: "drip_users",
    orders: "drip_orders"
  };

  function read(key) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  }

  function write(key, value) {
    localStorage.setItem(key, JSON.stringify(value));
  }

  function initUsers() {
    const existing = read(KEYS.users);
    if (!existing) {
      write(KEYS.users, DRIP_DATA.DEMO_USERS);
    }
  }

  function initOrders() {
    const existing = read(KEYS.orders);
    if (!existing) {
      write(KEYS.orders, DRIP_DATA.DEMO_ORDERS);
    }
  }

  function init() {
    initUsers();
    initOrders();
    if (!read(KEYS.cart)) write(KEYS.cart, []);
    if (!read(KEYS.wishlist)) write(KEYS.wishlist, []);
  }

  const Auth = {
    current() {
      return read(KEYS.auth);
    },
    login(email, password) {
      const users = read(KEYS.users) || [];
      const user = users.find(u => u.email === email && u.password === password);
      if (!user) return { ok: false, message: "Invalid email or password." };
      const session = { id: user.id, name: user.name, email: user.email, role: user.role, avatar: user.avatar };
      write(KEYS.auth, session);
      return { ok: true, user: session };
    },
    register(name, email, password) {
      const users = read(KEYS.users) || [];
      if (users.find(u => u.email === email)) {
        return { ok: false, message: "An account with this email already exists." };
      }
      const newUser = {
        id: "usr_" + Date.now(),
        name, email, password,
        role: "customer",
        avatar: name.split(" ").map(p => p[0]).join("").toUpperCase().slice(0, 2),
        phone: "",
        address: { line1: "", city: "", state: "", zip: "", country: "US" },
        createdAt: new Date().toISOString().split("T")[0]
      };
      users.push(newUser);
      write(KEYS.users, users);
      const session = { id: newUser.id, name: newUser.name, email: newUser.email, role: newUser.role, avatar: newUser.avatar };
      write(KEYS.auth, session);
      return { ok: true, user: session };
    },
    logout() {
      localStorage.removeItem(KEYS.auth);
    },
    updateProfile(fields) {
      const session = read(KEYS.auth);
      if (!session) return { ok: false };
      const users = read(KEYS.users) || [];
      const idx = users.findIndex(u => u.id === session.id);
      if (idx === -1) return { ok: false };
      Object.assign(users[idx], fields);
      write(KEYS.users, users);
      const updated = { ...session, name: users[idx].name, avatar: users[idx].avatar };
      write(KEYS.auth, updated);
      return { ok: true, user: updated };
    },
    getProfile() {
      const session = read(KEYS.auth);
      if (!session) return null;
      const users = read(KEYS.users) || [];
      return users.find(u => u.id === session.id) || null;
    },
    getAllUsers() {
      return read(KEYS.users) || [];
    }
  };

  const Cart = {
    all() {
      return read(KEYS.cart) || [];
    },
    count() {
      return this.all().reduce((sum, i) => sum + i.qty, 0);
    },
    total() {
      return this.all().reduce((sum, i) => sum + i.price * i.qty, 0);
    },
    add(product, size, color, qty = 1) {
      const cart = this.all();
      const key = `${product.id}_${size}_${color}`;
      const existing = cart.find(i => i.key === key);
      if (existing) {
        existing.qty += qty;
      } else {
        cart.push({
          key, productId: product.id, name: product.name,
          price: product.price, image: product.images[0],
          size, color, qty
        });
      }
      write(KEYS.cart, cart);
    },
    update(key, qty) {
      const cart = this.all();
      const item = cart.find(i => i.key === key);
      if (!item) return;
      if (qty <= 0) {
        this.remove(key);
        return;
      }
      item.qty = qty;
      write(KEYS.cart, cart);
    },
    remove(key) {
      const cart = this.all().filter(i => i.key !== key);
      write(KEYS.cart, cart);
    },
    clear() {
      write(KEYS.cart, []);
    }
  };

  const Wishlist = {
    all() {
      return read(KEYS.wishlist) || [];
    },
    has(id) {
      return this.all().includes(id);
    },
    toggle(id) {
      const list = this.all();
      const idx = list.indexOf(id);
      if (idx > -1) {
        list.splice(idx, 1);
      } else {
        list.push(id);
      }
      write(KEYS.wishlist, list);
      return idx === -1;
    }
  };

  const Orders = {
    all() {
      return read(KEYS.orders) || [];
    },
    forUser(userId) {
      return this.all().filter(o => o.userId === userId).sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    },
    byId(id) {
      return this.all().find(o => o.id === id) || null;
    },
    place(userId, cartItems, address) {
      const orders = this.all();
      const id = "ORD-" + (Math.floor(Math.random() * 9000) + 1000);
      const order = {
        id, userId, status: "processing",
        items: cartItems.map(i => ({
          productId: i.productId,
          name: i.name, size: i.size, color: i.color,
          qty: i.qty, price: i.price
        })),
        subtotal: cartItems.reduce((s, i) => s + i.price * i.qty, 0),
        shipping: 0,
        total: cartItems.reduce((s, i) => s + i.price * i.qty, 0),
        address,
        createdAt: new Date().toISOString().split("T")[0]
      };
      orders.push(order);
      write(KEYS.orders, orders);
      return order;
    },
    updateStatus(id, status) {
      const orders = this.all();
      const order = orders.find(o => o.id === id);
      if (order) {
        order.status = status;
        write(KEYS.orders, orders);
      }
    }
  };

  return { init, Auth, Cart, Wishlist, Orders };

})();
