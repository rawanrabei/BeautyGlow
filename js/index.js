// Global Variables
let products = [
    {
        id: 1,
        name: "Hydrating Serum",
        price: 45.00,
        image: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=400&h=300&fit=crop",
        category: "Skincare",
        description: "Deeply hydrating serum with hyaluronic acid for plump, glowing skin"
    },
    {
        id: 2,
        name: "Matte Lipstick",
        price: 28.00,
        image: "https://images.unsplash.com/photo-1512496015851-a90fb38ba796?w=400&h=300&fit=crop",
        category: "Makeup",
        description: "Long-lasting matte lipstick in stunning shades for every occasion"
    },
    {
        id: 3,
        name: "Foundation",
        price: 42.00,
        image: "https://images.unsplash.com/photo-1556228720-195a672e8a03?w=400&h=300&fit=crop",
        category: "Makeup",
        description: "Buildable foundation with natural finish and SPF protection"
    },
    {
        id: 4,
        name: "Eye Shadow Palette",
        price: 65.00,
        image: "https://images.unsplash.com/photo-1571781926291-c477ebfd024b?w=400&h=300&fit=crop",
        category: "Makeup",
        description: "Professional eyeshadow palette with 18 highly pigmented shades"
    },
    {
        id: 5,
        name: "Vitamin C Serum",
        price: 55.00,
        image: "https://images.unsplash.com/photo-1556228720-195a672e8a03?w=400&h=300&fit=crop",
        category: "Skincare",
        description: "Brightening vitamin C serum to even skin tone and reduce dark spots"
    },
    {
        id: 6,
        name: "Mascara",
        price: 32.00,
        image: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=400&h=300&fit=crop",
        category: "Makeup",
        description: "Volumizing mascara that adds length and definition to lashes"
    },
    {
        id: 7,
        name: "Moisturizer",
        price: 38.00,
        image: "https://images.unsplash.com/photo-1512496015851-a90fb38ba796?w=400&h=300&fit=crop",
        category: "Skincare",
        description: "Lightweight moisturizer with ceramides for 24-hour hydration"
    },
    {
        id: 8,
        name: "Blush",
        price: 25.00,
        image: "https://images.unsplash.com/photo-1571781926291-c477ebfd024b?w=400&h=300&fit=crop",
        category: "Makeup",
        description: "Silky smooth blush for a natural, healthy glow"
    },
    {
        id: 9,
        name: "Cleanser",
        price: 28.00,
        image: "https://images.unsplash.com/photo-1556228720-195a672e8a03?w=400&h=300&fit=crop",
        category: "Skincare",
        description: "Gentle foaming cleanser that removes makeup and impurities"
    },
    {
        id: 10,
        name: "Eyeliner",
        price: 22.00,
        image: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=400&h=300&fit=crop",
        category: "Makeup",
        description: "Waterproof liquid eyeliner for precise, long-lasting lines"
    },
    {
        id: 11,
        name: "Sunscreen",
        price: 35.00,
        image: "https://images.unsplash.com/photo-1512496015851-a90fb38ba796?w=400&h=300&fit=crop",
        category: "Skincare",
        description: "Broad-spectrum SPF 50 sunscreen with lightweight, non-greasy formula"
    },
    {
        id: 12,
        name: "Lip Gloss",
        price: 18.00,
        image: "https://images.unsplash.com/photo-1571781926291-c477ebfd024b?w=400&h=300&fit=crop",
        category: "Makeup",
        description: "Shimmering lip gloss for a glossy, plump pout"
    },
    {
        id: 13,
        name: "Hair Mask",
        price: 45.00,
        image: "https://images.unsplash.com/photo-1556228720-195a672e8a03?w=400&h=300&fit=crop",
        category: "Hair Care",
        description: "Intensive hair mask for deep conditioning and repair"
    },
    {
        id: 14,
        name: "Perfume",
        price: 85.00,
        image: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=400&h=300&fit=crop",
        category: "Fragrance",
        description: "Luxurious fragrance with notes of jasmine, vanilla, and sandalwood"
    },
    {
        id: 15,
        name: "Shampoo",
        price: 32.00,
        image: "https://images.unsplash.com/photo-1512496015851-a90fb38ba796?w=400&h=300&fit=crop",
        category: "Hair Care",
        description: "Sulfate-free shampoo for all hair types with natural ingredients"
    },
    {
        id: 16,
        name: "Body Lotion",
        price: 28.00,
        image: "https://images.unsplash.com/photo-1571781926291-c477ebfd024b?w=400&h=300&fit=crop",
        category: "Skincare",
        description: "Nourishing body lotion with shea butter for soft, smooth skin"
    }
];

