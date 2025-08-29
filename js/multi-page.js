let products = [
    {
        id: 1,
        name: "Hydrating Serum",
        price: 45.00,
        image: "images/Hydrating Serum.jpg",
        category: "Skincare",
        description: "Deeply hydrating serum with hyaluronic acid for plump, glowing skin"
    },
    {
        id: 2,
        name: "Matte Lipstick",
        price: 28.00,
        image: "images/Matte Lipstick.jpg",
        category: "Makeup",
        description: "Long-lasting matte lipstick in stunning shades for every occasion"
    },
    {
        id: 3,
        name: "Foundation",
        price: 42.00,
        image: "images/makeup2.jpg",
        category: "Makeup",
        description: "Buildable foundation with natural finish and SPF protection"
    },
    {
        id: 4,
        name: "Eye Shadow Palette",
        price: 65.00,
        image: "images/makeup3.jpg",
        category: "Makeup",
        description: "Professional eyeshadow palette with 18 highly pigmented shades"
    },
    {
        id: 5,
        name: "Vitamin C Serum",
        price: 55.00,
        image: "images/skincare1.jpg",
        category: "Skincare",
        description: "Brightening vitamin C serum to even skin tone and reduce dark spots"
    },
    {
        id: 6,
        name: "Mascara",
        price: 32.00,
        image: "images/Mascara.jpg",
        category: "Makeup",
        description: "Volumizing mascara that adds length and definition to lashes"
    },
    {
        id: 7,
        name: "Moisturizer",
        price: 38.00,
        image: "images/Moisturizer.jpg",
        category: "Skincare",
        description: "Lightweight moisturizer with ceramides for 24-hour hydration"
    },
    {
        id: 8,
        name: "Blush",
        price: 25.00,
        image: "images/makeup4.jpg",
        category: "Makeup",
        description: "Silky smooth blush for a natural, healthy glow"
    },
    {
        id: 9,
        name: "Cleanser",
        price: 28.00,
        image: "images/makeup5.jpg",
        category: "Skincare",
        description: "Gentle foaming cleanser that removes makeup and impurities"
    },
    {
        id: 10,
        name: "Eyeliner",
        price: 22.00,
        image: "images/makeup6.jpg",
        category: "Makeup",
        description: "Waterproof liquid eyeliner for precise, long-lasting lines"
    },
    {
        id: 11,
        name: "Sunscreen",
        price: 35.00,
        image: "images/Sunscreen.jpg",
        category: "Skincare",
        description: "Broad-spectrum SPF 50 sunscreen with lightweight, non-greasy formula"
    },
    {
        id: 12,
        name: "Lip Gloss",
        price: 18.00,
        image: "images/Lip Gloss.jpg",
        category: "Makeup",
        description: "Shimmering lip gloss for a glossy, plump pout"
    },
    {
        id: 13,
        name: "Hair Mask",
        price: 45.00,
        image: "images/Hair Mask.jpg",
        category: "Hair Care",
        description: "Intensive hair mask for deep conditioning and repair"
    },
    {
        id: 14,
        name: "Perfume",
        price: 85.00,
        image: "images/Perfume.jpg",
        category: "Fragrance",
        description: "Luxurious fragrance with notes of jasmine, vanilla, and sandalwood"
    },
    {
        id: 15,
        name: "Shampoo",
        price: 32.00,
        image: "images/Shampoo.jpg",
        category: "Hair Care",
        description: "Sulfate-free shampoo for all hair types with natural ingredients"
    },
    {
        id: 16,
        name: "Body Lotion",
        price: 28.00,
        image: "images/makeup7.jpg",
        category: "Skincare",
        description: "Nourishing body lotion with shea butter for soft, smooth skin"
    }
];

window.products = products;

let cart = JSON.parse(localStorage.getItem('cart')) || [];

function isLoggedIn() {
    try {
        return localStorage.getItem('userType') && localStorage.getItem('userEmail');
    } catch (error) {
        console.log('Error checking login status:', error);
        return false;
    }
}


