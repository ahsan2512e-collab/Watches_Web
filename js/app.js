// ============================================================
// DATA
// ============================================================
const products = [{
    id: 1,
    name: 'Classic Chronograph',
    category: 'men',
    subcategory: 'classic',
    movement: 'automatic',
    price: 299,
    oldPrice: 450,
    rating: 4.5,
    reviews: 142,
    badge: 'Best Seller',
    image: 'https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=400&q=80',
    description: 'A timeless chronograph with automatic movement and classic design.'
}, {
    id: 2,
    name: 'Silver Aura',
    category: 'men',
    subcategory: 'dress',
    movement: 'quartz',
    price: 199,
    oldPrice: 280,
    rating: 4.0,
    reviews: 89,
    badge: 'New',
    image: 'https://images.unsplash.com/photo-1587836374828-4dbafa94cf0e?w=400&q=80',
    description: 'Elegant silver timepiece with quartz precision and refined aesthetics.'
}, {
    id: 3,
    name: 'Royal Gold Edition',
    category: 'men',
    subcategory: 'luxury',
    movement: 'automatic',
    price: 549,
    oldPrice: 720,
    rating: 5.0,
    reviews: 213,
    badge: 'Premium',
    image: 'https://images.unsplash.com/photo-1614164185128-e4ec99c436f7?w=400&q=80',
    description: 'Luxury gold timepiece with automatic movement and premium craftsmanship.'
}, {
    id: 4,
    name: 'Black Ops Pro',
    category: 'men',
    subcategory: 'sport',
    movement: 'automatic',
    price: 349,
    oldPrice: 520,
    rating: 4.5,
    reviews: 167,
    badge: 'Sale',
    image: 'https://images.unsplash.com/photo-1542496658-e33a6d0d50f6?w=400&q=80',
    description: 'Rugged sport chronograph built for performance and durability.'
}, {
    id: 5,
    name: 'Diver\'s Edge',
    category: 'men',
    subcategory: 'sport',
    movement: 'quartz',
    price: 279,
    oldPrice: null,
    rating: 4.0,
    reviews: 56,
    badge: null,
    image: 'https://images.unsplash.com/photo-1542496658-e33a6d0d50f6?w=400&q=80',
    description: 'Professional diver\'s watch with water resistance and bold style.'
}, {
    id: 6,
    name: 'Gold Leaf',
    category: 'men',
    subcategory: 'dress',
    movement: 'automatic',
    price: 459,
    oldPrice: null,
    rating: 5.0,
    reviews: 98,
    badge: 'Exclusive',
    image: 'https://images.unsplash.com/photo-1587836374828-4dbafa94cf0e?w=400&q=80',
    description: 'Sophisticated dress watch with gold leaf detailing and automatic movement.'
}, {
    id: 7,
    name: 'Sky Commander',
    category: 'men',
    subcategory: 'pilot',
    movement: 'automatic',
    price: 389,
    oldPrice: 490,
    rating: 4.5,
    reviews: 134,
    badge: 'Sale',
    image: 'https://images.unsplash.com/photo-1614164185128-e4ec99c436f7?w=400&q=80',
    description: 'Pilot-inspired timepiece with bold dial and automatic movement.'
}, {
    id: 8,
    name: 'Heritage Silver',
    category: 'men',
    subcategory: 'classic',
    movement: 'quartz',
    price: 219,
    oldPrice: null,
    rating: 4.0,
    reviews: 72,
    badge: null,
    image: 'https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=400&q=80',
    description: 'Classic silver watch with quartz movement and timeless appeal.'
}, {
    id: 9,
    name: 'Pilot Navigator',
    category: 'men',
    subcategory: 'pilot',
    movement: 'automatic',
    price: 329,
    oldPrice: null,
    rating: 4.0,
    reviews: 43,
    badge: 'New',
    image: 'https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=400&q=80',
    description: 'Navigation-inspired pilot watch with automatic movement.'
}, {
    id: 10,
    name: 'Steel Chrono',
    category: 'men',
    subcategory: 'sport',
    movement: 'quartz',
    price: 249,
    oldPrice: 310,
    rating: 5.0,
    reviews: 78,
    badge: 'Sale',
    image: 'https://images.unsplash.com/photo-1587836374828-4dbafa94cf0e?w=400&q=80',
    description: 'Durable steel chronograph with quartz precision.'
}, {
    id: 11,
    name: 'Heritage Gold',
    category: 'men',
    subcategory: 'luxury',
    movement: 'mechanical',
    price: 679,
    oldPrice: null,
    rating: 4.5,
    reviews: 112,
    badge: 'Premium',
    image: 'https://images.unsplash.com/photo-1614164185128-e4ec99c436f7?w=400&q=80',
    description: 'Mechanical masterpiece with gold accents and heritage design.'
}, {
    id: 12,
    name: 'Deep Diver',
    category: 'men',
    subcategory: 'sport',
    movement: 'automatic',
    price: 399,
    oldPrice: null,
    rating: 4.0,
    reviews: 34,
    badge: null,
    image: 'https://images.unsplash.com/photo-1542496658-e33a6d0d50f6?w=400&q=80',
    description: 'Professional deep diver with automatic movement and rugged build.'
}, {
    id: 13,
    name: 'Rose Gold Trim',
    category: 'women',
    subcategory: 'dress',
    movement: 'quartz',
    price: 489,
    oldPrice: null,
    rating: 5.0,
    reviews: 95,
    badge: 'Exclusive',
    image: 'https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=400&q=80',
    description: 'Elegant women\'s watch with rose gold trim and quartz precision.'
}, {
    id: 14,
    name: 'Classic White',
    category: 'women',
    subcategory: 'classic',
    movement: 'quartz',
    price: 189,
    oldPrice: null,
    rating: 4.0,
    reviews: 61,
    badge: null,
    image: 'https://images.unsplash.com/photo-1587836374828-4dbafa94cf0e?w=400&q=80',
    description: 'Classic white dial watch for women with quartz movement.'
}, {
    id: 15,
    name: 'Lunar Eclipse',
    category: 'women',
    subcategory: 'luxury',
    movement: 'automatic',
    price: 599,
    oldPrice: 780,
    rating: 4.5,
    reviews: 147,
    badge: 'Premium',
    image: 'https://images.unsplash.com/photo-1614164185128-e4ec99c436f7?w=400&q=80',
    description: 'Luxury women\'s watch with moon phase complication and automatic movement.'
}, {
    id: 16,
    name: 'Sportivo',
    category: 'women',
    subcategory: 'sport',
    movement: 'quartz',
    price: 259,
    oldPrice: 320,
    rating: 4.0,
    reviews: 53,
    badge: 'Sale',
    image: 'https://images.unsplash.com/photo-1542496658-e33a6d0d50f6?w=400&q=80',
    description: 'Sporty women\'s watch with quartz movement and vibrant design.'
}, {
    id: 17,
    name: 'Elegance Pearl',
    category: 'women',
    subcategory: 'dress',
    movement: 'quartz',
    price: 349,
    oldPrice: null,
    rating: 4.5,
    reviews: 88,
    badge: 'New',
    image: 'https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=400&q=80',
    description: 'Elegant dress watch with pearl dial and quartz movement.'
}, {
    id: 18,
    name: 'Aviator Lady',
    category: 'women',
    subcategory: 'pilot',
    movement: 'automatic',
    price: 419,
    oldPrice: null,
    rating: 4.0,
    reviews: 47,
    badge: null,
    image: 'https://images.unsplash.com/photo-1587836374828-4dbafa94cf0e?w=400&q=80',
    description: 'Women\'s pilot watch with automatic movement and bold design.'
}, {
    id: 19,
    name: 'Vintage Classic',
    category: 'men',
    subcategory: 'classic',
    movement: 'mechanical',
    price: 499,
    oldPrice: 620,
    rating: 4.5,
    reviews: 176,
    badge: 'Best Seller',
    image: 'https://images.unsplash.com/photo-1614164185128-e4ec99c436f7?w=400&q=80',
    description: 'Vintage-inspired mechanical watch with classic design language.'
}, {
    id: 20,
    name: 'Ocean Master',
    category: 'men',
    subcategory: 'sport',
    movement: 'automatic',
    price: 459,
    oldPrice: null,
    rating: 4.0,
    reviews: 92,
    badge: null,
    image: 'https://images.unsplash.com/photo-1542496658-e33a6d0d50f6?w=400&q=80',
    description: 'Ocean-inspired diver with automatic movement and water resistance.'
}, {
    id: 21,
    name: 'Royal Flush',
    category: 'men',
    subcategory: 'luxury',
    movement: 'automatic',
    price: 799,
    oldPrice: 1050,
    rating: 5.0,
    reviews: 231,
    badge: 'Premium',
    image: 'https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=400&q=80',
    description: 'Ultra-luxury automatic watch with premium materials and finishing.'
}, {
    id: 22,
    name: 'Pilot Pro',
    category: 'men',
    subcategory: 'pilot',
    movement: 'automatic',
    price: 369,
    oldPrice: null,
    rating: 4.5,
    reviews: 67,
    badge: 'New',
    image: 'https://images.unsplash.com/photo-1587836374828-4dbafa94cf0e?w=400&q=80',
    description: 'Professional pilot watch with automatic movement and aviation heritage.'
}, {
    id: 23,
    name: 'Dress Code',
    category: 'men',
    subcategory: 'dress',
    movement: 'quartz',
    price: 229,
    oldPrice: 290,
    rating: 4.0,
    reviews: 54,
    badge: 'Sale',
    image: 'https://images.unsplash.com/photo-1614164185128-e4ec99c436f7?w=400&q=80',
    description: 'Sophisticated dress watch with quartz movement and refined styling.'
}, {
    id: 24,
    name: 'Gold Standard',
    category: 'men',
    subcategory: 'luxury',
    movement: 'mechanical',
    price: 899,
    oldPrice: null,
    rating: 5.0,
    reviews: 189,
    badge: 'Exclusive',
    image: 'https://images.unsplash.com/photo-1542496658-e33a6d0d50f6?w=400&q=80',
    description: 'The gold standard of luxury — mechanical movement and 18k gold plating.'
}];