let cart = [];
let isLoggedIn = false;
let currentPage = 'login';

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
});

function initializeApp() {
    // Check if user is already logged in
    const savedLogin = localStorage.getItem('isLoggedIn');
    if (savedLogin === 'true') {
        isLoggedIn = true;
        showPage('home');
    } else {
        showPage('login');
    }

    // Initialize event listeners
    setupEventListeners();
    
    // Initialize Swiper if on home page
    if (isLoggedIn) {
        initializeSwiper();
    }
}

function setupEventListeners() {
    // Login form
    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
        loginForm.addEventListener('submit', handleLogin);
    }

    // Password toggle
    const togglePassword = document.getElementById('togglePassword');
    if (togglePassword) {
        togglePassword.addEventListener('click', togglePasswordVisibility);
    }

    // Add product form
    const addProductForm = document.getElementById('addProductForm');
    if (addProductForm) {
        addProductForm.addEventListener('submit', handleAddProduct);
    }

    // Contact form
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', handleContactForm);
    }

    // Category cards click events
    document.addEventListener('click', function(e) {
        if (e.target.closest('.category-card')) {
            showPage('products');
        }
    });
}

// Login functionality
function handleLogin(e) {
    e.preventDefault();
    
    const email = document.getElementById('email').value.trim();
    const password = document.getElementById('password').value.trim();
    
    // Simple validation
    if (!email || !password) {
        showAlert('Please fill in all fields', 'error');
        return;
    }
    
    // Check credentials (hardcoded for demo)
    if (email === 'admin@test.com' && password === '123456') {
        isLoggedIn = true;
        localStorage.setItem('isLoggedIn', 'true');
        
        showAlert('Login successful!', 'success');
        
        setTimeout(() => {
            showPage('home');
        }, 1000);
    } else {
        showAlert('Invalid login credentials', 'error');
    }
}

function togglePasswordVisibility() {
    const passwordInput = document.getElementById('password');
    const toggleBtn = document.getElementById('togglePassword');
    const icon = toggleBtn.querySelector('i');
    
    if (passwordInput.type === 'password') {
        passwordInput.type = 'text';
        icon.classList.remove('fa-eye');
        icon.classList.add('fa-eye-slash');
    } else {
        passwordInput.type = 'password';
        icon.classList.remove('fa-eye-slash');
        icon.classList.add('fa-eye');
    }
}

function logout() {
    Swal.fire({
        title: 'Confirm Logout',
        text: 'Are you sure you want to logout?',
        icon: 'question',
        showCancelButton: true,
        confirmButtonText: 'Yes',
        cancelButtonText: 'Cancel'
    }).then((result) => {
        if (result.isConfirmed) {
            isLoggedIn = false;
            localStorage.removeItem('isLoggedIn');
            cart = [];
            updateCartCount();
            showPage('login');
            showAlert('Logout successful', 'success');
        }
    });
}

