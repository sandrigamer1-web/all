/**
 * ==========================================================================
 * KHINKLIS GEMO — Georgian Restaurant Website & Admin System
 * Main application logic with Local Storage persistence
 * ==========================================================================
 */

/* ---------- Storage Keys (Local Storage namespace) ---------- */
const STORAGE = {
  PRODUCTS: 'khinklis_products',
  ORDERS: 'khinklis_orders',
  CUSTOMERS: 'khinklis_customers',
  CART: 'khinklis_cart',
  FAVORITES: 'khinklis_favorites',
  RESERVATIONS: 'khinklis_reservations',
  ADMIN_SESSION: 'khinklis_admin_session'
};

/* ---------- Default Georgian Product Catalog (seed data) ---------- */
const DEFAULT_PRODUCTS = [
  {
    id: 'p1',
    name: 'Classic Beef Khinkali',
    price: 14,
    category: 'khinkali',
    image: 'https://images.unsplash.com/photo-1563379091339-03246963d51c?w=400&q=80',
    description: 'Six hand-pleated dumplings filled with spiced beef, black pepper, and rich broth. Eat with your hands!',
    featured: true
  },
  {
    id: 'p2',
    name: 'Mushroom Khinkali',
    price: 12,
    category: 'khinkali',
    image: 'https://images.unsplash.com/photo-1496116218417-1a781b67c0c7?w=400&q=80',
    description: 'Vegetarian khinkali with forest mushrooms, herbs, and melted sulguni cheese.',
    featured: false
  },
  {
    id: 'p3',
    name: 'Cheese Khinkali',
    price: 13,
    category: 'khinkali',
    image: 'https://images.unsplash.com/photo-1604908176997-43162e0e0c0a?w=400&q=80',
    description: 'Six dumplings stuffed with Imeretian cheese and fresh cilantro.',
    featured: false
  },
  {
    id: 'p4',
    name: 'Adjaruli Khachapuri',
    price: 16,
    category: 'khachapuri',
    image: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?w=400&q=80',
    description: 'Boat-shaped bread with molten cheese, butter, and a golden egg yolk from our tone oven.',
    featured: true
  },
  {
    id: 'p5',
    name: 'Imeruli Khachapuri',
    price: 14,
    category: 'khachapuri',
    image: 'https://images.unsplash.com/photo-1626700051175-6818013e1d4f?w=400&q=80',
    description: 'Round flatbread filled with creamy Imeretian cheese — the classic of western Georgia.',
    featured: false
  },
  {
    id: 'p6',
    name: 'Megruli Khachapuri',
    price: 15,
    category: 'khachapuri',
    image: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=400&q=80',
    description: 'Double-layered cheese bread topped with extra melted sulguni on top.',
    featured: true
  },
  {
    id: 'p7',
    name: 'Pork Mtsvadi',
    price: 18,
    category: 'bbq',
    image: 'https://images.unsplash.com/photo-1529042410759-befb1204b916?w=400&q=80',
    description: 'Charcoal-grilled pork skewers marinated in white wine, pomegranate, and Georgian spices.',
    featured: true
  },
  {
    id: 'p8',
    name: 'Lamb Mtsvadi',
    price: 22,
    category: 'bbq',
    image: 'https://images.unsplash.com/photo-1544025162-d76694265947?w=400&q=80',
    description: 'Tender lamb cubes grilled over grapevine coals with tkemali sauce on the side.',
    featured: false
  },
  {
    id: 'p9',
    name: 'Chicken Tabaka',
    price: 19,
    category: 'bbq',
    image: 'https://images.unsplash.com/photo-1598103447897-0b54e05a931f?w=400&q=80',
    description: 'Pan-pressed whole chicken with garlic, coriander, and crispy golden skin.',
    featured: false
  },
  {
    id: 'p10',
    name: 'Badrijani Nigvzit',
    price: 11,
    category: 'salads',
    image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=400&q=80',
    description: 'Fried eggplant rolls filled with walnut paste, garlic, and fenugreek.',
    featured: false
  },
  {
    id: 'p11',
    name: 'Lobio Salad',
    price: 10,
    category: 'salads',
    image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400&q=80',
    description: 'Warm kidney beans with coriander, onion, and a tangy vinegar dressing.',
    featured: false
  },
  {
    id: 'p12',
    name: 'Pkhali Assortment',
    price: 12,
    category: 'salads',
    image: 'https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=400&q=80',
    description: 'Spinach, beet, and cabbage pkhali — vibrant walnut-based vegetable spreads.',
    featured: false
  },
  {
    id: 'p13',
    name: 'Churchkhela',
    price: 8,
    category: 'desserts',
    image: 'https://images.unsplash.com/photo-1488477181948-8b45d41a638c?w=400&q=80',
    description: 'Traditional candle-shaped candy of walnuts dipped in thickened grape must.',
    featured: false
  },
  {
    id: 'p14',
    name: 'Pelamushi',
    price: 9,
    category: 'desserts',
    image: 'https://images.unsplash.com/photo-1551024506-0bccd828d307?w=400&q=80',
    description: 'Silky grape pudding topped with crushed walnuts — a Kakhetian classic.',
    featured: false
  },
  {
    id: 'p15',
    name: 'Georgian Baklava',
    price: 10,
    category: 'desserts',
    image: 'https://images.unsplash.com/photo-1598114271363-c21eeca4c128?w=400&q=80',
    description: 'Honey-soaked layers with walnuts and a touch of cardamom.',
    featured: false
  },
  {
    id: 'p16',
    name: 'Saperavi Wine (Glass)',
    price: 12,
    category: 'drinks',
    image: 'https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?w=400&q=80',
    description: 'Full-bodied red from Kakheti — deep ruby color with blackberry and spice notes.',
    featured: true
  },
  {
    id: 'p17',
    name: 'Tarkhuna Soda',
    price: 5,
    category: 'drinks',
    image: 'https://images.unsplash.com/photo-1544145945-f90425340c7e?w=400&q=80',
    description: 'Iconic emerald-green tarragon soda — refreshing and uniquely Georgian.',
    featured: false
  },
  {
    id: 'p18',
    name: 'Georgian Black Tea',
    price: 4,
    category: 'drinks',
    image: 'https://images.unsplash.com/photo-1556678153-d3e9e0e5b9f4?w=400&q=80',
    description: 'Strong black tea served in a glass with traditional silver holder.',
    featured: false
  },
  {
    id: 'p19',
    name: 'Chacha Shot',
    price: 8,
    category: 'drinks',
    image: 'https://images.unsplash.com/photo-1470337458703-46ad1756a187?w=400&q=80',
    description: 'Georgian grape brandy — smooth, fiery, and perfect for a supra toast.',
    featured: false
  },
  {
    id: 'p20',
    name: 'Rkatsiteli Wine (Glass)',
    price: 11,
    category: 'drinks',
    image: 'https://images.unsplash.com/photo-1569529465841-dfecdabfb3de?w=400&q=80',
    description: 'Amber qvevri-aged white wine with honey, apricot, and dried fruit aromas.',
    featured: false
  }
];

