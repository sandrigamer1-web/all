/* ==========================================================================
   1. CORE RESTAURANT DATA ARCHITECTURE
   ========================================================================== */

// საწყისი კერძების მონაცემთა ბაზა (Default Menu Base)
const initialProducts = [
    { id: 101, name: "საფირმო ხინკალი (კლასიკური)", category: "ხინკალი", price: 1.80, desc: "უმაღლესი ხარისხის საქონლისა და ღორის შერეული ხორცი, ნედლი მწვანილითა და არომატული წვენით.", img: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=600&q=80" },
    { id: 102, name: "მთიულური ხინკალი", category: "ხინკალი", price: 1.80, desc: "ავთენტური მთიულური რეცეპტი მწვანილის გარეშე, მხოლოდ ხორცით, ხახვითა და პილპილით.", img: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=600&q=80" },
    { id: 103, name: "აჭარული ხაჭაპური (პრემიუმ)", category: "ხაჭაპური", price: 16.50, desc: "ტრადიციული ნავისებრი ფორმის თხელი ცომი, დიდი რაოდენობით აჭარული ყველით, კარაქითა და კვერცხით.", img: "https://images.unsplash.com/photo-1600891964599-f61ba0e24092?auto=format&fit=crop&w=600&q=80" },
    { id: 104, name: "მეგრული ხაჭაპური ორმაგი ყველით", category: "ხაჭაპური", price: 19.00, desc: "შიგნიდან და გარედან დაფარული საუკეთესო ხარისხის სულგუნით, გამომცხვარი კეცზე.", img: "https://images.unsplash.com/photo-1600891964599-f61ba0e24092?auto=format&fit=crop&w=600&q=80" },
    { id: 105, name: "ღორის მწვადი ნაკვერჩხალზე", category: "მწვადი", price: 21.00, desc: "რჩეული ხორცი, დამარინადებული შეფის საიდუმლო რეცეპტით, შემწვარი წიფლის ნაკვერჩხალზე.", img: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=600&q=80" },
    { id: 106, name: "ქართული სალათა ნიგვზით", category: "სალათები", price: 11.50, desc: "ახალი კიტრი, პომიდორი, რეჰანი, წითელი ხახვი და კახური ზეთით მომზადებული ნიგვზის საკაზმი.", img: "https://images.unsplash.com/photo-1600891964599-f61ba0e24092?auto=format&fit=crop&w=600&q=80" },
    { id: 107, name: "საფირმო ნამცხვარი 'იდეალი'", category: "დესერტები", price: 9.50, desc: "ნატურალური თაფლის ფენები, მოხარშული კრემითა და ნიგვზით.", img: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=600&q=80" },
    { id: 108, name: "სახლის ლიმონათი ბროწეულით", category: "სასმელები", price: 6.00, desc: "ნატურალური ბროწეულის წვენითა და გაზიანი წყლით დამზადებული გამაგრილებელი სასმელი.", img: "https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=600&q=80" }
];

// გლობალური სახელმწიფო მართვა (Global State Management)
let appProducts = JSON.parse(localStorage.getItem('gemoplus_products')) || initialProducts;
let appCart = JSON.parse(localStorage.getItem('gemoplus_cart')) || [];
let appFavorites = JSON.parse(localStorage.getItem('gemoplus_favorites')) || [];
let appOrders = JSON.parse(localStorage.getItem('gemoplus_orders')) || [
    { id: "#8741", client: "მარიამ ბერიძე", address: "ბათუმი, გორგილაძის 12", total: 54.00, status: "completed", date: "2026-05-20" },
    { id: "#9214", client: "დავით კაპანაძე", address: "ბათუმი, ინასარიძის 4", total: 36.60, status: "pending", date: "2026-05-25" }
];
let appReservations = JSON.parse(localStorage.getItem('gemoplus_reservations')) || [
    { id: 1, name: "გიორგი კალანდაძე", phone: "599112233", date: "2026-05-28", time: "20:00", guests: "4" }
];
let appCustomers = JSON.parse(localStorage.getItem('gemoplus_customers')) || [
    { name: "მარიამ ბერიძე", phone: "555443322", lastActive: "2026-05-20" },
    { name: "დავით კაპანაძე", phone: "577998877", lastActive: "2026-05-25" }
];

let selectedCategory = 'all';
let salesChartInstance = null; // Chart.js ინსტანციის შესანახად

/* ==========================================================================
   2. INITIALIZATION & LIFECYCLE
   ========================================================================== */
window.addEventListener('DOMContentLoaded', () => {
    // ჩამომტვირთავი ეკრანის დეაქტივაცია (Preloader)
    const preloader = document.getElementById('preloader');
    setTimeout(() => {
        preloader.style.opacity = '0';
        setTimeout(() => preloader.style.display = 'none', 600);
    }, 1200);

    // ნავიგაციის სტილის მართვა სქროლვისას
    window.addEventListener('scroll', () => {
        const navbar = document.getElementById('main-navbar');
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
        detectActiveSectionOnScroll();
    });

    // საწყისი მონაცემების შენახვა და რეპროდუქცია
    commitStateToStorage();
    buildCategoryTabs();
    renderCustomerMenu();
    synchronizeBadges();
    buildTestimonials();
});

// მონაცემების სინქრონიზაცია Local Storage-თან
function commitStateToStorage() {
    localStorage.setItem('gemoplus_products', JSON.stringify(appProducts));
    localStorage.setItem('gemoplus_cart', JSON.stringify(appCart));
    localStorage.setItem('gemoplus_favorites', JSON.stringify(appFavorites));
    localStorage.setItem('gemoplus_orders', JSON.stringify(appOrders));
    localStorage.setItem('gemoplus_reservations', JSON.stringify(appReservations));
    localStorage.setItem('gemoplus_customers', JSON.stringify(appCustomers));
}

// შეტყობინებების სისტემა (Toast Notification Engine)
function showToast(message, type = 'success') {
    const container = document.getElementById('toast-container');
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    
    let icon = 'fa-check-circle';
    if(type === 'error') icon = 'fa-exclamation-circle';
    
    toast.innerHTML = `<i class="fas ${icon}"></i> <span>${message}</span>`;
    container.appendChild(toast);
    
    setTimeout(() => {
        toast.style.animation = 'slideIn 0.3s reverse forwards';
        setTimeout(() => toast.remove(), 300);
    }, 3500);
}

// ნავიგაციის ლინკების აქტიური სტატუსის ავტომატური გადართვა სქროლვისას
function detectActiveSectionOnScroll() {
    const sections = document.querySelectorAll('section');
    const navItems = document.querySelectorAll('.nav-link-item');
    let currentId = '';

    sections.forEach(section => {
        const sectionTop = section.offsetTop - 100;
        if (window.scrollY >= sectionTop) {
            currentId = section.getAttribute('id');
        }
    });

    navItems.forEach(item => {
        item.classList.remove('active');
        if (item.getAttribute('href') === `#${currentId}`) {
            item.classList.add('active');
        }
    });
}

// მობილური ნავიგაციის მენიუ (Burger Menu Trigger)
function toggleMobileMenu() {
    const navLinks = document.getElementById('nav-links');
    const burger = document.getElementById('burger-menu');
    navLinks.classList.toggle('active');
    burger.classList.toggle('toggle');
}

/* ==========================================================================
   3. CUSTOMER PLATFORM LOGIC (MENU, SEARCH, CART, FAV)
   ========================================================================== */

// მენიუს კატეგორიების ჩანართების აგება
function buildCategoryTabs() {
    const container = document.getElementById('category-tabs-container');
    const categories = ['all', 'ხინკალი', 'ხაჭაპური', 'მწვადი', 'სალათები', 'დესერტები', 'სასმელები'];
    
    container.innerHTML = categories.map(cat => {
        const label = cat === 'all' ? 'ყველა კერძი' : cat;
        const activeClass = cat === selectedCategory ? 'active' : '';
        return `<button class="tab-btn ${activeClass}" onclick="selectCategoryFilter('${cat}')">${label}</button>`;
    }).join('');
}

function selectCategoryFilter(category) {
    selectedCategory = category;
    buildCategoryTabs();
    renderCustomerMenu();
}

// კლიენტის მენიუს რენდერი (საძიებო კრიტერიუმებისა და ფილტრების გათვალისწინებით)
function handleMenuSearchAndFilter() {
    renderCustomerMenu();
}

function renderCustomerMenu() {
    const displayGrid = document.getElementById('menu-products-display');
    const query = document.getElementById('menu-search-input').value.toLowerCase();
    
    displayGrid.innerHTML = '';
    
    const filtered = appProducts.filter(item => {
        const matchCat = (selectedCategory === 'all' || item.category === selectedCategory);
        const matchQuery = (item.name.toLowerCase().includes(query) || item.desc.toLowerCase().includes(query));
        return matchCat && matchQuery;
    });

    if(filtered.length === 0) {
        displayGrid.innerHTML = `<div style="grid-column: 1/-1; text-align: center; padding: 40px; color: var(--text-muted-gray);">კერძები მოცემული პარამეტრებით ვერ მოიძებნა.</div>`;
        return;
    }

    filtered.forEach(product => {
        const isFav = appFavorites.includes(product.id);
        const card = document.createElement('div');
        card.className = 'product-card glass-card';
        card.innerHTML = `
            <div class="product-card-img-wrapper">
                <img src="${product.img}" alt="${product.name}">
            </div>
            <div class="product-card-body">
                <div class="product-card-title-row">
                    <h3>${product.name}</h3>
                    <span class="p-price">${product.price.toFixed(2)} ₾</span>
                </div>
                <p class="product-card-desc">${product.desc}</p>
                <div class="product-card-footer">
                    <button class="p-fav-btn ${isFav ? 'active' : ''}" onclick="toggleFavorite(${product.id})" title="რჩეულებში დამატება">
                        <i class="${isFav ? 'fas' : 'far'} fa-heart"></i>
                    </button>
                    <button class="btn btn-gold" onclick="addProductToCart(${product.id})">კალათაში დამატება</button>
                </div>
            </div>
        `;
        displayGrid.appendChild(card);
    });
}

// კალათის გვერდითა პანელის ჩართვა/გამორთვა
function toggleCartSidebar() {
    document.getElementById('cart-sidebar').classList.toggle('active');
    document.getElementById('cart-sidebar-overlay').classList.toggle('active');
    renderCartItems();
}

// კალათაში პროდუქტის დამატება
function addProductToCart(productId) {
    const existing = appCart.find(item => item.id === productId);
    if(existing) {
        existing.quantity++;
    } else {
        const prod = appProducts.find(p => p.id === productId);
        if(prod) appCart.push({ ...prod, quantity: 1 });
    }
    commitStateToStorage();
    synchronizeBadges();
    showToast("კერძი წარმატებით დაემატა კალათაში!");
}

// კალათაში რაოდენობის შეცვლა
function alterCartQty(productId, delta) {
    const idx = appCart.findIndex(item => item.id === productId);
    if(idx !== -1) {
        appCart[idx].quantity += delta;
        if(appCart[idx].quantity <= 0) {
            appCart.splice(idx, 1);
        }
        commitStateToStorage();
        synchronizeBadges();
        renderCartItems();
    }
}

// პროდუქტის სრული წაშლა კალათიდან
function dropCartItem(productId) {
    appCart = appCart.filter(item => item.id !== productId);
    commitStateToStorage();
    synchronizeBadges();
    renderCartItems();
}

// კალათის ელემენტების რენდერი
function renderCartItems() {
    const container = document.getElementById('cart-sidebar-items');
    container.innerHTML = '';
    
    let total = 0;
    appCart.forEach(item => {
        total += item.price * item.quantity;
        const el = document.createElement('div');
        el.className = 'cart-item';
        el.innerHTML = `
            <img src="${item.img}" class="cart-item-img" alt="${item.name}">
            <div class="cart-item-details">
                <h4>${item.name}</h4>
                <p>${item.price.toFixed(2)} ₾</p>
                <div class="cart-item-qty-ctrl">
                    <button onclick="alterCartQty(${item.id}, -1)">-</button>
                    <span>${item.quantity}</span>
                    <button onclick="alterCartQty(${item.id}, 1)">+</button>
                </div>
            </div>
            <i class="fas fa-trash cart-item-remove" onclick="dropCartItem(${item.id})"></i>
        `;
        container.appendChild(el);
    });

    document.getElementById('cart-total-amount').innerText = `${total.toFixed(2)} ₾`;
}

// ბეიჯების განახლება (Badge Sync)
function synchronizeBadges() {
    const totalQty = appCart.reduce((sum, item) => sum + item.quantity, 0);
    document.getElementById('cart-badge').innerText = totalQty;
    document.getElementById('fav-badge').innerText = appFavorites.length;
}

// რჩეულების მენეჯმენტი (Favorites Engine)
function toggleFavorite(id) {
    if(appFavorites.includes(id)) {
        appFavorites = appFavorites.filter(fId => fId !== id);
        showToast("წაიშალა რჩეულებიდან", "error");
    } else {
        appFavorites.push(id);
        showToast("დაემატა რჩეულებში!", "success");
    }
    commitStateToStorage();
    synchronizeBadges();
    renderCustomerMenu();
}

function toggleFavoritesModal() {
    const modal = document.getElementById('favorites-modal');
    modal.classList.toggle('active');
    if(modal.classList.contains('active')) {
        const body = document.getElementById('favorites-modal-body');
        body.innerHTML = '<div class="fav-list-grid"></div>';
        const grid = body.querySelector('.fav-list-grid');
        
        const favProducts = appProducts.filter(p => appFavorites.includes(p.id));
        if(favProducts.length === 0) {
            body.innerHTML = '<p style="text-align:center; color: var(--text-muted-gray);">რჩეული კერძების სია ცარიელია.</p>';
            return;
        }
        
        favProducts.forEach(p => {
            const el = document.createElement('div');
            el.className = 'fav-item-mini glass-card';
            el.innerHTML = `
                <img src="${p.img}" alt="${p.name}">
                <div class="fav-item-mini-info">
                    <h5>${p.name}</h5>
                    <p>${p.price.toFixed(2)} ₾</p>
                </div>
            `;
            grid.appendChild(el);
        });
    }
}

/* ==========================================================================
   4. CHECKOUT SYSTEM & RESERVATIONS
   ========================================================================== */
function openCheckoutPage() {
    if(appCart.length === 0) {
        showToast("თქვენი კალათა ცარიელია შეკვეთის გასაფორმებლად!", "error");
        return;
    }
    document.getElementById('checkout-modal').classList.add('active');
    
    // შეჯამების გამოტანა
    const container = document.getElementById('checkout-summary-items');
    container.innerHTML = '';
    let grandTotal = 0;
    
    appCart.forEach(item => {
        grandTotal += item.price * item.quantity;
        container.innerHTML += `
            <div class="summary-item-mini">
                <span>${item.name} (x${item.quantity})</span>
                <span>${(item.price * item.quantity).toFixed(2)} ₾</span>
            </div>
        `;
    });
    document.getElementById('checkout-summary-total').innerText = `${grandTotal.toFixed(2)} ₾`;
}

function closeCheckoutPage() {
    document.getElementById('checkout-modal').classList.remove('active');
}

// შეკვეთის საბოლოო გაგზავნა
function submitFinalOrder(event) {
    event.preventDefault();
    
    const clientName = document.getElementById('chk-name').value;
    const clientPhone = document.getElementById('chk-phone').value;
    const clientAddress = document.getElementById('chk-address').value;
    
    const grandTotal = appCart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const orderId = `#${Math.floor(1000 + Math.random() * 9000)}`;
    
    const orderObj = {
        id: orderId,
        client: clientName,
        address: clientAddress,
        total: grandTotal,
        status: 'pending',
        date: new Date().toISOString().split('T')[0]
    };
    
    appOrders.push(orderObj);
    
    // კლიენტის ბაზაში დამატება/განახლება
    const uExist = appCustomers.find(c => c.phone === clientPhone);
    if(!uExist) {
        appCustomers.push({ name: clientName, phone: clientPhone, lastActive: orderObj.date });
    } else {
        uExist.lastActive = orderObj.date;
    }
    
    // კალათის გასუფთავება
    appCart = [];
    commitStateToStorage();
    synchronizeBadges();
    closeCheckoutPage();
    toggleCartSidebar();
    
    showToast(`შეკვეთა ${orderId} წარმატებით გაფორმდა!`, "success");
}

// მაგიდის ჯავშნის დამუშავება
function handleReservationSubmit(event) {
    event.preventDefault();
    const name = document.getElementById('res-name').value;
    const phone = document.getElementById('res-phone').value;
    const date = document.getElementById('res-date').value;
    const time = document.getElementById('res-time').value;
    const guests = document.getElementById('res-guests').value;
    
    appReservations.push({ id: Date.now(), name, phone, date, time, guests });
    commitStateToStorage();
    
    showToast("მაგიდა წარმატებით დაიჯავშნა. გელით რესტორანში!", "success");
    document.getElementById('reservation-form').reset();
}

function handleContactSubmit(e) {
    e.preventDefault();
    showToast("თქვენი შეტყობინება წარმატებით გაიგზავნა!", "success");
    document.getElementById('contact-form').reset();
}

/* ==========================================================================
   5. STATIC REVIEWS BUILDER
   ========================================================================== */
function buildTestimonials() {
    const data = [
        { name: "ნიკოლოზ ცინცაძე", role: "კულინარიული კრიტიკოსი", txt: "ბათუმში საუკეთესო ხინკალი ნამდვილად აქაა. ცომის სისქე და ხორცის ბულიონი იდეალურადაა დაბალანსებული. საოცარი გარემოა." },
        { name: "ელენე ახვლედიანი", role: "ლოკალური გიდი", txt: "Dark Luxury დიზაინი და მომსახურების ხარისხი უმაღლეს დონეზეა. აჭარული ხაჭაპური სრულიად განსხვავებული და გემრიელია." },
        { name: "ალექსანდრე მილერი", role: "სტუმარი", txt: "ადმინისტრაციული ონლაინ სისტემა და შეკვეთის სისწრაფე გასაოცარია. ონლაინ მიწოდება მუშაობს უშეცდომოდ!" }
    ];
    const container = document.getElementById('testimonials-container');
    container.innerHTML = data.map(t => `
        <div class="testimonial-card glass-card">
            <div class="t-stars"><i class="fas fa-star"></i><i class="fas fa-star"></i><i class="fas fa-star"></i><i class="fas fa-star"></i><i class="fas fa-star"></i></div>
            <p>"${t.txt}"</p>
            <div class="t-user">
                <div class="t-avatar"><i class="fas fa-user"></i></div>
                <div class="t-info"><h5>${t.name}</h5><span>${t.role}</span></div>
            </div>
        </div>
    `).join('');
}

/* ==========================================================================
   6. PREMIUM SECURE ADMIN MANAGEMENT PANEL
   ========================================================================== */
function openAdminModal() { document.getElementById('admin-login-modal').classList.add('active'); }
function closeAdminModal() { document.getElementById('admin-login-modal').classList.remove('active'); }

function handleAdminLogin(event) {
    event.preventDefault();
    const user = document.getElementById('admin-username').value;
    const pass = document.getElementById('admin-password').value;
    
    if(user === 'admin' && pass === 'admin123') {
        showToast("ავტორიზაცია წარმატებულია!", "success");
        closeAdminModal();
        document.getElementById('admin-dashboard-view').classList.add('active');
        initAdminPlatform();
    } else {
        showToast("არასწორი მომხმარებელი ან პაროლი!", "error");
    }
}

function logoutAdmin() {
    document.getElementById('admin-dashboard-view').classList.remove('active');
    showToast("სისტემიდან გამოსვლა შესრულებულია.");
}

function switchAdminSection(sectionId, element) {
    document.querySelectorAll('.admin-section-content').forEach(s => s.classList.remove('active-section'));
    document.querySelectorAll('.admin-nav-item').forEach(i => i.classList.remove('active'));
    
    document.getElementById(`admin-sec-${sectionId}`).classList.add('active-section');
    element.classList.add('active');
    
    const titles = { dashboard: 'ანალიტიკა და გრაფიკები', products: 'პროდუქტების მართვა (CRUD)', orders: 'შეკვეთების კონტროლი', customers: 'კლიენტთა რეესტრი', reservations: 'მაგიდების ჯავშნები' };
    document.getElementById('admin-current-section-title').innerText = `მართვის პანელი / ${titles[sectionId]}`;
    
    if(sectionId === 'dashboard') rebuildAnalyticsCharts();
}

function initAdminPlatform() {
    // სტატისტიკების გაანგარიშება
    const revenue = appOrders.reduce((sum, o) => sum + o.total, 0);
    document.getElementById('stat-total-revenue').innerText = `${revenue.toFixed(2)} ₾`;
    document.getElementById('stat-total-orders').innerText = appOrders.length;
    document.getElementById('stat-total-customers').innerText = appCustomers.length;
    document.getElementById('stat-total-reservations').innerText = appReservations.length;
    
    renderAdminProductsTable();
    renderAdminOrdersTable();
    renderAdminCustomersTable();
    renderAdminReservationsTable();
    rebuildAnalyticsCharts();
}

// Chart.js რეალიზაცია რეალური მონაცემებით
function rebuildAnalyticsCharts() {
    const ctx = document.getElementById('revenueChart').getContext('2d');
    if(salesChartInstance) salesChartInstance.destroy();
    
    const labels = appOrders.map(o => o.id);
    const dataValues = appOrders.map(o => o.total);
    
    salesChartInstance = new Chart(ctx, {
        type: 'line',
        data: {
            labels: labels,
            datasets: [{
                label: 'შეკვეთის თანხა (₾)',
                data: dataValues,
                borderColor: '#c5a880',
                backgroundColor: 'rgba(197, 168, 128, 0.1)',
                borderWidth: 2,
                fill: true,
                tension: 0.3
            }]
        },
        options: {
            responsive: true,
            plugins: { legend: { labels: { color: '#ffffff' } } },
            scales: {
                x: { grid: { color: 'rgba(255,255,255,0.05)' }, ticks: { color: '#ffffff' } },
                y: { grid: { color: 'rgba(255,255,255,0.05)' }, ticks: { color: '#ffffff' } }
            }
        }
    });
}

// CRUD: პროდუქტების ცხრილის ფორმირება
function renderAdminProductsTable() {
    const tbody = document.getElementById('admin-products-table-body');
    tbody.innerHTML = '';
    appProducts.forEach(p => {
        tbody.innerHTML += `
            <tr>
                <td><img src="${p.img}" class="admin-table-img-mini"></td>
                <td><strong>${p.name}</strong></td>
                <td>${p.category}</td>
                <td>${p.price.toFixed(2)} ₾</td>
                <td>
                    <button class="action-icon-btn edit" onclick="startEditProduct(${p.id})"><i class="fas fa-edit"></i></button>
                    <button class="action-icon-btn delete" onclick="deleteProductFromAdmin(${p.id})"><i class="fas fa-trash"></i></button>
                </td>
            </tr>
        `;
    });
}

function handleProductFormSubmit(e) {
    e.preventDefault();
    const editId = document.getElementById('edit-product-id').value;
    const name = document.getElementById('adm-p-name').value;
    const category = document.getElementById('adm-p-category').value;
    const price = parseFloat(document.getElementById('adm-p-price').value);
    const img = document.getElementById('adm-p-image').value;
    const desc = document.getElementById('adm-p-desc').value;

    if(editId) {
        // რედაქტირება
        const idx = appProducts.findIndex(p => p.id === parseInt(editId));
        if(idx !== -1) appProducts[idx] = { id: parseInt(editId), name, category, price, img, desc };
        showToast("პროდუქტი განახლდა");
    } else {
        // ახლის დამატება
        appProducts.push({ id: Date.now(), name, category, price, img, desc });
        showToast("ახალი კერძი დაემატა მენიუში");
    }
    commitStateToStorage();
    resetProductForm();
    renderAdminProductsTable();
    renderCustomerMenu();
}

function startEditProduct(id) {
    const p = appProducts.find(prod => prod.id === id);
    if(!p) return;
    document.getElementById('edit-product-id').value = p.id;
    document.getElementById('adm-p-name').value = p.name;
    document.getElementById('adm-p-category').value = p.category;
    document.getElementById('adm-p-price').value = p.price;
    document.getElementById('adm-p-image').value = p.img;
    document.getElementById('adm-p-desc').value = p.desc;
    document.getElementById('product-form-title').innerText = "კერძის რედაქტირება";
    document.getElementById('btn-submit-product').innerText = "განახლება";
}

function resetProductForm() {
    document.getElementById('admin-product-form').reset();
    document.getElementById('edit-product-id').value = '';
    document.getElementById('product-form-title').innerText = "ახალი კერძის დამატება";
    document.getElementById('btn-submit-product').innerText = "შენახვა";
}

function deleteProductFromAdmin(id) {
    appProducts = appProducts.filter(p => p.id !== id);
    commitStateToStorage();
    renderAdminProductsTable();
    renderCustomerMenu();
    showToast("კერძი წაიშალა ბაზიდან", "error");
}

// შეკვეთების ცხრილი
function renderAdminOrdersTable() {
    const tbody = document.getElementById('admin-orders-table-body');
    tbody.innerHTML = '';
    appOrders.forEach(o => {
        const badgeClass = o.status === 'pending' ? 'pending' : 'completed';
        const badgeText = o.status === 'pending' ? 'მუშავდება' : 'მიწოდებულია';
        tbody.innerHTML += `
            <tr>
                <td><strong>${o.id}</strong></td>
                <td>${o.client}</td>
                <td>${o.address}</td>
                <td><strong>${o.total.toFixed(2)} ₾</strong></td>
                <td><span class="status-badge ${badgeClass}">${badgeText}</span></td>
                <td>
                    ${o.status === 'pending' ? `<button class="action-icon-btn edit" onclick="approveOrder('${o.id}')" title="დასრულება"><i class="fas fa-check"></i></button>` : ''}
                    <button class="action-icon-btn delete" onclick="deleteOrder('${o.id}')"><i class="fas fa-trash"></i></button>
                </td>
            </tr>
        `;
    });
}

function approveOrder(id) {
    const o = appOrders.find(ord => ord.id === id);
    if(o) o.status = 'completed';
    commitStateToStorage();
    renderAdminOrdersTable();
    initAdminPlatform();
    showToast("შეკვეთის სტატუსი განახლდა!");
}

function deleteOrder(id) {
    appOrders = appOrders.filter(ord => ord.id !== id);
    commitStateToStorage();
    renderAdminOrdersTable();
    initAdminPlatform();
}

// კლიენტების ცხრილი
function renderAdminCustomersTable() {
    const tbody = document.getElementById('admin-customers-table-body');
    tbody.innerHTML = '';
    appCustomers.forEach(c => {
        tbody.innerHTML += `<tr><td><strong>${c.name}</strong></td><td>${c.phone}</td><td>${c.lastActive}</td></tr>`;
    });
}

// ჯავშნების ცხრილი
function renderAdminReservationsTable() {
    const tbody = document.getElementById('admin-reservations-table-body');
    tbody.innerHTML = '';
    appReservations.forEach(r => {
        tbody.innerHTML += `
            <tr>
                <td><strong>${r.name}</strong></td>
                <td>${r.phone}</td>
                <td>${r.date}</td>
                <td>${r.time}</td>
                <td><span class="status-badge completed">${r.guests} კაცი</span></td>
                <td><button class="action-icon-btn delete" onclick="deleteReservation(${r.id})"><i class="fas fa-times"></i></button></td>
            </tr>
        `;
    });
}

function deleteReservation(id) {
    appReservations = appReservations.filter(r => r.id !== id);
    commitStateToStorage();
    renderAdminReservationsTable();
    initAdminPlatform();
    showToast("ჯავშანი ანულირებულია", "error");
}