// ============================================================
// STATE
// ============================================================
let cart = JSON.parse(localStorage.getItem('goldenDialCart')) || [];
let wishlist = JSON.parse(localStorage.getItem('goldenDialWishlist')) || [];
let currentCategory = 'all';
let currentPage = 1;
const itemsPerPage = 9;

// ============================================================
// HELPERS
// ============================================================
function getProduct(id) {
    return products.find(p => p.id === id);
}

function formatPrice(p) {
    return '$' + p;
}

function renderStars(rating) {
    const full = Math.floor(rating);
    const half = rating % 1 >= 0.5 ? 1 : 0;
    const empty = 5 - full - half;
    let html = '';
    for (let i = 0; i < full; i++) html += '<i class="fa-solid fa-star"></i>';
    if (half) html += '<i class="fa-solid fa-star-half-stroke"></i>';
    for (let i = 0; i < empty; i++) html += '<i class="fa-regular fa-star"></i>';
    return html;
}

function isInCart(id) {
    return cart.some(item => item.id === id);
}

function isInWishlist(id) {
    return wishlist.some(item => item.id === id);
}

function getCartTotal() {
    return cart.reduce((sum, item) => sum + item.price * item.qty, 0);
}

function getCartCount() {
    return cart.reduce((sum, item) => sum + item.qty, 0);
}