// Page navigation
function showPage(pageName) {
    if (!isLoggedIn && pageName !== 'login') {
        showPage('login');
        return;
    }
    
    currentPage = pageName;
    
    // Hide all pages
    const pages = ['loginPage', 'homePage'];
    const contents = ['homeContent', 'productsContent', 'aboutContent', 'addProductContent', 'cartContent'];
    
    pages.forEach(page => {
        const element = document.getElementById(page);
        if (element) {
            element.classList.add('d-none');
        }
    });
    
    contents.forEach(content => {
        const element = document.getElementById(content);
        if (element) {
            element.classList.add('d-none');
        }
    });
    
    // Show selected page
    if (pageName === 'login') {
        document.getElementById('loginPage').classList.remove('d-none');
    } else {
        document.getElementById('homePage').classList.remove('d-none');
        
        // Update navbar active state
        updateNavbarActive(pageName);
        
        // Show specific content
        const contentId = pageName + 'Content';
        const contentElement = document.getElementById(contentId);
        if (contentElement) {
            contentElement.classList.remove('d-none');
            contentElement.classList.add('page-transition');
        }
        
        // Load page specific content
        switch(pageName) {
            case 'home':
                initializeSwiper();
                break;
            case 'products':
                loadProducts();
                break;
            case 'cart':
                loadCart();
                break;
            case 'contact':
                // Contact page is already loaded
                break;
        }
    }
}

function updateNavbarActive(activePage) {
    const navLinks = document.querySelectorAll('.navbar-nav .nav-link');
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('onclick') && link.getAttribute('onclick').includes(activePage)) {
            link.classList.add('active');
        }
    });
}

// Swiper initialization
function initializeSwiper() {
    if (typeof Swiper !== 'undefined') {
        new Swiper('.hero-swiper', {
            loop: true,
            autoplay: {
                delay: 5000,
                disableOnInteraction: false,
            },
            pagination: {
                el: '.swiper-pagination',
                clickable: true,
            },
            navigation: {
                nextEl: '.swiper-button-next',
                prevEl: '.swiper-button-prev',
            },
            effect: 'fade',
            fadeEffect: {
                crossFade: true
            }
        });
    }
}

// Products functionality
function loadProducts() {
    const container = document.getElementById('productsContainer');
    if (!container) return;
    
    container.innerHTML = '';
    
    products.forEach(product => {
        const productCard = createProductCard(product);
        container.appendChild(productCard);
    });
}

function createProductCard(product) {
    const col = document.createElement('div');
    col.className = 'col-lg-3 col-md-4 col-sm-6';
    
    const categoryClass = getCategoryClass(product.category);
    
    col.innerHTML = `
        <div class="product-card">
            <img src="${product.image}" alt="${product.name}" class="product-image">
            <div class="product-info">
                <div class="product-category ${categoryClass}">${product.category}</div>
                <h5 class="product-title">${product.name}</h5>
                <p class="product-description">${product.description}</p>
                <div class="product-price">$${product.price.toFixed(2)}</div>
                <div class="d-flex gap-2">
                    <button class="btn btn-primary btn-sm flex-fill" onclick="addToCart(${product.id})">
                        <i class="fas fa-cart-plus me-1"></i>Add to Cart
                    </button>
                    <button class="btn btn-danger btn-sm" onclick="removeProduct(${product.id})">
                        <i class="fas fa-trash"></i>
                    </button>
                </div>
            </div>
        </div>
    `;
    
    return col;
}

function getCategoryClass(category) {
    const classes = {
        'Skincare': 'category-skincare',
        'Makeup': 'category-makeup',
        'Hair Care': 'category-haircare',
        'Fragrance': 'category-fragrance'
    };
    return classes[category] || 'category-skincare';
}