const CATEGORIES = [
  { id: 'all', label: 'All' },
  { id: 'khinkali', label: 'Khinkali' },
  { id: 'khachapuri', label: 'Khachapuri' },
  { id: 'bbq', label: 'BBQ / Mtsvadi' },
  { id: 'salads', label: 'Salads' },
  { id: 'desserts', label: 'Desserts' },
  { id: 'drinks', label: 'Drinks / Wine' }
];

/** Human-readable category labels for display */
const CATEGORY_LABELS = {
  khinkali: 'Khinkali',
  khachapuri: 'Khachapuri',
  bbq: 'BBQ / Mtsvadi',
  salads: 'Georgian Salads',
  desserts: 'Desserts',
  drinks: 'Drinks / Wine'
};

const ADMIN_CREDENTIALS = { username: 'admin', password: 'admin123' };
const DELIVERY_FEE = 3.99;
const TAX_RATE = 0.1;

/* ---------- Application State ---------- */
let state = {
  products: [],
  cart: [],
  favorites: [],
  orders: [],
  customers: [],
  reservations: [],
  activeCategory: 'all',
  searchQuery: '',
  reviewIndex: 0
};

/* ---------- DOM References ---------- */
const $ = (sel) => document.querySelector(sel);
const $$ = (sel) => document.querySelectorAll(sel);

/* ==========================================================================
   UTILITY FUNCTIONS
   ========================================================================== */

function getStorage(key, fallback = null) {
  try {
    const data = localStorage.getItem(key);
    return data ? JSON.parse(data) : fallback;
  } catch {
    return fallback;
  }
}

function setStorage(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

function generateId(prefix = 'id') {
  return `${prefix}_${Date.now()}_${Math.random().toString(36).slice(2, 9)}`;
}

function formatPrice(amount) {
  return `$${Number(amount).toFixed(2)}`;
}

function capitalize(str) {
  return str.charAt(0).toUpperCase() + str.slice(1);
}

function getCategoryLabel(catId) {
  return CATEGORY_LABELS[catId] || capitalize(catId);
}

function showToast(message, type = 'success') {
  const container = $('#toastContainer');
  const icons = { success: 'fa-circle-check', error: 'fa-circle-xmark', info: 'fa-circle-info' };
  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  toast.innerHTML = `<i class="fa-solid ${icons[type]}"></i><span>${message}</span>`;
  container.appendChild(toast);
  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateX(100%)';
    setTimeout(() => toast.remove(), 300);
  }, 3500);
}

/* ==========================================================================
   DATA LAYER — Initialize & Persist
   ========================================================================== */

function initData() {
  const storedVersion = localStorage.getItem('khinklis_data_version');
  const CURRENT_VERSION = '2';

  if (storedVersion !== CURRENT_VERSION) {
    state.products = [...DEFAULT_PRODUCTS];
    setStorage(STORAGE.PRODUCTS, state.products);
    localStorage.setItem('khinklis_data_version', CURRENT_VERSION);
  } else {
    state.products = getStorage(STORAGE.PRODUCTS);
    if (!state.products || !state.products.length) {
      state.products = [...DEFAULT_PRODUCTS];
      setStorage(STORAGE.PRODUCTS, state.products);
    }
  }

  state.cart = getStorage(STORAGE.CART, []);
  state.favorites = getStorage(STORAGE.FAVORITES, []);
  state.orders = getStorage(STORAGE.ORDERS, []);
  state.customers = getStorage(STORAGE.CUSTOMERS, []);
  state.reservations = getStorage(STORAGE.RESERVATIONS, []);
}