function updateCartBadge() {
    const badge = document.getElementById('cartBadge');
    if (badge) badge.textContent = getCartCount();
}

function saveCart() {
    localStorage.setItem('goldenDialCart', JSON.stringify(cart));
    updateCartBadge();
}

function saveWishlist() {
    localStorage.setItem('goldenDialWishlist', JSON.stringify(wishlist));
}

// ============================================================
// TOAST
// ============================================================
function showToast(message, icon = 'fa-check-circle') {
    const container = document.getElementById('toastContainer');
    if (!container) return;
    const toast = document.createElement('div');
    toast.className = 'toast-custom';
    toast.innerHTML = `
        <i class="fa-solid ${icon} toast-icon"></i>
        <span class="toast-msg">${message}</span>
    `;
    container.appendChild(toast);
    setTimeout(() => {
        toast.style.opacity = '0';
        toast.style.transform = 'translateY(20px)';
        setTimeout(() => toast.remove(), 400);
    }, 3000);
}

// ============================================================
// PRODUCT CARD RENDER
// ============================================================
function renderProductCard(product, container, colClass = 'col-lg-3 col-md-6') {
    const col = document.createElement('div');
    col.className = colClass;

    const inCart = isInCart(product.id);
    const inWish = isInWishlist(product.id);

    col.innerHTML = `
        <div class="product-card">
            <div class="product-img">
                ${product.badge ? `<span class="product-badge">${product.badge}</span>` : ''}
                <a class="product-wishlist ${inWish ? 'liked' : ''}" onclick="event.stopPropagation(); toggleWishlist(${product.id})" title="Wishlist">
                    <i class="fa-${inWish ? 'solid' : 'regular'} fa-heart"></i>
                </a>
                <img src="${product.image}" alt="${product.name}">
            </div>
            <div class="card-body">
                <div class="product-category">${product.category} • ${product.movement}</div>
                <h5>${product.name}</h5>
                <div class="rating">
                    ${renderStars(product.rating)}
                    <span>(${product.reviews})</span>
                </div>
                <div class="price">
                    ${formatPrice(product.price)}
                    ${product.oldPrice ? `<span class="old-price">${formatPrice(product.oldPrice)}</span>` : ''}
                </div>
                <button class="btn-gold-sm ${inCart ? 'in-cart' : ''}" onclick="handleAddToCart(${product.id})">
                    <i class="fa-solid ${inCart ? 'fa-check' : 'fa-cart-plus'} me-2"></i>
                    ${inCart ? 'In Cart' : 'Add to Cart'}
                </button>
            </div>
        </div>
    `;
    container.appendChild(col);
}