function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;
    
    const existingItem = cart.find(item => item.id === productId);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            ...product,
            quantity: 1
        });
    }
    
    updateCartCount();
    
    // Enhanced notification for adding to cart
    Swal.fire({
        title: '🎉 Added to Cart!',
        html: `
            <div class="text-center">
                <img src="${product.image}" alt="${product.name}" style="width: 80px; height: 80px; object-fit: cover; border-radius: 10px; margin-bottom: 15px;">
                <h6 style="color: #ff69b4; margin-bottom: 10px;">${product.name}</h6>
                <p style="color: #666; margin-bottom: 15px;">$${product.price.toFixed(2)}</p>
                <div style="background: linear-gradient(135deg, #ffeef8 0%, #ffd6f0 100%); padding: 10px; border-radius: 8px; margin-bottom: 15px;">
                    <small style="color: #c71585;">
                        <i class="fas fa-heart me-1"></i>
                        ${existingItem ? `Quantity updated to ${existingItem.quantity}` : 'Product added successfully!'}
                    </small>
                </div>
            </div>
        `,
        icon: 'success',
        showConfirmButton: true,
        confirmButtonText: 'Continue Shopping',
        showCancelButton: true,
        cancelButtonText: 'View Cart',
        confirmButtonColor: '#ff69b4',
        cancelButtonColor: '#6c757d',
        timer: 4000,
        timerProgressBar: true,
        customClass: {
            popup: 'swal2-cart-popup',
            title: 'swal2-cart-title',
            htmlContainer: 'swal2-cart-html'
        }
    }).then((result) => {
        if (result.dismiss === Swal.DismissReason.cancel) {
            // User clicked "View Cart"
            showPage('cart');
        }
    });
}

function removeProduct(productId) {
    Swal.fire({
        title: 'Confirm Delete',
        text: 'Are you sure you want to delete this product?',
        icon: 'warning',
        showCancelButton: true,
        confirmButtonText: 'Yes, Delete',
        cancelButtonText: 'Cancel'
    }).then((result) => {
        if (result.isConfirmed) {
            products = products.filter(p => p.id !== productId);
            cart = cart.filter(item => item.id !== productId);
            updateCartCount();
            loadProducts();
            showAlert('Product deleted successfully', 'success');
        }
    });
}

// Add product functionality
function handleAddProduct(e) {
    e.preventDefault();
    
    const name = document.getElementById('productName').value.trim();
    const price = parseFloat(document.getElementById('productPrice').value);
    const image = document.getElementById('productImage').value.trim();
    const category = document.getElementById('productCategory').value;
    const description = document.getElementById('productDescription').value.trim();
    
    // Validation
    if (!name || !price || !image || !category || !description) {
        showAlert('Please fill in all fields', 'error');
        return;
    }
    
    if (price <= 0) {
        showAlert('Price must be greater than zero', 'error');
        return;
    }
    
    // Create new product
    const newProduct = {
        id: Date.now(), // Simple ID generation
        name,
        price,
        image,
        category,
        description
    };
    
    products.push(newProduct);
    
    // Reset form
    e.target.reset();
    
    // Show success message
    showAlert('Product added successfully!', 'success');
    
    // Redirect to products page
    setTimeout(() => {
        showPage('products');
    }, 1500);
}

// Cart functionality
function loadCart() {
    const container = document.getElementById('cartContainer');
    if (!container) return;
    
    if (cart.length === 0) {
        container.innerHTML = `
            <div class="empty-state">
                <i class="fas fa-shopping-cart"></i>
                <h4>Cart is Empty</h4>
                <p>You haven't added any beauty products to your cart yet</p>
                <button class="btn btn-primary" onclick="showPage('products')">
                    <i class="fas fa-shopping-bag me-2"></i>Shop Now
                </button>
            </div>
        `;
        return;
    }
    
    let cartHTML = '';
    let total = 0;
    
    cart.forEach(item => {
        const itemTotal = item.price * item.quantity;
        total += itemTotal;
        
        cartHTML += `
            <div class="cart-item">
                <div class="row align-items-center">
                    <div class="col-md-2">
                        <img src="${item.image}" alt="${item.name}" class="img-fluid rounded" style="height: 80px; object-fit: cover;">
                    </div>
                    <div class="col-md-4">
                        <h6 class="mb-1">${item.name}</h6>
                        <small class="text-muted">${item.category}</small>
                    </div>
                    <div class="col-md-2">
                        <span class="fw-bold">$${item.price.toFixed(2)}</span>
                    </div>
                    <div class="col-md-2">
                        <div class="input-group input-group-sm">
                            <button class="btn btn-outline-secondary" onclick="updateQuantity(${item.id}, -1)">-</button>
                            <input type="number" class="form-control text-center" value="${item.quantity}" min="1" readonly>
                            <button class="btn btn-outline-secondary" onclick="updateQuantity(${item.id}, 1)">+</button>
                        </div>
                    </div>
                    <div class="col-md-2">
                        <button class="btn btn-danger btn-sm" onclick="removeFromCart(${item.id})">
                            <i class="fas fa-trash"></i>
                        </button>
                    </div>
                </div>
            </div>
        `;
    });
    
    cartHTML += `
        <div class="cart-total">
            <h4>Cart Total: $${total.toFixed(2)}</h4>
            <button class="btn btn-light btn-lg mt-3" onclick="checkout()">
                <i class="fas fa-credit-card me-2"></i>Checkout
            </button>
        </div>
    `;
    
    container.innerHTML = cartHTML;
}