function requireAuth(action) {
    try {
        if (!isLoggedIn()) {
            Swal.fire({
                title: 'Authentication Required',
                text: `Please log in to ${action}`,
                icon: 'info',
                showCancelButton: true,
                confirmButtonText: 'Login',
                cancelButtonText: 'Cancel'
            }).then((result) => {
                if (result.isConfirmed) {
                    window.location.href = 'login.html';
                }
            });
            return false;
        }
        return true;
    } catch (error) {
        console.log('Error in requireAuth:', error);
        return false;
    }
}


function addToCart(productId) {
    try {
        console.log('addToCart called with productId:', productId);
        
        if (!requireAuth('add products to cart')) {
            console.log('Auth required for addToCart');
            return;
        }

        const product = products.find(p => p.id === productId);
        if (!product) {
            console.log('Product not found:', productId);
            return;
        }
        
        const existingItem = cart.find(item => item.id === productId);
        
        if (existingItem) {
            existingItem.quantity += 1;
        } else {
            cart.push({
                ...product,
                quantity: 1
            });
        }
        
        // Save cart to localStorage
        try {
            localStorage.setItem('cart', JSON.stringify(cart));
        } catch (error) {
            console.log('Error saving cart to localStorage:', error);
        }
        
        updateCartCount();
        
        // Enhanced notification for adding to cart
        try {
            Swal.fire({
                title: '🎉 Added to Cart!',
                html: `
                    <div class="text-center">
                        <img src="${product.image}" alt="${product.name}" style="width: 80px; height: 80px; object-fit: cover; border-radius: 10px; margin-bottom: 15px;" onerror="this.style.display='none'">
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
                timer: 5000,
                timerProgressBar: true,
                allowOutsideClick: true,
                allowEscapeKey: true,
                customClass: {
                    popup: 'swal2-cart-popup',
                    title: 'swal2-cart-title',
                    htmlContainer: 'swal2-cart-html'
                }
            }).then((result) => {
                console.log('SweetAlert result:', result);
                if (result.isConfirmed) {
                    // User clicked "Continue Shopping" - do nothing, stay on current page
                    console.log('User clicked Continue Shopping');
                } else if (result.dismiss === Swal.DismissReason.cancel) {
                    // User clicked "View Cart"
                    console.log('User clicked View Cart');
                    window.location.href = 'cart.html';
                } else if (result.dismiss === Swal.DismissReason.timer) {
                    // Timer expired - do nothing
                    console.log('Timer expired');
                } else if (result.dismiss === Swal.DismissReason.escapeKey) {
                    // User pressed ESC - do nothing
                    console.log('User pressed ESC');
                } else if (result.dismiss === Swal.DismissReason.backdrop) {
                    // User clicked outside - do nothing
                    console.log('User clicked outside');
                }
            }).catch((error) => {
                console.log('Error in SweetAlert result:', error);
            });
        } catch (error) {
            console.log('Error showing cart notification:', error);
            // Fallback notification
            alert(`${product.name} added to cart!`);
        }
    } catch (error) {
        console.log('Error in addToCart:', error);
    }
}

// Load products function
function loadProducts() {
    try {
        const container = document.getElementById('productsContainer');
        if (!container) {
            console.log('Products container not found');
            return;
        }
        renderProductsWithShowMore('productsContainer', products, 8);
    } catch (error) {
        console.log('Error loading products:', error);
    }
}

// Create product card element
function createProductCard(product) {
    try {
        const col = document.createElement('div');
        col.className = 'col-lg-3 col-md-6';
        
        const categoryClass = getCategoryClass(product.category);
        
        col.innerHTML = `
            <div class="product-card">
                <img src="${product.image}" alt="${product.name}" class="product-image" onerror="this.src='images/rawan/placeholder.jpg'; this.onerror=null;">
                <div class="product-info">
                    <div class="product-category ${categoryClass}">${product.category}</div>
                    <h5 class="product-title">${product.name}</h5>
                    <p class="product-description">${product.description}</p>
                    <div class="product-price">$${product.price.toFixed(2)}</div>
                    <div class="d-flex gap-2">
                        <button class="btn btn-primary btn-sm flex-fill" onclick="addToCart(${product.id})">
                            <i class="fas fa-cart-plus me-1"></i>Add to Cart
                        </button>
                        ${isLoggedIn() && localStorage.getItem('userType') === 'admin' ? 
                            `<button class="btn btn-danger btn-sm" onclick="removeProduct(${product.id})">
                                <i class="fas fa-trash"></i>
                            </button>` : ''
                        }
                    </div>
                </div>
            </div>
        `;
        
        return col;
    } catch (error) {
        console.log('Error creating product card:', error);
        return document.createElement('div'); // Return empty div as fallback
    }
}

// Get category class for styling
function getCategoryClass(category) {
    try {
        const categoryClasses = {
            'Skincare': 'category-skincare',
            'Makeup': 'category-makeup',
            'Hair Care': 'category-haircare',
            'Fragrance': 'category-fragrance'
        };
        return categoryClasses[category] || '';
    } catch (error) {
        console.log('Error getting category class:', error);
        return '';
    }
}

// Generic renderer with optional "Load more" button
function renderProductsWithShowMore(containerId, productList, initialCount = 8, increment = 8, showButton = true) {
    try {
        const container = document.getElementById(containerId);
        if (!container) return;

        container.innerHTML = '';

        let shown = 0;

        const renderChunk = () => {
            const slice = productList.slice(shown, shown + (shown === 0 ? initialCount : increment));
            slice.forEach(product => {
                const card = createProductCard(product);
                container.appendChild(card);
            });
            shown += slice.length;
            if (showButton) updateShowMoreVisibility();
        };

        // Optionally create/attach button wrapper
        let btnWrapper;
        if (showButton) {
            btnWrapper = document.getElementById(containerId + '_showmore_wrapper');
            if (!btnWrapper) {
                btnWrapper = document.createElement('div');
                btnWrapper.id = containerId + '_showmore_wrapper';
                btnWrapper.className = 'd-flex justify-content-center my-4';
                container.parentElement.appendChild(btnWrapper);
            }
        }

        // Create/attach button
        let btn;
        if (showButton) {
            btn = document.getElementById(containerId + '_showmore_btn');
            if (!btn) {
                btn = document.createElement('button');
                btn.id = containerId + '_showmore_btn';
                btn.className = 'btn btn-dark rounded-pill px-4 py-2';
                btn.textContent = 'Show more';
                btnWrapper.appendChild(btn);
            }
        }

        const updateShowMoreVisibility = () => {
            if (!showButton || !btn) return;
            if (shown >= productList.length) {
                btn.style.display = 'none';
            } else {
                btn.style.display = 'inline-block';
            }
        };

        if (showButton && btn) {
            btn.onclick = () => {
                renderChunk();
            };
        }

        // Initial render
        renderChunk();
    } catch (error) {
        console.log('Error in renderProductsWithShowMore:', error);
    }
}

// Render products for a given category with optional "Load more" button
function renderCategorySection(containerId, category, initial = 8, step = 8, showButton = true) {
    try {
        const list = products.filter(p => p.category === category);
        renderProductsWithShowMore(containerId, list, initial, step, showButton);
    } catch (e) {
        console.log('Error rendering category', category, e);
    }
}

// Expose for inline scripts
window.renderCategorySection = renderCategorySection;
window.getCategoryClass = getCategoryClass;
window.loadFeaturedProducts = loadFeaturedProducts;
window.initializeFeaturedProductsSwiper = initializeFeaturedProductsSwiper;
window.updateCartCount = updateCartCount;
window.checkAuth = checkAuth;
window.logout = logout;
window.addToCart = addToCart;
window.removeProduct = removeProduct;
window.isLoggedIn = isLoggedIn;
window.requireAuth = requireAuth;
window.createProductCard = createProductCard;
window.loadProducts = loadProducts;
window.initializePage = initializePage;
window.closeWelcomePopup = closeWelcomePopup;
window.showWelcomePopup = showWelcomePopup;

// Remove product (admin only)
function removeProduct(productId) {
    try {
        if (!isLoggedIn() || localStorage.getItem('userType') !== 'admin') {
            alert('Only admins can remove products');
            return;
        }
        
        const index = products.findIndex(p => p.id === productId);
        if (index > -1) {
            products.splice(index, 1);
            loadProducts();
            alert('Product removed successfully');
        }
    } catch (error) {
        console.log('Error removing product:', error);
    }
}

// Update cart count in navbar
function updateCartCount() {
    try {
        const cartCount = document.getElementById('cartCount');
        if (cartCount) {
            const totalItems = cart.reduce((total, item) => total + item.quantity, 0);
            cartCount.textContent = totalItems;
        }
    } catch (error) {
        console.log('Error updating cart count:', error);
    }
}

// Check authentication and update UI
function checkAuth() {
    try {
        const userType = localStorage.getItem('userType');
        const userName = localStorage.getItem('userName');
        const userEmail = localStorage.getItem('userEmail');
        
        if (userType && userEmail) {
            // User is logged in
            const loginBtn = document.getElementById('loginBtn');
            const logoutBtn = document.getElementById('logoutBtn');
            const userInfo = document.getElementById('userInfo');
            const adminOnly = document.getElementById('adminOnly');
            
            if (loginBtn) loginBtn.style.display = 'none';
            if (logoutBtn) logoutBtn.style.display = 'block';
            if (userInfo) {
                userInfo.style.display = 'block';
                const userNameElement = document.getElementById('userName');
                if (userNameElement) userNameElement.textContent = userName || userEmail;
            }
            
            // Show admin features if admin
            if (userType === 'admin' && adminOnly) {
                adminOnly.style.display = 'block';
            }
        } else {
            // User is not logged in
            const loginBtn = document.getElementById('loginBtn');
            const logoutBtn = document.getElementById('logoutBtn');
            const userInfo = document.getElementById('userInfo');
            const adminOnly = document.getElementById('adminOnly');
            
            if (loginBtn) loginBtn.style.display = 'block';
            if (logoutBtn) logoutBtn.style.display = 'none';
            if (userInfo) userInfo.style.display = 'none';
            if (adminOnly) adminOnly.style.display = 'none';
        }
    } catch (error) {
        console.log('Error in checkAuth:', error);
    }
}

// Logout function
function logout() {
    try {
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
                // Keep cart data but clear user session
                Swal.fire('Success', 'Logged out successfully', 'success').then(() => {
                    window.location.reload();
                });
            }
        });
    } catch (error) {
        console.log('Error in logout:', error);
        // Fallback logout
        localStorage.removeItem('userType');
        localStorage.removeItem('userEmail');
        localStorage.removeItem('userName');
        window.location.reload();
    }
}



// Initialize page
function initializePage() {
    try {
        checkAuth();
        updateCartCount();
        
        // Load products if on products page
        if (window.location.pathname.includes('products.html')) {
            loadProducts();
        }
        
        // Initialize Swiper for hero section
        initializeHeroSwiper();
        
        // Load featured products if on home page
        if (window.location.pathname.includes('index.html') || window.location.pathname.endsWith('/')) {
            loadFeaturedProducts();
        }
        
        // Show welcome popup if on home page
        if (window.location.pathname.includes('index.html') || window.location.pathname.endsWith('/')) {
            showWelcomePopup();
        }
    } catch (error) {
        console.log('Error in initializePage:', error);
    }
}

// Initialize Swiper for hero section
function initializeHeroSwiper() {
    try {
        const heroSwiper = new Swiper('.hero-swiper', {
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
        });
    } catch (error) {
        console.log('Hero swiper initialization error:', error);
    }
}

// Initialize Swiper for featured products
function initializeFeaturedProductsSwiper() {
    try {
        const featuredProductsSwiper = new Swiper('.featured-products-swiper', {
            slidesPerView: 1,
            spaceBetween: 20,
            loop: true,
            autoplay: {
                delay: 3000,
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
            breakpoints: {
                640: {
                    slidesPerView: 2,
                    spaceBetween: 20,
                },
                768: {
                    slidesPerView: 3,
                    spaceBetween: 30,
                },
                1024: {
                    slidesPerView: 4,
                    spaceBetween: 30,
                },
            },
        });
    } catch (error) {
        console.log('Featured products swiper initialization error:', error);
    }
}

// Load featured products
function loadFeaturedProducts() {
    try {
        const container = document.getElementById('featuredProductsSwiper');
        if (!container) {
            console.log('Featured products container not found');
            return;
        }
        
        // Clear existing content
        container.innerHTML = '';
        
        // Show all products as featured (more than 10)
        const featuredProducts = window.products || products || [];
        
        if (featuredProducts.length === 0) {
            container.innerHTML = `
                <div class="swiper-slide">
                    <div class="text-center">
                        <i class="fas fa-spa fa-4x text-muted mb-3"></i>
                        <h4>No Products Available</h4>
                        <p class="text-muted">Check back soon for new products!</p>
                    </div>
                </div>
            `;
            return;
        }
        
        featuredProducts.forEach((product, index) => {
            try {
                const slide = document.createElement('div');
                slide.className = 'swiper-slide';
                
                const categoryClass = window.getCategoryClass ? window.getCategoryClass(product.category) : '';
                
                slide.innerHTML = `
                    <div class="product-card">
                        <img src="${product.image}" alt="${product.name}" class="product-image" onerror="this.src='images/place.jpg'; this.onerror=null;" onload="this.style.opacity='1';" style="opacity: 0; transition: opacity 0.3s;">
                        <div class="product-info">
                            <div class="product-category ${categoryClass}">${product.category}</div>
                            <h5 class="product-title">${product.name}</h5>
                            <p class="product-description">${product.description}</p>
                            <div class="product-price">$${product.price.toFixed(2)}</div>
                            <div class="d-flex gap-2">
                                <button class="btn btn-primary btn-sm flex-fill" onclick="addToCart(${product.id})">
                                    <i class="fas fa-cart-plus me-1"></i>Add to Cart
                                </button>
                                <a href="products.html" class="btn btn-outline-primary btn-sm">
                                    <i class="fas fa-eye"></i>
                                </a>
                            </div>
                        </div>
                    </div>
                `;
                
                container.appendChild(slide);
            } catch (error) {
                console.log(`Error creating product slide ${index}:`, error);
            }
        });
        
        // Initialize swiper after loading products
        setTimeout(() => {
            initializeFeaturedProductsSwiper();
        }, 100);
    } catch (error) {
        console.log('Error loading featured products:', error);
    }
}

// Welcome popup functionality
function closeWelcomePopup() {
    try {
        const popup = document.getElementById('welcomePopup');
        if (popup) {
            popup.style.display = 'none';
            localStorage.setItem('welcomePopupShown', 'true');
        }
    } catch (error) {
        console.log('Error in closeWelcomePopup:', error);
    }
}

// Show welcome popup on first visit
function showWelcomePopup() {
    try {
        const hasShownPopup = localStorage.getItem('welcomePopupShown');
        if (!hasShownPopup) {
            const popup = document.getElementById('welcomePopup');
            if (popup) {
                popup.style.display = 'flex';
            }
        }
    } catch (error) {
        console.log('Error in showWelcomePopup:', error);
    }
}

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', initializePage);