// ============================================================
// CORE CART ACTION
// ============================================================
function handleAddToCart(id) {
    const p = getProduct(id);
    if (!p) return;

    const idx = cart.findIndex(item => item.id === id);
    if (idx > -1) {
        cart.splice(idx, 1);
        showToast(`Removed ${p.name} from cart`, 'fa-trash-can');
    } else {
        cart.push({ id: p.id, qty: 1, price: p.price });
        showToast(`${p.name} added to cart!`, 'fa-cart-plus');
    }

    saveCart();
    // Re-render all product views on the current page
    refreshAllProductViews();
    // If cart page is active, re-render it (handled separately)
    if (document.getElementById('cartContent')) {
        renderCart();
    }
}

// ============================================================
// RENDER FUNCTIONS (called from specific pages)
// ============================================================
function renderBestSellers() {
    const container = document.getElementById('bestSellersGrid');
    if (!container) return;
    container.innerHTML = '';
    const best = products.filter(p => p.badge === 'Best Seller' || p.badge === 'Premium').slice(0, 4);
    best.forEach(p => renderProductCard(p, container));
}

function renderHomeAllWatches() {
    const container = document.getElementById('homeAllWatches');
    if (!container) return;
    container.innerHTML = '';
    const watchList = products.filter(p => p.category === 'men').slice(0, 4);
    watchList.forEach(p => renderProductCard(p, container));
}

function renderShopProducts() {
    const grid = document.getElementById('shopProductGrid');
    const pagination = document.getElementById('shopPagination');
    if (!grid) return;
    grid.innerHTML = '';

    const filtered = getFilteredProducts();
    const totalPages = Math.ceil(filtered.length / itemsPerPage);
    if (currentPage > totalPages) currentPage = totalPages || 1;
    const start = (currentPage - 1) * itemsPerPage;
    const pageItems = filtered.slice(start, start + itemsPerPage);

    if (pageItems.length === 0) {
        grid.innerHTML = `<div class="col-12 text-center text-white-50 py-5"><i class="fa-regular fa-clock" style="font-size:3rem;"></i><p class="mt-3">No products match your filters.</p></div>`;
    } else {
        pageItems.forEach(p => renderProductCard(p, grid, 'col-md-6 col-xl-4'));
    }

    // Pagination
    if (pagination) {
        pagination.innerHTML = '';
        if (totalPages > 1) {
            let html = '';
            html += `<li class="page-item ${currentPage === 1 ? 'disabled' : ''}">
                        <a class="page-link bg-dark text-secondary border-0" href="#" onclick="changeShopPage(${currentPage - 1})">Previous</a>
                    </li>`;
            for (let i = 1; i <= totalPages; i++) {
                html += `<li class="page-item ${i === currentPage ? 'active' : ''}">
                            <a class="page-link ${i === currentPage ? 'bg-gold border-0 text-dark' : 'bg-dark text-white border-0'}" 
                               href="#" onclick="changeShopPage(${i})">${i}</a>
                        </li>`;
            }
            html += `<li class="page-item ${currentPage === totalPages ? 'disabled' : ''}">
                        <a class="page-link bg-dark text-secondary border-0" href="#" onclick="changeShopPage(${currentPage + 1})">Next</a>
                    </li>`;
            pagination.innerHTML = html;
        }
    }
}