function saveCart() { setStorage(STORAGE.CART, state.cart); }
function saveFavorites() { setStorage(STORAGE.FAVORITES, state.favorites); }
function saveProducts() { setStorage(STORAGE.PRODUCTS, state.products); }
function saveOrders() { setStorage(STORAGE.ORDERS, state.orders); }
function saveCustomers() { setStorage(STORAGE.CUSTOMERS, state.customers); }
function saveReservations() { setStorage(STORAGE.RESERVATIONS, state.reservations); }

/* ==========================================================================
   LOADING SCREEN
   ========================================================================== */

function initLoader() {
  const loader = $('#loader');
  window.addEventListener('load', () => {
    setTimeout(() => {
      loader.classList.add('hidden-loader');
      document.body.style.overflow = '';
    }, 2200);
  });
}

/* ==========================================================================
   HERO PARTICLES
   ========================================================================== */

function initParticles() {
  const container = $('#heroParticles');
  if (!container) return;
  for (let i = 0; i < 24; i++) {
    const p = document.createElement('div');
    p.className = 'particle';
    p.style.left = `${Math.random() * 100}%`;
    p.style.top = `${Math.random() * 100}%`;
    p.style.animationDelay = `${Math.random() * 5}s`;
    p.style.animationDuration = `${6 + Math.random() * 6}s`;
    if (i % 3 === 0) p.style.background = 'var(--wine)';
    container.appendChild(p);
  }
}

/* ==========================================================================
   NAVIGATION & SCROLL EFFECTS
   ========================================================================== */

function initNavigation() {
  const header = $('#header');
  const navToggle = $('#navToggle');
  const navMenu = $('#navMenu');
  const navLinks = $$('.nav-link');

  window.addEventListener('scroll', () => {
    header.classList.toggle('scrolled', window.scrollY > 50);
  });

  navToggle.addEventListener('click', () => {
    navToggle.classList.toggle('active');
    navMenu.classList.toggle('open');
    navToggle.setAttribute('aria-expanded', navMenu.classList.contains('open'));
  });

  navLinks.forEach((link) => {
    link.addEventListener('click', () => {
      navLinks.forEach((l) => l.classList.remove('active'));
      link.classList.add('active');
      navMenu.classList.remove('open');
      navToggle.classList.remove('active');
    });
  });

  const sections = $$('section[id]');
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = entry.target.getAttribute('id');
          navLinks.forEach((link) => {
            link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
          });
        }
      });
    },
    { rootMargin: '-40% 0px -50% 0px' }
  );
  sections.forEach((sec) => observer.observe(sec));
}

/* ==========================================================================
   SCROLL REVEAL ANIMATIONS
   ========================================================================== */

function initScrollReveal() {
  const reveals = $$('.reveal');
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) entry.target.classList.add('visible');
      });
    },
    { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
  );
  reveals.forEach((el) => revealObserver.observe(el));
}

/* ==========================================================================
   MENU — Render, Filter, Search, Favorites
   ========================================================================== */

function getFilteredProducts() {
  return state.products.filter((p) => {
    const matchCategory = state.activeCategory === 'all' || p.category === state.activeCategory;
    const q = state.searchQuery;
    const matchSearch =
      !q ||
      p.name.toLowerCase().includes(q) ||
      p.description.toLowerCase().includes(q) ||
      getCategoryLabel(p.category).toLowerCase().includes(q);
    return matchCategory && matchSearch;
  });
}

function renderCategoryFilters() {
  const container = $('#categoryFilters');
  container.innerHTML = CATEGORIES.map(
    (cat) =>
      `<button class="filter-btn ${state.activeCategory === cat.id ? 'active' : ''}" 
        data-category="${cat.id}" role="tab">${cat.label}</button>`
  ).join('');

  container.querySelectorAll('.filter-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.activeCategory = btn.dataset.category;
      renderCategoryFilters();
      renderMenu();
    });
  });
}

function renderMenuCard(product) {
  const isFav = state.favorites.includes(product.id);
  return `
    <article class="menu-card glass" role="listitem" data-id="${product.id}">
      <div class="menu-card-image">
        <img src="${product.image}" alt="${product.name}" loading="lazy">
        ${product.featured ? '<span class="menu-card-badge">Featured</span>' : ''}
        <button class="menu-fav-btn ${isFav ? 'active' : ''}" data-fav="${product.id}" aria-label="Toggle favorite">
          <i class="fa-${isFav ? 'solid' : 'regular'} fa-heart"></i>
        </button>
      </div>
      <div class="menu-card-body">
        <span class="menu-card-category">${getCategoryLabel(product.category)}</span>
        <h3>${product.name}</h3>
        <p>${product.description}</p>
        <div class="menu-card-footer">
          <span class="menu-price">${formatPrice(product.price)}</span>
          <button class="add-cart-btn" data-add="${product.id}">
            <i class="fa-solid fa-plus"></i> Add
          </button>
        </div>
      </div>
    </article>
  `;
}