function updateQuantity(productId, change) {
    const item = cart.find(item => item.id === productId);
    if (!item) return;
    
    const newQuantity = item.quantity + change;
    if (newQuantity < 1) {
        removeFromCart(productId);
        return;
    }
    
    item.quantity = newQuantity;
    updateCartCount();
    loadCart();
}

function removeFromCart(productId) {
    Swal.fire({
        title: 'Confirm Delete',
        text: 'Do you want to remove this product from cart?',
        icon: 'question',
        showCancelButton: true,
        confirmButtonText: 'Yes',
        cancelButtonText: 'Cancel'
    }).then((result) => {
        if (result.isConfirmed) {
            cart = cart.filter(item => item.id !== productId);
            updateCartCount();
            loadCart();
            showAlert('Product removed from cart', 'success');
        }
    });
}

function updateCartCount() {
    const cartCount = document.getElementById('cartCount');
    if (cartCount) {
        const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
        cartCount.textContent = totalItems;
    }
}

function checkout() {
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    
    Swal.fire({
        title: 'Complete Purchase',
        html: `
            <div class="text-start">
                <h6>Order Details:</h6>
                <p>Number of Products: ${cart.length}</p>
                <p>Total Amount: $${total.toFixed(2)}</p>
                <p class="text-success">You'll earn ${(total * 0.15).toFixed(2)} beauty rewards points!</p>
            </div>
        `,
        icon: 'success',
        confirmButtonText: 'Confirm Order',
        showCancelButton: true,
        cancelButtonText: 'Cancel'
    }).then((result) => {
        if (result.isConfirmed) {
            cart = [];
            updateCartCount();
            loadCart();
            showAlert('Order completed successfully! Thank you for shopping with BeautyGlow', 'success');
        }
    });
}

// Utility functions
function showAlert(message, type = 'info') {
    Swal.fire({
        title: type === 'success' ? 'Success!' : type === 'error' ? 'Error!' : 'Notice',
        text: message,
        icon: type,
        confirmButtonText: 'OK',
        timer: type === 'success' ? 2000 : undefined,
        timerProgressBar: type === 'success'
    });
}

// Check authentication on page load
function checkAuth() {
    if (!isLoggedIn && currentPage !== 'login') {
        showPage('login');
    }
}

// Contact form functionality
function handleContactForm(e) {
    e.preventDefault();
    
    const name = document.getElementById('contactName').value.trim();
    const email = document.getElementById('contactEmail').value.trim();
    const subject = document.getElementById('contactSubject').value.trim();
    const message = document.getElementById('contactMessage').value.trim();
    
    // Validation
    if (!name || !email || !subject || !message) {
        showAlert('Please fill in all fields', 'error');
        return;
    }
    
    if (!isValidEmail(email)) {
        showAlert('Please enter a valid email address', 'error');
        return;
    }
    
    // Show success message
    showAlert('Your message has been sent successfully! Our beauty consultants will contact you soon', 'success');
    
    // Reset form
    e.target.reset();
}

function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// Initialize the app
initializeApp();