function getFilteredProducts() {
    const checked = document.querySelectorAll('.filter-check:checked');
    const selectedCategories = Array.from(checked).map(el => el.value);
    const allSelected = selectedCategories.includes('all');

    const movementRadio = document.querySelector('.filter-radio:checked');
    const movement = movementRadio ? movementRadio.value : 'all';

    const maxPrice = parseInt(document.getElementById('priceRange')?.value) || 800;

    return products.filter(p => {
        if (!allSelected && !selectedCategories.includes(p.category) && !selectedCategories.includes(p.subcategory)) {
            return false;
        }
        if (movement !== 'all' && p.movement !== movement) return false;
        if (p.price > maxPrice) return false;
        return true;
    });
}

function changeShopPage(page) {
    const filtered = getFilteredProducts();
    const totalPages = Math.ceil(filtered.length / itemsPerPage);
    if (page < 1 || page > totalPages) return;
    currentPage = page;
    renderShopProducts();
    window.scrollTo({ top: document.getElementById('shopPage')?.offsetTop - 100 || 0, behavior: 'smooth' });
}

function applyShopFilters() {
    currentPage = 1;
    renderShopProducts();
}

function resetShopFilters() {
    document.querySelectorAll('.filter-check').forEach(el => {
        el.checked = el.value === 'all';
    });
    document.querySelectorAll('.filter-radio').forEach(el => {
        el.checked = el.value === 'all';
    });
    const range = document.getElementById('priceRange');
    if (range) {
        range.value = 800;
        document.getElementById('priceDisplay').textContent = '$800';
    }
    currentPage = 1;
    renderShopProducts();
}

function updatePriceDisplay(val) {
    document.getElementById('priceDisplay').textContent = '$' + val;
}

// ============================================================
// CATEGORIES PAGE
// ============================================================
function renderCategoryProducts(category = 'all') {
    const grid = document.getElementById('categoryProductGrid');
    if (!grid) return;
    grid.innerHTML = '';

    let filtered = category === 'all' ? products : products.filter(p =>
        p.category === category || p.subcategory === category
    );

    if (filtered.length === 0) {
        grid.innerHTML = `<div class="col-12 text-center text-white-50 py-5"><i class="fa-regular fa-clock" style="font-size:3rem;"></i><p class="mt-3">No products in this category.</p></div>`;
        return;
    }

    filtered.forEach(p => renderProductCard(p, grid, 'col-md-4 col-lg-3'));
}

function filterCategory(category, el) {
    currentCategory = category;
    document.querySelectorAll('.category-nav .cat-btn').forEach(btn => btn.classList.remove('active'));
    if (el) el.classList.add('active');
    renderCategoryProducts(category);
}

// ============================================================
// WISHLIST PAGE
// ============================================================
function renderWishlist() {
    const grid = document.getElementById('wishlistGrid');
    const empty = document.getElementById('wishlistEmpty');
    if (!grid) return;
    grid.innerHTML = '';

    if (wishlist.length === 0) {
        if (empty) empty.classList.remove('d-none');
        return;
    }
    if (empty) empty.classList.add('d-none');

    wishlist.forEach(p => renderProductCard(p, grid));
}