function renderMenu() {
  const grid = $('#menuGrid');
  const empty = $('#menuEmpty');
  const filtered = getFilteredProducts();

  if (!filtered.length) {
    grid.innerHTML = '';
    empty.classList.remove('hidden');
    return;
  }

  empty.classList.add('hidden');
  grid.innerHTML = filtered.map(renderMenuCard).join('');

  grid.querySelectorAll('.menu-fav-btn').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      toggleFavorite(btn.dataset.fav);
    });
  });

  grid.querySelectorAll('.add-cart-btn').forEach((btn) => {
    btn.addEventListener('click', () => addToCart(btn.dataset.add));
  });
}

function renderFeatured() {
  const grid = $('#featuredGrid');
  const featured = state.products.filter((p) => p.featured).slice(0, 3);

  grid.innerHTML = featured
    .map(
      (p) => `
    <article class="featured-card reveal">
      <img src="${p.image}" alt="${p.name}" loading="lazy">
      <div class="featured-overlay">
        <h3>${p.name}</h3>
        <p>${p.description}</p>
        <span class="menu-price">${formatPrice(p.price)}</span>
        <button class="btn btn-primary add-cart-btn" data-add="${p.id}">Order Now</button>
      </div>
    </article>
  `
    )
    .join('');

  grid.querySelectorAll('.add-cart-btn').forEach((btn) => {
    btn.addEventListener('click', () => addToCart(btn.dataset.add));
  });
}

function toggleFavorite(productId) {
  const idx = state.favorites.indexOf(productId);
  if (idx > -1) {
    state.favorites.splice(idx, 1);
    showToast('Removed from favorites', 'info');
  } else {
    state.favorites.push(productId);
    showToast('Added to favorites!', 'success');
  }
  saveFavorites();
  renderMenu();
}

function initMenuSearch() {
  const searchInput = $('#menuSearch');
  let debounceTimer;
  searchInput.addEventListener('input', (e) => {
    clearTimeout(debounceTimer);
    debounceTimer = setTimeout(() => {
      state.searchQuery = e.target.value.toLowerCase().trim();
      renderMenu();
    }, 250);
  });
}

/* ==========================================================================
   SHOPPING CART SYSTEM
   ========================================================================== */

function addToCart(productId) {
  const product = state.products.find((p) => p.id === productId);
  if (!product) return;

  const existing = state.cart.find((item) => item.id === productId);
  if (existing) {
    existing.qty += 1;
  } else {
    state.cart.push({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      qty: 1
    });
  }

  saveCart();
  updateCartUI();
  showToast(`${product.name} added to cart!`);
}

function updateCartQty(productId, delta) {
  const item = state.cart.find((i) => i.id === productId);
  if (!item) return;

  item.qty += delta;
  if (item.qty <= 0) {
    state.cart = state.cart.filter((i) => i.id !== productId);
  }

  saveCart();
  updateCartUI();
}

function removeFromCart(productId) {
  state.cart = state.cart.filter((i) => i.id !== productId);
  saveCart();
  updateCartUI();
}

function getCartTotal() {
  return state.cart.reduce((sum, item) => sum + item.price * item.qty, 0);
}

function getCartCount() {
  return state.cart.reduce((sum, item) => sum + item.qty, 0);
}

function updateCartUI() {
  const badge = $('#cartBadge');
  const body = $('#cartBody');
  const totalEl = $('#cartTotal');
  const checkoutBtn = $('#checkoutBtn');

  const count = getCartCount();
  badge.textContent = count;
  badge.style.display = count > 0 ? 'flex' : 'none';

  if (!state.cart.length) {
    body.innerHTML = '<p class="cart-empty-msg">Your cart is empty</p>';
    totalEl.textContent = formatPrice(0);
    checkoutBtn.disabled = true;
    return;
  }

  checkoutBtn.disabled = false;
  body.innerHTML = state.cart
    .map(
      (item) => `
    <div class="cart-item">
      <img src="${item.image}" alt="${item.name}">
      <div class="cart-item-info">
        <h4>${item.name}</h4>
        <span class="cart-item-price">${formatPrice(item.price * item.qty)}</span>
        <div class="cart-qty">
          <button data-qty-minus="${item.id}" aria-label="Decrease quantity"><i class="fa-solid fa-minus"></i></button>
          <span>${item.qty}</span>
          <button data-qty-plus="${item.id}" aria-label="Increase quantity"><i class="fa-solid fa-plus"></i></button>
        </div>
      </div>
      <button class="cart-item-remove" data-remove="${item.id}" aria-label="Remove item">
        <i class="fa-solid fa-trash"></i>
      </button>
    </div>
  `
    )
    .join('');

  totalEl.textContent = formatPrice(getCartTotal());

  body.querySelectorAll('[data-qty-minus]').forEach((btn) => {
    btn.addEventListener('click', () => updateCartQty(btn.dataset.qtyMinus, -1));
  });
  body.querySelectorAll('[data-qty-plus]').forEach((btn) => {
    btn.addEventListener('click', () => updateCartQty(btn.dataset.qtyPlus, 1));
  });
  body.querySelectorAll('[data-remove]').forEach((btn) => {
    btn.addEventListener('click', () => removeFromCart(btn.dataset.remove));
  });
}

