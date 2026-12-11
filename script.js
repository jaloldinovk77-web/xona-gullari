const countriesList = [
    "Netherlands", "Uzbekistan", "Colombia", "Ecuador", "Kenya", 
    "Ethiopia", "Japan", "South Korea", "China", "India", 
    "Turkey", "France", "Italy", "Germany", "Spain", 
    "Thailand", "Vietnam", "Malaysia", "Brazil", "Mexico", 
    "USA", "UK", "Australia", "New Zealand", "South Africa", 
    "Switzerland", "Portugal", "Greece"
];

const categoriesList = [
    "Roses", "Tulips", "Orchids", "Sunflowers", "Lilies", 
    "Peonies", "Daisies", "Hydrangeas", "Carnations", "Lavender", 
    "Exotic Flowers", "Wedding Flowers", "Birthday Bouquets", "Luxury Bouquets", "Indoor Plants"
];

// 100% original va professional floristik tasvirlar to'plami
const originalFlowerImages = [
    "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1563245372-f21724e3856d?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1526047932273-341f2a7631f9?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1561181286-d3fee7d55364?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1508746814839-a006616d680a?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1533619239233-6280475a633a?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1519378058457-4c29a0a2efac?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1457089328139-8253cef4e7bc?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1509114397022-ed747cca3f65?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1558882224-dda166733046?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1579783902614-a3fb3927b675?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1525310072745-f49212b5ac6d?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1534353436294-0dbd4bdac845?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1509233725247-49e657c54213?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1521334884684-d80222895322?auto=format&fit=crop&w=600&q=80"
];

let products = [];
const adjList = ["Royal", "Fresh", "Luxury", "Spring", "Elegant", "Dreamy", "Golden", "Blossom", "Velvet", "Pure"];

let idCounter = 1;
countriesList.forEach(country => {
    categoriesList.forEach(category => {
        for (let i = 1; i <= 1; i++) {
            const adj = adjList[idCounter % adjList.length];
            const name = `${adj} ${category} from ${country} #${idCounter}`;
            const price = Math.floor(Math.random() * 90) + 15;
            const rating = (Math.random() * 1.0 + 4.0).toFixed(1);
            const image = originalFlowerImages[idCounter % originalFlowerImages.length];
            
            products.push({
                id: idCounter++,
                name: name,
                price: price,
                country: country,
                category: category,
                description: `Ajoyib va xushbo'y ${name}. ${country} plantatsiyalaridan yangi uzib keltirilgan bo'lib, uyingizga o'zgacha ko'rk va bayramona kayfiyat bag'ishlaydi.`,
                rating: parseFloat(rating),
                image: image,
                isNew: idCounter % 4 === 0
            });
        }
    });
});

let cart = JSON.parse(localStorage.getItem('flower_world_cart')) || [];
let wishlist = JSON.parse(localStorage.getItem('flower_world_wishlist')) || [];
let currentTheme = localStorage.getItem('flower_world_theme') || 'light';

const body = document.body;
const themeToggle = document.getElementById('themeToggle');
const themeIcon = document.getElementById('themeIcon');
const menuBtn = document.getElementById('menuBtn');
const navbar = document.getElementById('navbar');
const searchToggleBtn = document.getElementById('searchToggleBtn');
const searchBarContainer = document.getElementById('searchBarContainer');
const closeSearch = document.getElementById('closeSearch');
const searchInput = document.getElementById('searchInput');

const productsGrid = document.getElementById('productsGrid');
const categoriesGrid = document.getElementById('categoriesGrid');
const countriesSlider = document.getElementById('countriesSlider');

const countryFilter = document.getElementById('countryFilter');
const categoryFilter = document.getElementById('categoryFilter');
const priceFilter = document.getElementById('priceFilter');
const sortSelect = document.getElementById('sortSelect');

const cartBtn = document.getElementById('cartBtn');
const cartCount = document.getElementById('cartCount');
const cartModal = document.getElementById('cartModal');
const closeCartModal = document.getElementById('closeCartModal');
const cartModalBody = document.getElementById('cartModalBody');
const cartTotalPrice = document.getElementById('cartTotalPrice');
const checkoutBtn = document.getElementById('checkoutBtn');

const wishlistBtn = document.getElementById('wishlistBtn');
const wishlistCount = document.getElementById('wishlistCount');
const wishlistModal = document.getElementById('wishlistModal');
const closeWishlistModal = document.getElementById('closeWishlistModal');
const wishlistModalBody = document.getElementById('wishlistModalBody');

const authBtn = document.getElementById('authBtn');
const authModal = document.getElementById('authModal');
const closeAuthModal = document.getElementById('closeAuthModal');
const loginTabBtn = document.getElementById('loginTabBtn');
const registerTabBtn = document.getElementById('registerTabBtn');
const loginForm = document.getElementById('loginForm');
const registerForm = document.getElementById('registerForm');