// ============================================================
// CART PAGE
// ============================================================
function renderCart() {
    const container = document.getElementById('cartContent');
    if (!container) return;
    if (cart.length === 0) {
        container.innerHTML = `
            <div class="text-center py-5">
                <i class="fa-solid fa-cart-shopping" style="font-size:4rem;color:#444;"></i>
                <h4 class="mt-3 text-white-50">Your cart is empty</h4>
                <p class="text-white-50">Start shopping for your perfect timepiece.</p>
                <a class="btn btn-gold mt-2" href="shop.html">Browse Collection</a>
            </div>
        `;
        return;
    }

    let html = `
        <div class="table-responsive">
            <table class="table text-white">
                <thead>
                    <tr class="text-white-50 border-secondary">
                        <th>Product</th>
                        <th>Price</th>
                        <th>Quantity</th>
                        <th>Total</th>
                        <th></th>
                    </tr>
                </thead>
                <tbody>
    `;

    cart.forEach(item => {
        const p = getProduct(item.id);
        if (!p) return;
        html += `
            <tr class="border-secondary">
                <td>
                    <div class="d-flex align-items-center gap-3">
                        <img src="${p.image}" alt="${p.name}" style="width:60px;height:60px;object-fit:contain;background:#1a1a1a;border-radius:8px;padding:6px;">
                        <div>
                            <div class="fw-bold">${p.name}</div>
                            <div class="small text-white-50">${p.category} • ${p.movement}</div>
                        </div>
                    </div>
                </td>
                <td>${formatPrice(p.price)}</td>
                <td>
                    <div class="d-flex align-items-center gap-2">
                        <button class="btn btn-sm btn-outline-gold" onclick="updateCartQty(${p.id}, -1)">−</button>
                        <span class="px-2">${item.qty}</span>
                        <button class="btn btn-sm btn-outline-gold" onclick="updateCartQty(${p.id}, 1)">+</button>
                    </div>
                </td>
                <td>${formatPrice(p.price * item.qty)}</td>
                <td>
                    <button class="btn btn-sm btn-outline-danger" onclick="removeFromCart(${p.id})">
                        <i class="fa-regular fa-trash-can"></i>
                    </button>
                </td>
            </tr>
        `;
    });

    const total = getCartTotal();
    html += `
                </tbody>
            </table>
        </div>
        <div class="d-flex justify-content-between align-items-center mt-4 flex-wrap gap-3">
            <div>
                <h4 class="gold-text">Total: ${formatPrice(total)}</h4>
                <p class="text-white-50 small">Free shipping on orders over $200</p>
            </div>
            <div class="d-flex gap-3">
                <button class="btn btn-outline-gold" onclick="window.location.href='shop.html'">Continue Shopping</button>
                <button class="btn btn-gold" onclick="checkout()">Proceed to Checkout</button>
            </div>
        </div>
    `;

    container.innerHTML = html;
}

function updateCartQty(id, delta) {
    const item = cart.find(i => i.id === id);
    if (!item) return;
    item.qty += delta;
    if (item.qty <= 0) {
        cart = cart.filter(i => i.id !== id);
    }
    saveCart();
    renderCart();
    refreshAllProductViews();
}

function removeFromCart(id) {
    cart = cart.filter(i => i.id !== id);
    saveCart();
    renderCart();
    refreshAllProductViews();
    showToast('Removed from cart', 'fa-trash-can');
}

function checkout() {
    if (cart.length === 0) return;
    showToast('Order placed successfully! 🎉', 'fa-gem');
    cart = [];
    saveCart();
    renderCart();
    refreshAllProductViews();
}

// ============================================================
// WISHLIST TOGGLE
// ============================================================
function toggleWishlist(id) {
    const p = getProduct(id);
    if (!p) return;
    const idx = wishlist.findIndex(i => i.id === id);
    if (idx > -1) {
        wishlist.splice(idx, 1);
        showToast(`Removed ${p.name} from wishlist`, 'fa-heart');
    } else {
        wishlist.push(p);
        showToast(`${p.name} added to wishlist ❤️`, 'fa-heart');
    }
    saveWishlist();
    refreshAllProductViews();
    if (document.getElementById('wishlistGrid')) {
        renderWishlist();
    }
}