function initCartSidebar() {
  const sidebar = $('#cartSidebar');
  const open = () => sidebar.classList.add('open');
  const close = () => sidebar.classList.remove('open');

  $('#cartTrigger').addEventListener('click', open);
  $('#cartClose').addEventListener('click', close);
  $('#cartOverlay').addEventListener('click', close);

  $('#checkoutBtn').addEventListener('click', () => {
    if (!state.cart.length) return;
    close();
    showCheckout();
  });
}

/* ==========================================================================
   CHECKOUT & ORDER PLACEMENT
   ========================================================================== */

function showCheckout() {
  $('#mainSite').classList.add('hidden');
  $('#checkoutView').classList.remove('hidden');
  renderCheckout();
  window.scrollTo(0, 0);
}

function hideCheckout() {
  $('#checkoutView').classList.add('hidden');
  $('#mainSite').classList.remove('hidden');
}

function renderCheckout() {
  const itemsEl = $('#checkoutItems');
  const subtotal = getCartTotal();
  const tax = subtotal * TAX_RATE;
  const total = subtotal + DELIVERY_FEE + tax;

  itemsEl.innerHTML = `
    <h3>Your Items (${getCartCount()})</h3>
    ${state.cart
      .map(
        (item) => `
      <div class="checkout-item">
        <img src="${item.image}" alt="${item.name}">
        <div>
          <h4>${item.name}</h4>
          <p>Qty: ${item.qty} × ${formatPrice(item.price)}</p>
        </div>
        <strong>${formatPrice(item.price * item.qty)}</strong>
      </div>
    `
      )
      .join('')}
  `;

  $('#checkoutSubtotal').textContent = formatPrice(subtotal);
  $('#checkoutTax').textContent = formatPrice(tax);
  $('#checkoutTotal').textContent = formatPrice(total);
}

function placeOrder(formData) {
  const subtotal = getCartTotal();
  const tax = subtotal * TAX_RATE;
  const total = subtotal + DELIVERY_FEE + tax;
  const orderId = generateId('ORD');

  const order = {
    id: orderId,
    customer: {
      name: formData.name,
      email: formData.email,
      phone: formData.phone,
      address: formData.address
    },
    items: [...state.cart],
    subtotal,
    delivery: DELIVERY_FEE,
    tax,
    total,
    payment: formData.payment,
    status: 'pending',
    date: new Date().toISOString()
  };

  state.orders.unshift(order);
  saveOrders();

  const existingCustomer = state.customers.find((c) => c.email === formData.email);
  if (existingCustomer) {
    existingCustomer.orders += 1;
    existingCustomer.totalSpent += total;
    existingCustomer.lastOrder = order.date;
  } else {
    state.customers.push({
      id: generateId('CUS'),
      name: formData.name,
      email: formData.email,
      phone: formData.phone,
      orders: 1,
      totalSpent: total,
      joined: new Date().toISOString(),
      lastOrder: order.date
    });
  }
  saveCustomers();

  state.cart = [];
  saveCart();
  updateCartUI();

  $('#checkoutView').classList.add('hidden');
  $('#orderConfirm').classList.remove('hidden');
  $('#confirmOrderId').textContent = `#${orderId.slice(-8).toUpperCase()}`;
  $('#confirmTotal').textContent = formatPrice(total);

  return order;
}

function initCheckout() {
  $('#backToShop').addEventListener('click', hideCheckout);

  $('#checkoutForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const formData = {
      name: $('#checkoutName').value.trim(),
      email: $('#checkoutEmail').value.trim(),
      phone: $('#checkoutPhone').value.trim(),
      address: $('#checkoutAddress').value.trim(),
      payment: $('#checkoutPayment').value
    };

    if (!state.cart.length) {
      showToast('Your cart is empty', 'error');
      return;
    }

    placeOrder(formData);
    e.target.reset();
    showToast('Order placed successfully! Gaumarjos!', 'success');
  });

  $('#confirmBackHome').addEventListener('click', () => {
    $('#orderConfirm').classList.add('hidden');
    $('#mainSite').classList.remove('hidden');
    window.location.hash = 'home';
  });
}

/* ==========================================================================
   REVIEWS SLIDER
   ========================================================================== */

function initReviewsSlider() {
  const track = $('#reviewsTrack');
  const cards = track.querySelectorAll('.review-card');
  const dotsContainer = $('#reviewsDots');
  let currentIndex = 0;

  cards.forEach((_, i) => {
    const dot = document.createElement('button');
    dot.className = `review-dot ${i === 0 ? 'active' : ''}`;
    dot.setAttribute('aria-label', `Go to review ${i + 1}`);
    dot.addEventListener('click', () => goTo(i));
    dotsContainer.appendChild(dot);
  });

  function getVisibleCount() {
    if (window.innerWidth <= 768) return 1;
    if (window.innerWidth <= 1024) return 2;
    return 3;
  }

  function goTo(index) {
    const visible = getVisibleCount();
    const maxIndex = Math.max(0, cards.length - visible);
    currentIndex = Math.max(0, Math.min(index, maxIndex));

    const cardWidth = cards[0].offsetWidth + 24;
    track.style.transform = `translateX(-${currentIndex * cardWidth}px)`;

    dotsContainer.querySelectorAll('.review-dot').forEach((dot, i) => {
      dot.classList.toggle('active', i === currentIndex);
    });
  }

  $('#reviewPrev').addEventListener('click', () => goTo(currentIndex - 1));
  $('#reviewNext').addEventListener('click', () => goTo(currentIndex + 1));

  window.addEventListener('resize', () => goTo(currentIndex));

  setInterval(() => {
    const visible = getVisibleCount();
    const maxIndex = Math.max(0, cards.length - visible);
    goTo(currentIndex >= maxIndex ? 0 : currentIndex + 1);
  }, 6000);
}