// Check user authentication status
function checkAuth() {
    const userType = localStorage.getItem('userType');
    const userName = localStorage.getItem('userName');
    const userEmail = localStorage.getItem('userEmail');
    
    if (userType && userEmail) {
        // User is logged in
        document.getElementById('loginBtn').style.display = 'none';
        document.getElementById('logoutBtn').style.display = 'block';
        document.getElementById('userInfo').style.display = 'block';
        document.getElementById('userName').textContent = userName || userEmail;
        
        // Show admin features if admin
        if (userType === 'admin') {
            document.getElementById('adminOnly').style.display = 'block';
        }
    } else {
        // User is not logged in
        document.getElementById('loginBtn').style.display = 'block';
        document.getElementById('logoutBtn').style.display = 'none';
        document.getElementById('userInfo').style.display = 'none';
        document.getElementById('adminOnly').style.display = 'none';
    }
}

function logout() {
    Swal.fire({
        title: 'Confirm Logout',
        text: 'Are you sure you want to logout?',
        icon: 'question',
        showCancelButton: true,
        confirmButtonText: 'Yes',
        cancelButtonText: 'Cancel'
    }).then((result) => {
        if (result.isConfirmed) {
            localStorage.removeItem('userType');
            localStorage.removeItem('userEmail');
            localStorage.removeItem('userName');
            Swal.fire('Success', 'Logged out successfully', 'success').then(() => {
                window.location.reload();
            });
        }
    });
}

document.addEventListener('DOMContentLoaded', function(){
    checkAuth();
    updateCartCount();
    loadSkincareProducts();
});


// Initialize AOS (Animate On Scroll)
AOS.init({
    duration: 1000,
    easing: 'ease-in-out',
    once: true
});



// Check user authentication status
function checkAuth() {
    const userType = localStorage.getItem('userType');
    const userName = localStorage.getItem('userName');
    const userEmail = localStorage.getItem('userEmail');
    
    if (userType && userEmail) {
        // User is logged in
        document.getElementById('loginBtn').style.display = 'none';
        document.getElementById('logoutBtn').style.display = 'block';
        document.getElementById('userInfo').style.display = 'block';
        document.getElementById('userName').textContent = userName || userEmail;
        
        // Show admin features if admin
        if (userType === 'admin') {
            document.getElementById('adminOnly').style.display = 'block';
        }
    } else {
        // User is not logged in
        document.getElementById('loginBtn').style.display = 'block';
        document.getElementById('logoutBtn').style.display = 'none';
        document.getElementById('userInfo').style.display = 'none';
        document.getElementById('adminOnly').style.display = 'none';
    }
}

function logout() {
    localStorage.removeItem('userType');
    localStorage.removeItem('userEmail');
    localStorage.removeItem('userName');
    Swal.fire('Success', 'Logged out successfully', 'success').then(() => {
        window.location.reload();
    });
}

document.addEventListener('DOMContentLoaded', function(){
    checkAuth();
});


// Cart functionality
function loadCart() {
    const container = document.getElementById('cartContainer');
    if (!container) return;
    
    if (cart.length === 0) {
        container.innerHTML = `
            <div class="empty-state">
                <i class="fas fa-shopping-cart"></i>
                <h4>Cart is Empty</h4>
                <p>You haven't added any beauty products to your cart yet</p>
                <button class="btn btn-primary" onclick="window.location.href='products.html'">
                    <i class="fas fa-shopping-bag me-2"></i>Shop Now
                </button>
            </div>
        `;
        return;
    }
    
    let cartHTML = '';
    let total = 0;
    
    cart.forEach(item => {
        const itemTotal = item.price * item.quantity;
        total += itemTotal;
        
        cartHTML += `
            <div class="cart-item">
                <div class="row align-items-center">
                    <div class="col-md-2">
                        <img src="${item.image}" alt="${item.name}" class="img-fluid rounded" style="height: 80px; object-fit: cover;">
                    </div>
                    <div class="col-md-4">
                        <h6 class="mb-1">${item.name}</h6>
                        <small class="text-muted">${item.category}</small>
                    </div>
                    <div class="col-md-2">
                        <span class="fw-bold">$${item.price.toFixed(2)}</span>
                    </div>
                    <div class="col-md-2">
                        <div class="input-group input-group-sm">
                            <button class="btn btn-outline-secondary" onclick="updateQuantity(${item.id}, -1)">-</button>
                            <input type="number" class="form-control text-center" value="${item.quantity}" min="1" readonly>
                            <button class="btn btn-outline-secondary" onclick="updateQuantity(${item.id}, 1)">+</button>
                        </div>
                    </div>
                    <div class="col-md-2">
                        <button class="btn btn-danger btn-sm" onclick="removeFromCart(${item.id})">
                            <i class="fas fa-trash"></i>
                        </button>
                    </div>
                </div>
            </div>
        `;
    });
    
    cartHTML += `
        <div class="cart-total">
            <h4>Cart Total: $${total.toFixed(2)}</h4>
            <button class="btn btn-light btn-lg mt-3" onclick="checkout()">
                <i class="fas fa-credit-card me-2"></i>Checkout
            </button>
        </div>
    `;
    
    container.innerHTML = cartHTML;
}