// ============================================================
// REFRESH ALL PRODUCT VIEWS
// ============================================================
function refreshAllProductViews() {
    renderBestSellers();
    renderHomeAllWatches();
    if (document.getElementById('shopProductGrid')) {
        renderShopProducts();
    }
    if (document.getElementById('categoryProductGrid')) {
        renderCategoryProducts(currentCategory);
    }
    if (document.getElementById('wishlistGrid')) {
        renderWishlist();
    }
    // cart badge updated via saveCart
}

// ============================================================
// SEARCH
// ============================================================
function performSearch(query) {
    const container = document.getElementById('searchResults');
    if (!container) return;
    if (!query.trim()) {
        container.innerHTML = '<p class="text-white-50 text-center mt-3">Type to search for watches...</p>';
        return;
    }
    const results = products.filter(p =>
        p.name.toLowerCase().includes(query.toLowerCase()) ||
        p.category.toLowerCase().includes(query.toLowerCase()) ||
        p.subcategory.toLowerCase().includes(query.toLowerCase())
    );
    if (results.length === 0) {
        container.innerHTML = '<p class="text-white-50 text-center mt-3">No watches found.</p>';
        return;
    }
    let html = '';
    results.slice(0, 6).forEach(p => {
        html += `
            <div class="search-result d-flex align-items-center gap-3" onclick="window.location.href='shop.html'">
                <img src="${p.image}" alt="${p.name}">
                <div class="flex-grow-1">
                    <div class="result-name">${p.name}</div>
                    <div class="result-cat">${p.category} • ${p.movement}</div>
                </div>
                <div class="result-price">${formatPrice(p.price)}</div>
            </div>
        `;
    });
    if (results.length > 6) {
        html += `<p class="text-center text-white-50 small mt-2">+ ${results.length - 6} more results</p>`;
    }
    container.innerHTML = html;
}

// ============================================================
// CONTACT FORM
// ============================================================
function handleContactForm(e) {
    e.preventDefault();
    showToast('Message sent! We\'ll get back to you soon.', 'fa-envelope');
    e.target.reset();
}

// ============================================================
// NEWSLETTER
// ============================================================
function handleNewsletter() {
    const input = document.getElementById('newsletterEmail');
    if (!input) return;
    const email = input.value.trim();
    if (!email || !email.includes('@')) {
        showToast('Please enter a valid email address.', 'fa-exclamation-circle');
        return;
    }
    showToast(`Subscribed! Welcome to Golden Dial.`, 'fa-paper-plane');
    input.value = '';
}

// ============================================================
// INIT (call on each page load)
// ============================================================
document.addEventListener('DOMContentLoaded', function() {
    updateCartBadge();
    // Render page-specific content based on presence of containers
    if (document.getElementById('bestSellersGrid')) renderBestSellers();
    if (document.getElementById('homeAllWatches')) renderHomeAllWatches();
    if (document.getElementById('shopProductGrid')) renderShopProducts();
    if (document.getElementById('categoryProductGrid')) renderCategoryProducts(currentCategory);
    if (document.getElementById('wishlistGrid')) renderWishlist();
    if (document.getElementById('cartContent')) renderCart();

    // Set active nav link
    const currentPath = window.location.pathname.split('/').pop() || 'index.html';
    document.querySelectorAll('.nav-link').forEach(link => {
        const href = link.getAttribute('href');
        if (href === currentPath) {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });
});

// Expose functions globally for inline onclick handlers
window.toggleWishlist = toggleWishlist;
window.handleAddToCart = handleAddToCart;
window.toggleCart = handleAddToCart; // legacy
window.applyShopFilters = applyShopFilters;
window.resetShopFilters = resetShopFilters;
window.changeShopPage = changeShopPage;
window.updatePriceDisplay = updatePriceDisplay;
window.filterCategory = filterCategory;
window.performSearch = performSearch;
window.handleContactForm = handleContactForm;
window.handleNewsletter = handleNewsletter;
window.updateCartQty = updateCartQty;
window.removeFromCart = removeFromCart;
window.checkout = checkout;
window.renderCategoryProducts = renderCategoryProducts;
window.renderWishlist = renderWishlist;
window.renderCart = renderCart;
window.refreshAllProductViews = refreshAllProductViews;