/* ==========================================================================
   FORMS — Reservation, Contact, Newsletter
   ========================================================================== */

function initForms() {
  $('#reservationForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const reservation = {
      id: generateId('RES'),
      name: $('#resName').value.trim(),
      email: $('#resEmail').value.trim(),
      phone: $('#resPhone').value.trim(),
      guests: $('#resGuests').value,
      date: $('#resDate').value,
      time: $('#resTime').value,
      notes: $('#resNotes').value.trim(),
      createdAt: new Date().toISOString()
    };

    state.reservations.unshift(reservation);
    saveReservations();
    e.target.reset();
    showToast('Reservation confirmed! We look forward to your supra.', 'success');
  });

  $('#contactForm').addEventListener('submit', (e) => {
    e.preventDefault();
    e.target.reset();
    showToast('Message sent! We will get back to you soon.', 'success');
  });

  $('#newsletterForm').addEventListener('submit', (e) => {
    e.preventDefault();
    e.target.reset();
    showToast('Thank you for subscribing!', 'success');
  });

  const today = new Date().toISOString().split('T')[0];
  $('#resDate').setAttribute('min', today);
}

/* ==========================================================================
   ADMIN PANEL
   ========================================================================== */

function showAdminPanel() {
  $('#adminPanel').classList.remove('hidden');
  document.body.style.overflow = 'hidden';

  if (getStorage(STORAGE.ADMIN_SESSION)) {
    showAdminDashboard();
  } else {
    $('#adminLogin').classList.remove('hidden');
    $('#adminDashboard').classList.add('hidden');
  }
}

function hideAdminPanel() {
  $('#adminPanel').classList.add('hidden');
  document.body.style.overflow = '';
}

function showAdminDashboard() {
  $('#adminLogin').classList.add('hidden');
  $('#adminDashboard').classList.remove('hidden');
  refreshAdminStats();
  renderAdminProducts();
  renderAdminOrders();
  renderAdminCustomers();
  renderAdminReservations();
  renderCharts();
  renderRecentOrders();
}

function initAdmin() {
  $('#adminTrigger').addEventListener('click', showAdminPanel);
  $('#adminLoginCancel').addEventListener('click', hideAdminPanel);
  $('#adminBackSite').addEventListener('click', hideAdminPanel);

  $('#adminLoginForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const user = $('#adminUser').value.trim();
    const pass = $('#adminPass').value;

    if (user === ADMIN_CREDENTIALS.username && pass === ADMIN_CREDENTIALS.password) {
      setStorage(STORAGE.ADMIN_SESSION, true);
      showToast('Welcome back, Admin!', 'success');
      showAdminDashboard();
    } else {
      showToast('Invalid credentials', 'error');
    }
  });

  $('#adminLogout').addEventListener('click', () => {
    localStorage.removeItem(STORAGE.ADMIN_SESSION);
    showToast('Logged out successfully', 'info');
    $('#adminLogin').classList.remove('hidden');
    $('#adminDashboard').classList.add('hidden');
  });

  $$('.admin-nav-item').forEach((item) => {
    item.addEventListener('click', () => {
      const section = item.dataset.section;
      $$('.admin-nav-item').forEach((i) => i.classList.remove('active'));
      item.classList.add('active');

      $$('.admin-section').forEach((s) => s.classList.remove('active'));
      $(`#adminSec${capitalize(section)}`).classList.add('active');

      const titles = {
        dashboard: 'Dashboard',
        products: 'Product Management',
        orders: 'Orders Management',
        customers: 'Customers',
        reservations: 'Reservations'
      };
      $('#adminPageTitle').textContent = titles[section] || 'Dashboard';
      $('#adminSidebar').classList.remove('open');
    });
  });

  $('#adminSidebarToggle').addEventListener('click', () => {
    $('#adminSidebar').classList.toggle('open');
  });

  $('#addProductBtn').addEventListener('click', () => openProductModal());
  $('#productModalClose').addEventListener('click', closeProductModal);
  $('#productModalOverlay').addEventListener('click', closeProductModal);

  $('#productForm').addEventListener('submit', (e) => {
    e.preventDefault();
    saveProductFromForm();
  });

  $('#orderStatusFilter').addEventListener('change', renderAdminOrders);
}

function refreshAdminStats() {
  const totalRevenue = state.orders.reduce((sum, o) => sum + o.total, 0);
  $('#statRevenue').textContent = formatPrice(totalRevenue);
  $('#statOrders').textContent = state.orders.length;
  $('#statProducts').textContent = state.products.length;
  $('#statCustomers').textContent = state.customers.length;
}