function updateQuantity(productId, change) {
    const item = cart.find(item => item.id === productId);
    if (!item) return;
    
    const newQuantity = item.quantity + change;
    if (newQuantity < 1) {
        removeFromCart(productId);
        return;
    }
    
    item.quantity = newQuantity;
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();
    loadCart();
}

function removeFromCart(productId) {
    Swal.fire({
        title: 'Confirm Delete',
        text: 'Do you want to remove this product from cart?',
        icon: 'question',
        showCancelButton: true,
        confirmButtonText: 'Yes',
        cancelButtonText: 'Cancel'
    }).then((result) => {
        if (result.isConfirmed) {
            cart = cart.filter(item => item.id !== productId);
            localStorage.setItem('cart', JSON.stringify(cart));
            updateCartCount();
            loadCart();
            Swal.fire('Success', 'Product removed from cart', 'success');
        }
    });
}

function checkout() {
    if (!isLoggedIn()) {
        requireAuth('complete checkout');
        return;
    }

    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    
    Swal.fire({
        title: 'Complete Purchase',
        html: `
            <div class="text-start">
                <h6>Order Details:</h6>
                <p>Number of Products: ${cart.length}</p>
                <p>Total Amount: $${total.toFixed(2)}</p>
                <p class="text-success">You'll earn ${(total * 0.15).toFixed(2)} beauty rewards points!</p>
            </div>
        `,
        icon: 'success',
        confirmButtonText: 'Confirm Order',
        showCancelButton: true,
        cancelButtonText: 'Cancel'
    }).then((result) => {
        if (result.isConfirmed) {
            cart = [];
            localStorage.setItem('cart', JSON.stringify(cart));
            updateCartCount();
            loadCart();
            Swal.fire('Success', 'Order completed successfully! Thank you for shopping with BeautyGlow', 'success');
        }
    });
}

// Auth check
function checkAuth() {
    const userType = localStorage.getItem('userType');
    const userName = localStorage.getItem('userName');
    const userEmail = localStorage.getItem('userEmail');
    
    if (userType && userEmail) {
        document.getElementById('loginBtn').style.display = 'none';
        document.getElementById('logoutBtn').style.display = 'block';
        document.getElementById('userInfo').style.display = 'block';
        document.getElementById('userName').textContent = userName || userEmail;
        
        if (userType === 'admin') {
            document.getElementById('adminOnly').style.display = 'block';
        }
    } else {
        document.getElementById('loginBtn').style.display = 'block';
        document.getElementById('logoutBtn').style.display = 'none';
        document.getElementById('userInfo').style.display = 'none';
        document.getElementById('adminOnly').style.display = 'none';
    }
}

function logout() {
    localStorage.removeItem('userType');
    localStorage.removeItem('userEmail');
    localStorage.removeItem('userName');
    Swal.fire('Success', 'Logged out successfully', 'success').then(() => {
        window.location.reload();
    });
}