const productModal = document.getElementById('productModal');
const closeProductModal = document.getElementById('closeProductModal');
const productDetailsBody = document.getElementById('productDetailsBody');

const backToTop = document.getElementById('backToTop');
const toastContainer = document.getElementById('toastContainer');

document.addEventListener('DOMContentLoaded', () => {
    setTheme(currentTheme);
    renderCategories();
    renderCountries();
    populateFilters();
    filterAndRenderProducts();
    updateCartUI();
    updateWishlistUI();
    initCarousel();
});

function setTheme(theme) {
    if (theme === 'dark') {
        body.classList.add('dark');
        themeIcon.classList.replace('fa-moon', 'fa-sun');
    } else {
        body.classList.remove('dark');
        themeIcon.classList.replace('fa-sun', 'fa-moon');
    }
    localStorage.setItem('flower_world_theme', theme);
    currentTheme = theme;
}

themeToggle.addEventListener('click', () => setTheme(currentTheme === 'light' ? 'dark' : 'light'));
menuBtn.addEventListener('click', () => navbar.classList.toggle('active'));

searchToggleBtn.addEventListener('click', () => {
    searchBarContainer.classList.toggle('active');
    if (searchBarContainer.classList.contains('active')) searchInput.focus();
});
closeSearch.addEventListener('click', () => searchBarContainer.classList.remove('active'));
searchInput.addEventListener('input', () => filterAndRenderProducts());

let currentSlide = 0;
const slides = document.querySelectorAll('.carousel-slide');
const dotsContainer = document.getElementById('carouselDots');

function initCarousel() {
    slides.forEach((_, index) => {
        const dot = document.createElement('div');
        dot.classList.add('dot');
        if (index === 0) dot.classList.add('active');
        dot.addEventListener('click', () => goToSlide(index));
        dotsContainer.appendChild(dot);
    });
    setInterval(() => {
        currentSlide = (currentSlide + 1) % slides.length;
        updateCarousel();
    }, 5000);
}

function updateCarousel() {
    slides.forEach((slide, index) => slide.classList.toggle('active', index === currentSlide));
    document.querySelectorAll('.dot').forEach((dot, index) => dot.classList.toggle('active', index === currentSlide));
}

function goToSlide(index) {
    currentSlide = index;
    updateCarousel();
}

document.getElementById('nextBtn').addEventListener('click', () => {
    currentSlide = (currentSlide + 1) % slides.length;
    updateCarousel();
});
document.getElementById('prevBtn').addEventListener('click', () => {
    currentSlide = (currentSlide - 1 + slides.length) % slides.length;
    updateCarousel();
});

function renderCategories() {
    categoriesGrid.innerHTML = categoriesList.map(cat => `
        <div class="category-card" onclick="selectCategoryFromCard('${cat}')">
            <i class="fa-solid fa-seedling"></i>
            <h3>${cat}</h3>
        </div>
    `).join('');
}

function selectCategoryFromCard(cat) {
    categoryFilter.value = cat;
    filterAndRenderProducts();
    document.getElementById('shop').scrollIntoView({ behavior: 'smooth' });
}

function renderCountries() {
    countriesSlider.innerHTML = countriesList.map(country => `
        <div class="country-card" onclick="selectCountryFromCard('${country}')">
            <h3>${country}</h3>
            <p>Plantatsiya Gullari</p>
        </div>
    `).join('');
}

function selectCountryFromCard(country) {
    countryFilter.value = country;
    filterAndRenderProducts();
    document.getElementById('shop').scrollIntoView({ behavior: 'smooth' });
}

function populateFilters() {
    countriesList.forEach(c => {
        const opt = document.createElement('option');
        opt.value = c;
        opt.textContent = c;
        countryFilter.appendChild(opt);
    });
    categoriesList.forEach(cat => {
        const opt = document.createElement('option');
        opt.value = cat;
        opt.textContent = cat;
        categoryFilter.appendChild(opt);
    });
    countryFilter.addEventListener('change', filterAndRenderProducts);
    categoryFilter.addEventListener('change', filterAndRenderProducts);
    priceFilter.addEventListener('change', filterAndRenderProducts);
    sortSelect.addEventListener('change', filterAndRenderProducts);
}