function renderCharts() {
  const chartEl = $('#revenueChart');
  const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

  const weeklyData = days.map(() => Math.floor(Math.random() * 80) + 20);
  if (state.orders.length) {
    state.orders.slice(0, 7).forEach((order, i) => {
      if (i < 7) weeklyData[i] = Math.min(100, (order.total / 50) * 100);
    });
  }

  const maxVal = Math.max(...weeklyData, 1);
  chartEl.innerHTML = days
    .map(
      (day, i) => `
    <div class="bar-group">
      <div class="bar" style="height: ${(weeklyData[i] / maxVal) * 160}px"></div>
      <span>${day}</span>
    </div>
  `
    )
    .join('');

  const categoryCounts = {};
  state.orders.forEach((order) => {
    order.items.forEach((item) => {
      const product = state.products.find((p) => p.id === item.id);
      const cat = product?.category || 'other';
      categoryCounts[cat] = (categoryCounts[cat] || 0) + item.qty;
    });
  });

  if (!Object.keys(categoryCounts).length) {
    CATEGORIES.slice(1).forEach((c) => {
      categoryCounts[c.id] = state.products.filter((p) => p.category === c.id).length;
    });
  }

  const colors = ['#c4a35a', '#8b2635', '#2d5a3d', '#60a5fa', '#f87171', '#a78bfa'];
  const total = Object.values(categoryCounts).reduce((a, b) => a + b, 0) || 1;
  let gradientParts = [];
  let angle = 0;

  const legendEl = $('#categoryLegend');
  legendEl.innerHTML = '';

  Object.entries(categoryCounts).forEach(([cat, count], i) => {
    const pct = (count / total) * 100;
    const color = colors[i % colors.length];
    gradientParts.push(`${color} ${angle}% ${angle + pct}%`);
    angle += pct;

    legendEl.innerHTML += `
      <li><span class="legend-color" style="background:${color}"></span>${getCategoryLabel(cat)} (${count})</li>
    `;
  });

  $('#categoryChart').style.background =
    gradientParts.length > 0
      ? `conic-gradient(${gradientParts.join(', ')})`
      : 'conic-gradient(#333 0% 100%)';

  $('#donutTotal').textContent = total;
}

function renderRecentOrders() {
  const tbody = $('#recentOrdersBody');
  const recent = state.orders.slice(0, 5);

  if (!recent.length) {
    tbody.innerHTML = '<tr><td colspan="5" style="text-align:center">No orders yet</td></tr>';
    return;
  }

  tbody.innerHTML = recent
    .map(
      (o) => `
    <tr>
      <td>#${o.id.slice(-6).toUpperCase()}</td>
      <td>${o.customer.name}</td>
      <td>${formatPrice(o.total)}</td>
      <td><span class="status-badge status-${o.status}">${o.status}</span></td>
      <td>${new Date(o.date).toLocaleDateString()}</td>
    </tr>
  `
    )
    .join('');
}

function renderAdminProducts() {
  const tbody = $('#adminProductsBody');
  tbody.innerHTML = state.products
    .map(
      (p) => `
    <tr>
      <td><img src="${p.image}" alt="${p.name}"></td>
      <td>${p.name}</td>
      <td>${getCategoryLabel(p.category)}</td>
      <td>${formatPrice(p.price)}</td>
      <td>${p.featured ? '<i class="fa-solid fa-star" style="color:var(--accent)"></i>' : '—'}</td>
      <td>
        <div class="table-actions">
          <button class="btn-edit" data-edit="${p.id}"><i class="fa-solid fa-pen"></i></button>
          <button class="btn-delete" data-delete="${p.id}"><i class="fa-solid fa-trash"></i></button>
        </div>
      </td>
    </tr>
  `
    )
    .join('');

  tbody.querySelectorAll('[data-edit]').forEach((btn) => {
    btn.addEventListener('click', () => openProductModal(btn.dataset.edit));
  });

  tbody.querySelectorAll('[data-delete]').forEach((btn) => {
    btn.addEventListener('click', () => deleteProduct(btn.dataset.delete));
  });
}

function openProductModal(productId = null) {
  const modal = $('#productModal');
  const form = $('#productForm');

  form.reset();
  $('#productId').value = '';

  if (productId) {
    const product = state.products.find((p) => p.id === productId);
    if (!product) return;
    $('#productModalTitle').textContent = 'Edit Product';
    $('#productId').value = product.id;
    $('#productName').value = product.name;
    $('#productPrice').value = product.price;
    $('#productCategory').value = product.category;
    $('#productImage').value = product.image;
    $('#productDesc').value = product.description;
    $('#productFeatured').checked = product.featured;
  } else {
    $('#productModalTitle').textContent = 'Add Product';
  }

  modal.classList.add('open');
}

function closeProductModal() {
  $('#productModal').classList.remove('open');
}

function saveProductFromForm() {
  const id = $('#productId').value;
  const productData = {
    name: $('#productName').value.trim(),
    price: parseFloat($('#productPrice').value),
    category: $('#productCategory').value,
    image: $('#productImage').value.trim(),
    description: $('#productDesc').value.trim(),
    featured: $('#productFeatured').checked
  };

  if (id) {
    const idx = state.products.findIndex((p) => p.id === id);
    if (idx > -1) {
      state.products[idx] = { ...state.products[idx], ...productData };
      showToast('Product updated successfully', 'success');
    }
  } else {
    state.products.push({ id: generateId('p'), ...productData });
    showToast('Product added successfully', 'success');
  }

  saveProducts();
  closeProductModal();
  renderMenu();
  renderFeatured();
  renderAdminProducts();
  refreshAdminStats();
  renderCharts();
}