document.addEventListener('DOMContentLoaded', function(){
    checkAuth();
    loadCart();
});


 function handleContactForm(e) {
            e.preventDefault();
            
            const name = document.getElementById('contactName').value.trim();
            const email = document.getElementById('contactEmail').value.trim();
            const subject = document.getElementById('contactSubject').value.trim();
            const message = document.getElementById('contactMessage').value.trim();
            
            // Validation
            if (!name || !email || !subject || !message) {
                Swal.fire('Error', 'Please fill in all fields', 'error');
                return;
            }
            
            if (!isValidEmail(email)) {
                Swal.fire('Error', 'Please enter a valid email address', 'error');
                return;
            }
            
            // Show success message
            Swal.fire('Success', 'Your message has been sent successfully! Our beauty consultants will contact you soon', 'success');
            
            // Reset form
            e.target.reset();
        }

        function isValidEmail(email) {
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            return emailRegex.test(email);
        }

        // Check user authentication status
        function checkAuth() {
            const userType = localStorage.getItem('userType');
            const userName = localStorage.getItem('userName');
            const userEmail = localStorage.getItem('userEmail');
            
            if (userType && userEmail) {
                // User is logged in
                document.getElementById('loginBtn').style.display = 'none';
                document.getElementById('logoutBtn').style.display = 'block';
                document.getElementById('userInfo').style.display = 'block';
                document.getElementById('userName').textContent = userName || userEmail;
                
                // Show admin features if admin
                if (userType === 'admin') {
                    document.getElementById('adminOnly').style.display = 'block';
                }
            } else {
                // User is not logged in
                document.getElementById('loginBtn').style.display = 'block';
                document.getElementById('logoutBtn').style.display = 'none';
                document.getElementById('userInfo').style.display = 'none';
                document.getElementById('adminOnly').style.display = 'none';
            }
        }

        function logout() {
            localStorage.removeItem('userType');
            localStorage.removeItem('userEmail');
            localStorage.removeItem('userName');
            Swal.fire('Success', 'Logged out successfully', 'success').then(() => {
                window.location.reload();
            });
        }



        document.addEventListener('DOMContentLoaded', function(){
            checkAuth();
            
            // Add contact form event listener
            const contactForm = document.getElementById('contactForm');
            if (contactForm) {
                contactForm.addEventListener('submit', handleContactForm);
            }
        });


         function showSignIn() {
            document.getElementById('signInForm').classList.remove('d-none');
            document.getElementById('registerForm').classList.add('d-none');
            document.getElementById('signInBtn').classList.remove('btn-outline-primary');
            document.getElementById('signInBtn').classList.add('btn-primary');
            document.getElementById('registerBtn').classList.remove('btn-primary');
            document.getElementById('registerBtn').classList.add('btn-outline-secondary');
        }

        function showRegister() {
            document.getElementById('registerForm').classList.remove('d-none');
            document.getElementById('signInForm').classList.add('d-none');
            document.getElementById('registerBtn').classList.remove('btn-outline-secondary');
            document.getElementById('registerBtn').classList.add('btn-primary');
            document.getElementById('signInBtn').classList.remove('btn-primary');
            document.getElementById('signInBtn').classList.add('btn-outline-primary');
        }

        // Password visibility toggle
        document.getElementById('togglePassword').addEventListener('click', function() {
            const password = document.getElementById('password');
            const icon = this.querySelector('i');
            
            if (password.type === 'password') {
                password.type = 'text';
                icon.classList.remove('fa-eye');
                icon.classList.add('fa-eye-slash');
            } else {
                password.type = 'password';
                icon.classList.remove('fa-eye-slash');
                icon.classList.add('fa-eye');
            }
        });

        document.getElementById('toggleRegPassword').addEventListener('click', function() {
            const password = document.getElementById('regPassword');
            const icon = this.querySelector('i');
            
            if (password.type === 'password') {
                password.type = 'text';
                icon.classList.remove('fa-eye');
                icon.classList.add('fa-eye-slash');
            } else {
                password.type = 'password';
                icon.classList.remove('fa-eye-slash');
                icon.classList.add('fa-eye');
            }
        });

       