function filterAndRenderProducts() {
    const searchVal = searchInput.value.toLowerCase();
    const selCountry = countryFilter.value;
    const selCategory = categoryFilter.value;
    const selPrice = priceFilter.value;
    const selSort = sortSelect.value;

    let filtered = products.filter(p => {
        const matchesSearch = p.name.toLowerCase().includes(searchVal) || p.country.toLowerCase().includes(searchVal);
        const matchesCountry = selCountry === 'all' || p.country === selCountry;
        const matchesCategory = selCategory === 'all' || p.category === selCategory;
        
        let matchesPrice = true;
        if (selPrice !== 'all') {
            const [min, max] = selPrice.split('-').map(Number);
            matchesPrice = max ? (p.price >= min && p.price <= max) : (p.price >= min);
        }
        return matchesSearch && matchesCountry && matchesCategory && matchesPrice;
    });

    if (selSort === 'low-high') filtered.sort((a, b) => a.price - b.price);
    else if (selSort === 'high-low') filtered.sort((a, b) => b.price - a.price);
    else if (selSort === 'rating') filtered.sort((a, b) => b.rating - a.rating);
    else if (selSort === 'newest') filtered.sort((a, b) => b.id - a.id);

    renderProductsGrid(filtered);
}

function renderProductsGrid(items) {
    if (items.length === 0) {
        productsGrid.innerHTML = `<p style="grid-column: 1/-1; text-align: center; padding: 40px; color: var(--text-secondary);">Hech qanday gul topilmadi.</p>`;
        return;
    }

    productsGrid.innerHTML = items.map(p => {
        const isWishlisted = wishlist.some(w => w.id === p.id);
        return `
            <div class="product-card">
                <div class="product-img-box">
                    <img src="${p.image}" alt="${p.name}" loading="lazy">
                    ${p.isNew ? '<span class="product-badge">Yangi</span>' : ''}
                    <button class="wishlist-icon-btn ${isWishlisted ? 'active' : ''}" onclick="toggleWishlist(${p.id})">
                        <i class="fa-solid fa-heart"></i>
                    </button>
                </div>
                <div class="product-content">
                    <span class="product-country">${p.country}</span>
                    <h3 class="product-title" onclick="openProductDetails(${p.id})" style="cursor:pointer;">${p.name}</h3>
                    <div class="product-rating">
                        <i class="fa-solid fa-star"></i> <span>${p.rating}</span>
                    </div>
                    <div class="product-footer">
                        <span class="product-price">$${p.price.toFixed(2)}</span>
                        <button class="add-to-cart-card-btn" onclick="addToCart(${p.id})">Sotib Olish</button>
                    </div>
                </div>
            </div>
        `;
    }).join('');
}

function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    const existing = cart.find(item => item.id === productId);
    if (existing) existing.quantity += 1;
    else cart.push({ ...product, quantity: 1 });
    saveCart();
    updateCartUI();
    showToast(`"${product.name}" savatchaga qo'shildi!`);
}

function saveCart() {
    localStorage.setItem('flower_world_cart', JSON.stringify(cart));
}

function updateCartUI() {
    const totalCount = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCount.textContent = totalCount;

    if (cart.length === 0) {
        cartModalBody.innerHTML = `<p style="text-align: center; color: var(--text-secondary); padding: 30px;">Savatchangiz bo'sh</p>`;
        cartTotalPrice.textContent = `$0.00`;
        return;
    }

    let totalPrice = 0;
    cartModalBody.innerHTML = cart.map(item => {
        totalPrice += item.price * item.quantity;
        return `
            <div class="cart-item-row">
                <img src="${item.image}" alt="${item.name}" class="cart-item-img">
                <div class="cart-item-info">
                    <h4 class="cart-item-title">${item.name}</h4>
                    <div class="cart-item-price">$${item.price.toFixed(2)}</div>
                </div>
                <div class="cart-item-controls">
                    <button onclick="changeQty(${item.id}, -1)">-</button>
                    <span>${item.quantity}</span>
                    <button onclick="changeQty(${item.id}, 1)">+</button>
                </div>
                <i class="fa-solid fa-trash remove-cart-item" onclick="removeFromCart(${item.id})"></i>
            </div>
        `;
    }).join('');
    cartTotalPrice.textContent = `$${totalPrice.toFixed(2)}`;
}

function changeQty(id, delta) {
    const item = cart.find(i => i.id === id);
    if (item) {
        item.quantity += delta;
        if (item.quantity <= 0) cart = cart.filter(i => i.id !== id);
        saveCart();
        updateCartUI();
    }
}

function removeFromCart(id) {
    cart = cart.filter(i => i.id !== id);
    saveCart();
    updateCartUI();
    showToast("Mahsulot savatchadan olib tashlandi!");
}

cartBtn.addEventListener('click', () => cartModal.classList.add('active'));
closeCartModal.addEventListener('click', () => cartModal.classList.remove('active'));

checkoutBtn.addEventListener('click', () => {
    if (cart.length === 0) {
        showToast("Savatchangiz bo'sh!");
        return;
    }
    alert("Buyurtmangiz muvaffaqiyatli qabul qilindi! Floristlarimiz uni tayyorlashni boshlashdi.");
    cart = [];
    saveCart();
    updateCartUI();
    cartModal.classList.remove('active');
});