function deleteProduct(productId) {
  if (!confirm('Are you sure you want to delete this product?')) return;

  state.products = state.products.filter((p) => p.id !== productId);
  state.favorites = state.favorites.filter((id) => id !== productId);
  saveProducts();
  saveFavorites();

  renderMenu();
  renderFeatured();
  renderAdminProducts();
  refreshAdminStats();
  showToast('Product deleted', 'info');
}

function renderAdminOrders() {
  const tbody = $('#adminOrdersBody');
  const filter = $('#orderStatusFilter').value;
  let orders = [...state.orders];

  if (filter !== 'all') {
    orders = orders.filter((o) => o.status === filter);
  }

  if (!orders.length) {
    tbody.innerHTML = '<tr><td colspan="7" style="text-align:center">No orders found</td></tr>';
    return;
  }

  tbody.innerHTML = orders
    .map((o) => {
      const itemCount = o.items.reduce((s, i) => s + i.qty, 0);
      return `
      <tr>
        <td>#${o.id.slice(-8).toUpperCase()}</td>
        <td>${o.customer.name}<br><small>${o.customer.email}</small></td>
        <td>${itemCount} items</td>
        <td>${formatPrice(o.total)}</td>
        <td>
          <select class="admin-select order-status-select" data-order="${o.id}">
            <option value="pending" ${o.status === 'pending' ? 'selected' : ''}>Pending</option>
            <option value="preparing" ${o.status === 'preparing' ? 'selected' : ''}>Preparing</option>
            <option value="delivered" ${o.status === 'delivered' ? 'selected' : ''}>Delivered</option>
            <option value="cancelled" ${o.status === 'cancelled' ? 'selected' : ''}>Cancelled</option>
          </select>
        </td>
        <td>${new Date(o.date).toLocaleString()}</td>
        <td>
          <button class="btn-delete" data-delete-order="${o.id}"><i class="fa-solid fa-trash"></i></button>
        </td>
      </tr>
    `;
    })
    .join('');

  tbody.querySelectorAll('.order-status-select').forEach((select) => {
    select.addEventListener('change', (e) => {
      const order = state.orders.find((o) => o.id === e.target.dataset.order);
      if (order) {
        order.status = e.target.value;
        saveOrders();
        refreshAdminStats();
        renderRecentOrders();
        showToast(`Order status updated to ${e.target.value}`, 'info');
      }
    });
  });

  tbody.querySelectorAll('[data-delete-order]').forEach((btn) => {
    btn.addEventListener('click', () => {
      if (!confirm('Delete this order?')) return;
      state.orders = state.orders.filter((o) => o.id !== btn.dataset.deleteOrder);
      saveOrders();
      renderAdminOrders();
      refreshAdminStats();
      renderRecentOrders();
      renderCharts();
      showToast('Order deleted', 'info');
    });
  });
}

function renderAdminCustomers() {
  const tbody = $('#adminCustomersBody');

  if (!state.customers.length) {
    tbody.innerHTML = '<tr><td colspan="6" style="text-align:center">No customers yet</td></tr>';
    return;
  }

  tbody.innerHTML = state.customers
    .map(
      (c) => `
    <tr>
      <td>${c.name}</td>
      <td>${c.email}</td>
      <td>${c.phone || '—'}</td>
      <td>${c.orders}</td>
      <td>${formatPrice(c.totalSpent)}</td>
      <td>${new Date(c.joined).toLocaleDateString()}</td>
    </tr>
  `
    )
    .join('');
}

function renderAdminReservations() {
  const tbody = $('#adminReservationsBody');

  if (!state.reservations.length) {
    tbody.innerHTML = '<tr><td colspan="7" style="text-align:center">No reservations yet</td></tr>';
    return;
  }

  tbody.innerHTML = state.reservations
    .map(
      (r) => `
    <tr>
      <td>${r.name}</td>
      <td>${r.email}</td>
      <td>${r.phone}</td>
      <td>${r.guests}</td>
      <td>${r.date}</td>
      <td>${r.time}</td>
      <td>
        <button class="btn-delete" data-delete-res="${r.id}"><i class="fa-solid fa-trash"></i></button>
      </td>
    </tr>
  `
    )
    .join('');

  tbody.querySelectorAll('[data-delete-res]').forEach((btn) => {
    btn.addEventListener('click', () => {
      if (!confirm('Cancel this reservation?')) return;
      state.reservations = state.reservations.filter((r) => r.id !== btn.dataset.deleteRes);
      saveReservations();
      renderAdminReservations();
      showToast('Reservation removed', 'info');
    });
  });
}

/* ==========================================================================
   FOOTER
   ========================================================================== */

function initFooter() {
  $('#currentYear').textContent = new Date().getFullYear();
}

/* ==========================================================================
   APPLICATION INITIALIZATION
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  initData();
  initLoader();
  initParticles();
  initNavigation();
  initScrollReveal();
  renderCategoryFilters();
  renderMenu();
  renderFeatured();
  initMenuSearch();
  updateCartUI();
  initCartSidebar();
  initCheckout();
  initReviewsSlider();
  initForms();
  initAdmin();
  initFooter();

  document.body.style.overflow = 'hidden';
});