function toggleWishlist(productId) {
    const product = products.find(p => p.id === productId);
    const index = wishlist.findIndex(w => w.id === productId);
    if (index > -1) {
        wishlist.splice(index, 1);
        showToast(`"${product.name}" sevimlilardan olib tashlandi.`);
    } else {
        wishlist.push(product);
        showToast(`"${product.name}" sevimlilarga qo'shildi!`);
    }
    saveWishlist();
    updateWishlistUI();
    filterAndRenderProducts();
}

function saveWishlist() {
    localStorage.setItem('flower_world_wishlist', JSON.stringify(wishlist));
}

function updateWishlistUI() {
    wishlistCount.textContent = wishlist.length;
    if (wishlist.length === 0) {
        wishlistModalBody.innerHTML = `<p style="text-align: center; color: var(--text-secondary); padding: 30px;">Sevimlilar ro'yxati bo'sh</p>`;
        return;
    }
    wishlistModalBody.innerHTML = wishlist.map(item => `
        <div class="cart-item-row">
            <img src="${item.image}" alt="${item.name}" class="cart-item-img">
            <div class="cart-item-info">
                <h4 class="cart-item-title">${item.name}</h4>
                <div class="cart-item-price">$${item.price.toFixed(2)}</div>
            </div>
            <button class="add-to-cart-card-btn" onclick="addToCart(${item.id}); toggleWishlist(${item.id});">Sotib Olish</button>
            <i class="fa-solid fa-trash remove-cart-item" onclick="toggleWishlist(${item.id})"></i>
        </div>
    `).join('');
}

wishlistBtn.addEventListener('click', () => wishlistModal.classList.add('active'));
closeWishlistModal.addEventListener('click', () => wishlistModal.classList.remove('active'));

function openProductDetails(id) {
    const p = products.find(item => item.id === id);
    if (!p) return;
    productDetailsBody.innerHTML = `
        <img src="${p.image}" alt="${p.name}" class="product-details-img">
        <div class="product-details-info">
            <span class="product-country">${p.country} | ${p.category}</span>
            <h2 style="font-family:'Playfair Display',serif; margin:10px 0;">${p.name}</h2>
            <div class="product-rating">
                <i class="fa-solid fa-star"></i> <span>${p.rating} (Mijozlar bahosi)</span>
            </div>
            <div style="font-size:24px; font-weight:700; color:var(--accent-pink); margin:15px 0;">$${p.price.toFixed(2)}</div>
            <p style="color:var(--text-secondary); font-size:14px; margin-bottom:20px; line-height:1.6;">${p.description}</p>
            <button class="btn-pink" onclick="addToCart(${p.id}); productModal.classList.remove('active');">Savatchaga Qo'shish</button>
        </div>
    `;
    productModal.classList.add('active');
}

closeProductModal.addEventListener('click', () => productModal.classList.remove('active'));

authBtn.addEventListener('click', () => authModal.classList.add('active'));
closeAuthModal.addEventListener('click', () => authModal.classList.remove('active'));

loginTabBtn.addEventListener('click', () => {
    loginTabBtn.classList.add('active');
    registerTabBtn.classList.remove('active');
    loginForm.classList.add('active');
    registerForm.classList.remove('active');
});

registerTabBtn.addEventListener('click', () => {
    registerTabBtn.classList.add('active');
    loginTabBtn.classList.remove('active');
    registerForm.classList.add('active');
    loginForm.classList.remove('active');
});

document.getElementById('toggleLoginPass').addEventListener('click', () => {
    const passInput = document.getElementById('loginPassword');
    passInput.type = passInput.type === 'password' ? 'text' : 'password';
});

loginForm.addEventListener('submit', (e) => {
    e.preventDefault();
    showToast("Muvaffaqiyatli kirdingiz!");
    authModal.classList.remove('active');
    authBtn.textContent = "Profil";
});

registerForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const p1 = document.getElementById('regPassword').value;
    const p2 = document.getElementById('regConfirmPassword').value;
    if (p1 !== p2) {
        alert("Parollar mos kelmadi!");
        return;
    }
    showToast("Ro'yxatdan muvaffaqiyatli o'tdingiz!");
    authModal.classList.remove('active');
    authBtn.textContent = "Profil";
});

document.getElementById('contactForm').addEventListener('submit', (e) => {
    e.preventDefault();
    showToast("Xabaringiz yuborildi! Tez orada javob beramiz.");
    e.target.reset();
});

function showToast(message) {
    const toast = document.createElement('div');
    toast.classList.add('toast');
    toast.innerHTML = `<i class="fa-solid fa-circle-check"></i> <span>${message}</span>`;
    toastContainer.appendChild(toast);
    setTimeout(() => toast.remove(), 3000);
}

window.addEventListener('scroll', () => {
    if (window.scrollY > 400) backToTop.classList.add('active');
    else backToTop.classList.remove('active');
});

backToTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
});