/**
 * Aanchal Handcrafted Sarees - Main Application Script
 */

document.addEventListener('DOMContentLoaded', () => {
    // State Management
    let state = {
        cart: JSON.parse(localStorage.getItem('aanchal_cart')) || [],
        wishlist: JSON.parse(localStorage.getItem('aanchal_wishlist')) || [],
        activeCategory: 'all',
        searchQuery: '',
        activeGalleryCategory: 'all',
        appliedCoupon: null
    };

    // DOM Elements
    const elements = {
        productsGrid: document.getElementById('products-grid'),
        bestsellersGrid: document.getElementById('bestsellers-grid'),
        featuredGrid: document.getElementById('featured-grid'),
        whyUsGrid: document.getElementById('why-us-grid'),
        artisanGrid: document.getElementById('artisan-grid'),
        testimonialsGrid: document.getElementById('testimonials-grid'),
        galleryGrid: document.getElementById('gallery-grid'),
        faqContainer: document.getElementById('faq-container'),
        categoryPills: document.getElementById('category-pills'),
        searchInput: document.getElementById('search-input'),
        cartBadge: document.getElementById('cart-badge'),
        wishlistBadge: document.getElementById('wishlist-badge'),
        cartDrawer: document.getElementById('cart-drawer'),
        drawerBackdrop: document.getElementById('drawer-backdrop'),
        cartItemsContainer: document.getElementById('cart-items-container'),
        cartSubtotal: document.getElementById('cart-subtotal'),
        cartTotal: document.getElementById('cart-total'),
        btnOpenCart: document.getElementById('btn-open-cart'),
        btnCloseCart: document.getElementById('btn-close-cart'),
        btnOpenWishlist: document.getElementById('btn-open-wishlist'),
        quickViewModal: document.getElementById('quick-view-modal'),
        checkoutModal: document.getElementById('checkout-modal'),
        wishlistModal: document.getElementById('wishlist-modal'),
        toastContainer: document.getElementById('toast-container'),
        btnBackTop: document.getElementById('btn-back-top'),
        checkoutForm: document.getElementById('checkout-form'),
        contactForm: document.getElementById('contact-form')
    };

    // Initialize Application
    init();

    function init() {
        renderFeaturedCollections();
        renderProducts();
        renderBestSellers();
        renderWhyUs();
        renderArtisanHeritage();
        renderTestimonials();
        renderGallery();
        renderFAQs();
        renderCategoryFilterPills();
        updateStateBadges();
        setupEventListeners();
    }

    // --------------------------------------------------------------------------
    // Render Functions
    // --------------------------------------------------------------------------

    function renderCategoryFilterPills() {
        if (!elements.categoryPills) return;
        elements.categoryPills.innerHTML = SAREE_CATEGORIES.map(cat => `
            <button class="category-pill ${state.activeCategory === cat.id ? 'active' : ''}" data-cat="${cat.id}">
                ${cat.name}
            </button>
        `).join('');
    }

    function renderFeaturedCollections() {
        if (!elements.featuredGrid) return;
        elements.featuredGrid.innerHTML = FEATURED_COLLECTIONS.map(col => `
            <div class="collection-card">
                <img src="${col.image}" alt="${col.title}" class="collection-img" loading="lazy" />
                <div class="collection-overlay">
                    <span class="collection-badge">${col.badge}</span>
                    <h3 class="collection-title">${col.title}</h3>
                    <p class="collection-desc">${col.desc}</p>
                    <span class="collection-price">${col.price}</span>
                    <div>
                        <button class="btn-primary btn-explore-col" data-col="${col.id}">
                            Explore Collection <span>→</span>
                        </button>
                    </div>
                </div>
            </div>
        `).join('');
    }

    function renderProducts() {
        if (!elements.productsGrid) return;

        const filtered = PRODUCTS.filter(p => {
            const matchesCategory = state.activeCategory === 'all' || p.category === state.activeCategory;
            const matchesSearch = p.name.toLowerCase().includes(state.searchQuery.toLowerCase()) ||
                                  p.categoryName.toLowerCase().includes(state.searchQuery.toLowerCase()) ||
                                  p.fabric.toLowerCase().includes(state.searchQuery.toLowerCase());
            return matchesCategory && matchesSearch;
        });

        if (filtered.length === 0) {
            elements.productsGrid.innerHTML = `
                <div style="grid-column: 1/-1; text-align: center; padding: 60px 20px;">
                    <p style="font-size: 1.4rem; color: var(--color-maroon); font-family: var(--font-heading);">No handcrafted sarees match your search criteria.</p>
                    <p style="color: var(--color-muted); margin-top: 8px;">Try clearing filters or search term.</p>
                    <button class="btn-primary" id="btn-reset-filter" style="margin-top: 20px;">Reset All Filters</button>
                </div>
            `;
            document.getElementById('btn-reset-filter')?.addEventListener('click', () => {
                state.activeCategory = 'all';
                state.searchQuery = '';
                if (elements.searchInput) elements.searchInput.value = '';
                renderCategoryFilterPills();
                renderProducts();
            });
            return;
        }

        elements.productsGrid.innerHTML = filtered.map(product => createProductCardHTML(product)).join('');
    }

    function renderBestSellers() {
        if (!elements.bestsellersGrid) return;
        const bestsellers = PRODUCTS.filter(p => p.isBestSeller);
        elements.bestsellersGrid.innerHTML = bestsellers.map(p => createProductCardHTML(p)).join('');
    }

    function createProductCardHTML(product) {
        const isWishlisted = state.wishlist.some(item => item.id === product.id);
        const starsHTML = '★'.repeat(Math.floor(product.rating)) + '☆'.repeat(5 - Math.floor(product.rating));

        return `
            <div class="product-card" data-id="${product.id}">
                <div class="product-img-wrapper">
                    <img src="${product.image}" alt="${product.name}" class="product-img" loading="lazy" />
                    <span class="product-tag-discount">${product.discount}</span>
                    <button class="btn-wishlist ${isWishlisted ? 'active' : ''}" data-id="${product.id}" title="Save to Wishlist">
                        ${isWishlisted ? '♥' : '♡'}
                    </button>
                    <div class="product-quick-view-overlay">
                        <button class="btn-secondary btn-quick-view" data-id="${product.id}">Quick View</button>
                    </div>
                </div>
                <div class="product-content">
                    <span class="product-category-label">${product.categoryName}</span>
                    <h3 class="product-name">${product.name}</h3>
                    <div class="product-rating">
                        <span>${starsHTML}</span>
                        <span style="color: var(--color-muted); font-size: 0.8rem;">(${product.reviewsCount})</span>
                    </div>
                    <div class="product-price-row">
                        <span class="current-price">₹${product.price.toLocaleString('en-IN')}</span>
                        <span class="original-price">₹${product.originalPrice.toLocaleString('en-IN')}</span>
                    </div>
                    <div class="product-card-actions">
                        <button class="btn-card-cart btn-add-cart" data-id="${product.id}">
                            <span>🛒</span> Add to Cart
                        </button>
                        <button class="btn-card-wa btn-direct-wa" data-id="${product.id}" title="Order on WhatsApp">
                            <span>💬</span>
                        </button>
                    </div>
                </div>
            </div>
        `;
    }

    function renderWhyUs() {
        if (!elements.whyUsGrid) return;
        elements.whyUsGrid.innerHTML = WHY_CHOOSE_US.map(item => `
            <div class="why-card">
                <div class="why-icon">${item.icon}</div>
                <h3 class="why-title">${item.title}</h3>
                <p class="why-desc">${item.desc}</p>
            </div>
        `).join('');
    }

    function renderArtisanHeritage() {
        if (!elements.artisanGrid) return;
        elements.artisanGrid.innerHTML = ARTISAN_STORIES.map(story => `
            <div class="heritage-card">
                <img src="${story.image}" alt="${story.title}" class="heritage-img" loading="lazy" />
                <div class="heritage-content">
                    <span class="heritage-region">${story.region}</span>
                    <h3 class="heritage-card-title">${story.title}</h3>
                    <p class="heritage-text">${story.text}</p>
                </div>
            </div>
        `).join('');
    }

    function renderTestimonials() {
        if (!elements.testimonialsGrid) return;
        elements.testimonialsGrid.innerHTML = TESTIMONIALS.map(t => `
            <div class="testimonial-card">
                <span class="testimonial-quote-mark">“</span>
                <div class="testimonial-rating">${'★'.repeat(t.rating)}</div>
                <p class="testimonial-text">"${t.text}"</p>
                <div class="testimonial-user">
                    <img src="${t.photo}" alt="${t.name}" class="user-photo" />
                    <div>
                        <div class="user-name">${t.name}</div>
                        <div class="user-city">${t.city} • Verified Buyer</div>
                    </div>
                </div>
            </div>
        `).join('');
    }

    function renderGallery() {
        if (!elements.galleryGrid) return;
        elements.galleryGrid.innerHTML = GALLERY_ITEMS.map(g => `
            <div class="gallery-item" data-img="${g.image}" data-caption="${g.caption}">
                <img src="${g.image}" alt="${g.title}" loading="lazy" />
                <div class="gallery-caption-overlay">
                    <h4 style="font-size: 1.2rem; color: var(--color-ivory);">${g.title}</h4>
                    <p style="font-size: 0.85rem; color: var(--color-gold-light);">${g.caption}</p>
                </div>
            </div>
        `).join('');
    }

    function renderFAQs() {
        if (!elements.faqContainer) return;
        elements.faqContainer.innerHTML = FAQS.map((faq, idx) => `
            <div class="faq-card ${idx === 0 ? 'open' : ''}">
                <div class="faq-header">
                    <span>${faq.question}</span>
                    <span class="faq-icon">▼</span>
                </div>
                <div class="faq-body">
                    <p>${faq.answer}</p>
                </div>
            </div>
        `).join('');
    }

    // --------------------------------------------------------------------------
    // Cart & Wishlist Logic
    // --------------------------------------------------------------------------

    function addToCart(productId, qty = 1) {
        const product = PRODUCTS.find(p => p.id === productId);
        if (!product) return;

        const existing = state.cart.find(item => item.id === productId);
        if (existing) {
            existing.quantity += qty;
        } else {
            state.cart.push({ ...product, quantity: qty });
        }

        saveState();
        updateStateBadges();
        renderCartDrawer();
        showToast(`Added "${product.name}" to Cart! 🛒`);
    }

    function updateCartQuantity(productId, delta) {
        const item = state.cart.find(i => i.id === productId);
        if (!item) return;

        item.quantity += delta;
        if (item.quantity <= 0) {
            state.cart = state.cart.filter(i => i.id !== productId);
        }

        saveState();
        updateStateBadges();
        renderCartDrawer();
    }

    function removeFromCart(productId) {
        state.cart = state.cart.filter(i => i.id !== productId);
        saveState();
        updateStateBadges();
        renderCartDrawer();
        showToast('Item removed from cart');
    }

    function toggleWishlist(productId) {
        const product = PRODUCTS.find(p => p.id === productId);
        if (!product) return;

        const index = state.wishlist.findIndex(item => item.id === productId);
        if (index >= 0) {
            state.wishlist.splice(index, 1);
            showToast(`Removed from Wishlist`);
        } else {
            state.wishlist.push(product);
            showToast(`Saved "${product.name}" to Wishlist ♥`);
        }

        saveState();
        updateStateBadges();
        renderProducts();
        renderBestSellers();
    }

    function renderCartDrawer() {
        if (!elements.cartItemsContainer) return;

        if (state.cart.length === 0) {
            elements.cartItemsContainer.innerHTML = `
                <div style="text-align: center; padding: 40px 0; color: var(--color-muted);">
                    <div style="font-size: 3rem; margin-bottom: 12px;">🛍️</div>
                    <p style="font-size: 1.1rem; font-family: var(--font-heading); color: var(--color-maroon);">Your Shopping Cart is Empty</p>
                    <p style="font-size: 0.9rem;">Explore our handcrafted saree collection to add your favorite drapes.</p>
                </div>
            `;
            if (elements.cartSubtotal) elements.cartSubtotal.textContent = '₹0';
            if (elements.cartTotal) elements.cartTotal.textContent = '₹0';
            return;
        }

        const subtotal = state.cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

        elements.cartItemsContainer.innerHTML = state.cart.map(item => `
            <div class="cart-item">
                <img src="${item.image}" alt="${item.name}" class="cart-item-img" />
                <div class="cart-item-info">
                    <h4 class="cart-item-title">${item.name}</h4>
                    <div class="cart-item-price">₹${item.price.toLocaleString('en-IN')}</div>
                    <div class="quantity-controls">
                        <button class="btn-qty" data-id="${item.id}" data-action="dec">-</button>
                        <span class="qty-val">${item.quantity}</span>
                        <button class="btn-qty" data-id="${item.id}" data-action="inc">+</button>
                    </div>
                </div>
                <button class="btn-remove-item" data-id="${item.id}" title="Remove Item">✕</button>
            </div>
        `).join('');

        if (elements.cartSubtotal) elements.cartSubtotal.textContent = `₹${subtotal.toLocaleString('en-IN')}`;
        if (elements.cartTotal) elements.cartTotal.textContent = `₹${subtotal.toLocaleString('en-IN')}`;
    }

    function updateStateBadges() {
        const cartTotalItems = state.cart.reduce((sum, item) => sum + item.quantity, 0);
        if (elements.cartBadge) elements.cartBadge.textContent = cartTotalItems;
        if (elements.wishlistBadge) elements.wishlistBadge.textContent = state.wishlist.length;
    }

    function saveState() {
        localStorage.setItem('aanchal_cart', JSON.stringify(state.cart));
        localStorage.setItem('aanchal_wishlist', JSON.stringify(state.wishlist));
    }

    // --------------------------------------------------------------------------
    // WhatsApp Order Builder & Checkout
    // --------------------------------------------------------------------------

    function openCheckoutModal() {
        if (state.cart.length === 0) {
            showToast('Please add items to your cart before proceeding to checkout.');
            return;
        }

        closeCartDrawer();
        if (!elements.checkoutModal) return;

        const summaryContainer = document.getElementById('checkout-order-summary');
        const subtotal = state.cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

        if (summaryContainer) {
            summaryContainer.innerHTML = `
                <div style="background: var(--color-cream); padding: 16px; border-radius: var(--border-radius-sm); margin-bottom: 20px;">
                    <h4 style="color: var(--color-maroon); font-size: 1.1rem; margin-bottom: 10px;">Order Items (${state.cart.length})</h4>
                    ${state.cart.map(item => `
                        <div style="display: flex; justify-content: space-between; font-size: 0.9rem; margin-bottom: 6px;">
                            <span>${item.quantity}x ${item.name}</span>
                            <span style="font-weight: 600;">₹${(item.price * item.quantity).toLocaleString('en-IN')}</span>
                        </div>
                    `).join('')}
                    <div style="border-top: 1px dashed var(--color-gold); margin-top: 10px; padding-top: 10px; display: flex; justify-content: space-between; font-weight: 700; color: var(--color-maroon); font-size: 1.1rem;">
                        <span>Total Payable:</span>
                        <span>₹${subtotal.toLocaleString('en-IN')}</span>
                    </div>
                </div>
            `;
        }

        elements.checkoutModal.classList.add('active');
    }

    function handleCheckoutSubmit(e) {
        e.preventDefault();

        const name = document.getElementById('co-name').value.trim();
        const phone = document.getElementById('co-phone').value.trim();
        const email = document.getElementById('co-email').value.trim();
        const address = document.getElementById('co-address').value.trim();
        const city = document.getElementById('co-city').value.trim();
        const stateName = document.getElementById('co-state').value.trim();
        const pincode = document.getElementById('co-pincode').value.trim();

        if (!name || !phone || !address || !city || !pincode) {
            showToast('Please fill in all required shipping details.');
            return;
        }

        const subtotal = state.cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

        // Build pre-filled WhatsApp Order Message
        let msg = `*NEW HANDCRAFTED SAREE ORDER - AANCHAL BOUTIQUE*\n`;
        msg += `-----------------------------------------\n`;
        msg += `*Customer Details:*\n`;
        msg += `• *Name:* ${name}\n`;
        msg += `• *Phone:* ${phone}\n`;
        if (email) msg += `• *Email:* ${email}\n`;
        msg += `• *Address:* ${address}, ${city}, ${stateName} - ${pincode}\n\n`;

        msg += `*Selected Sarees:*\n`;
        state.cart.forEach((item, index) => {
            msg += `${index + 1}. *${item.name}*\n`;
            msg += `   Qty: ${item.quantity} | Price: ₹${(item.price * item.quantity).toLocaleString('en-IN')}\n`;
        });

        msg += `-----------------------------------------\n`;
        msg += `*Total Order Amount:* ₹${subtotal.toLocaleString('en-IN')}\n`;
        msg += `-----------------------------------------\n`;
        msg += `Please confirm order availability and share payment link / UPI details. Thank you!`;

        const encodedMsg = encodeURIComponent(msg);
        const waUrl = `https://wa.me/919051707811?text=${encodedMsg}`;

        // Clear Cart state
        state.cart = [];
        saveState();
        updateStateBadges();
        renderCartDrawer();

        elements.checkoutModal.classList.remove('active');

        // Open WhatsApp
        window.open(waUrl, '_blank');
        showToast('Opening WhatsApp to complete your order! 💬');
    }

    function triggerDirectWhatsAppOrder(productId) {
        const product = PRODUCTS.find(p => p.id === productId);
        if (!product) return;

        let msg = `Hello Aanchal Boutique! I am interested in purchasing:\n\n`;
        msg += `*Saree:* ${product.name}\n`;
        msg += `*Category:* ${product.categoryName}\n`;
        msg += `*Fabric:* ${product.fabric}\n`;
        msg += `*Price:* ₹${product.price.toLocaleString('en-IN')}\n\n`;
        msg += `Please let me know availability and delivery details.`;

        const waUrl = `https://wa.me/919051707811?text=${encodeURIComponent(msg)}`;
        window.open(waUrl, '_blank');
    }

    // --------------------------------------------------------------------------
    // Modals & UI Triggers
    // --------------------------------------------------------------------------

    function openQuickView(productId) {
        const product = PRODUCTS.find(p => p.id === productId);
        if (!product || !elements.quickViewModal) return;

        const body = document.getElementById('quick-view-body');
        if (body) {
            body.innerHTML = `
                <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 30px; padding: 30px;" class="quick-view-grid">
                    <div>
                        <img src="${product.image}" alt="${product.name}" style="width: 100%; height: 420px; object-fit: cover; border-radius: var(--border-radius-sm); border: 2px solid var(--color-gold);" />
                    </div>
                    <div style="display: flex; flex-direction: column; justify-content: center;">
                        <span class="product-category-label">${product.categoryName}</span>
                        <h2 style="font-size: 1.8rem; color: var(--color-maroon); margin-bottom: 12px;">${product.name}</h2>
                        <div class="product-price-row">
                            <span class="current-price" style="font-size: 1.8rem;">₹${product.price.toLocaleString('en-IN')}</span>
                            <span class="original-price" style="font-size: 1.1rem;">₹${product.originalPrice.toLocaleString('en-IN')}</span>
                            <span style="color: var(--color-crimson); font-weight: 700;">(${product.discount})</span>
                        </div>
                        <p style="color: var(--color-muted); margin-bottom: 20px; line-height: 1.6;">${product.description}</p>
                        
                        <div style="background: var(--color-cream); padding: 16px; border-radius: var(--border-radius-sm); margin-bottom: 24px; font-size: 0.9rem;">
                            <div style="margin-bottom: 6px;"><strong>Fabric:</strong> ${product.fabric}</div>
                            <div style="margin-bottom: 6px;"><strong>Weave Origin:</strong> ${product.weaveOrigin}</div>
                            <div style="margin-bottom: 6px;"><strong>Blouse Piece:</strong> ${product.blousePiece}</div>
                            <div><strong>Care Instructions:</strong> ${product.care}</div>
                        </div>

                        <div style="display: flex; gap: 14px;">
                            <button class="btn-primary btn-qv-add-cart" data-id="${product.id}" style="flex: 1;">
                                Add to Cart 🛒
                            </button>
                            <button class="btn-whatsapp btn-qv-wa" data-id="${product.id}">
                                Order on WhatsApp 💬
                            </button>
                        </div>
                    </div>
                </div>
            `;

            body.querySelector('.btn-qv-add-cart')?.addEventListener('click', () => {
                addToCart(product.id);
                elements.quickViewModal.classList.remove('active');
            });

            body.querySelector('.btn-qv-wa')?.addEventListener('click', () => {
                triggerDirectWhatsAppOrder(product.id);
                elements.quickViewModal.classList.remove('active');
            });
        }

        elements.quickViewModal.classList.add('active');
    }

    function openWishlistModal() {
        if (!elements.wishlistModal) return;
        const container = document.getElementById('wishlist-modal-body');
        if (!container) return;

        if (state.wishlist.length === 0) {
            container.innerHTML = `
                <div style="text-align: center; padding: 50px 20px;">
                    <div style="font-size: 3rem; margin-bottom: 12px;">♡</div>
                    <h3 style="color: var(--color-maroon); font-size: 1.4rem;">Your Wishlist is Empty</h3>
                    <p style="color: var(--color-muted); margin-top: 8px;">Heart your favorite handcrafted sarees to save them here!</p>
                </div>
            `;
        } else {
            container.innerHTML = `
                <div style="padding: 30px;">
                    <h3 style="color: var(--color-maroon); font-size: 1.6rem; margin-bottom: 20px;">Saved Sarees (${state.wishlist.length})</h3>
                    <div style="display: grid; grid-template-columns: repeat(auto-fill, minmax(220px, 1fr)); gap: 20px;">
                        ${state.wishlist.map(p => `
                            <div style="border: 1px solid var(--color-beige); border-radius: var(--border-radius-sm); overflow: hidden; background: var(--color-white);">
                                <img src="${p.image}" alt="${p.name}" style="width: 100%; height: 200px; object-fit: cover;" />
                                <div style="padding: 14px;">
                                    <h4 style="font-size: 0.95rem; color: var(--color-maroon); margin-bottom: 8px;">${p.name}</h4>
                                    <div style="font-weight: 700; color: var(--color-charcoal); margin-bottom: 12px;">₹${p.price.toLocaleString('en-IN')}</div>
                                    <div style="display: flex; gap: 8px;">
                                        <button class="btn-card-cart btn-wl-move" data-id="${p.id}" style="font-size: 0.8rem; padding: 8px;">Move to Cart</button>
                                        <button class="btn-remove-item btn-wl-remove" data-id="${p.id}">✕</button>
                                    </div>
                                </div>
                            </div>
                        `).join('')}
                    </div>
                </div>
            `;

            container.querySelectorAll('.btn-wl-move').forEach(btn => {
                btn.addEventListener('click', (e) => {
                    const id = e.currentTarget.dataset.id;
                    addToCart(id);
                    toggleWishlist(id);
                    openWishlistModal();
                });
            });

            container.querySelectorAll('.btn-wl-remove').forEach(btn => {
                btn.addEventListener('click', (e) => {
                    const id = e.currentTarget.dataset.id;
                    toggleWishlist(id);
                    openWishlistModal();
                });
            });
        }

        elements.wishlistModal.classList.add('active');
    }

    function openCartDrawer() {
        renderCartDrawer();
        elements.cartDrawer?.classList.add('active');
        elements.drawerBackdrop?.classList.add('active');
    }

    function closeCartDrawer() {
        elements.cartDrawer?.classList.remove('active');
        elements.drawerBackdrop?.classList.remove('active');
    }

    function showToast(msg) {
        if (!elements.toastContainer) return;
        const toast = document.createElement('div');
        toast.className = 'toast-message';
        toast.innerHTML = `<span>✨</span> <span>${msg}</span>`;
        elements.toastContainer.appendChild(toast);

        setTimeout(() => {
            toast.style.opacity = '0';
            toast.style.transform = 'translateX(-100%)';
            setTimeout(() => toast.remove(), 300);
        }, 3500);
    }

    // --------------------------------------------------------------------------
    // Event Listeners setup
    // --------------------------------------------------------------------------

    function setupEventListeners() {
        // Navigation toggle
        const toggleBtn = document.querySelector('.mobile-nav-toggle');
        const navLinks = document.querySelector('.nav-links');
        toggleBtn?.addEventListener('click', () => navLinks?.classList.toggle('active'));

        // Category Pills
        elements.categoryPills?.addEventListener('click', (e) => {
            if (e.target.classList.contains('category-pill')) {
                state.activeCategory = e.target.dataset.cat;
                renderCategoryFilterPills();
                renderProducts();
            }
        });

        // Search Input
        elements.searchInput?.addEventListener('input', (e) => {
            state.searchQuery = e.target.value.trim();
            renderProducts();
        });

        // Product Grid Delegated Events (Cart, Wishlist, QuickView, WhatsApp)
        document.body.addEventListener('click', (e) => {
            const btnCart = e.target.closest('.btn-add-cart');
            if (btnCart) {
                addToCart(btnCart.dataset.id);
                return;
            }

            const btnWishlist = e.target.closest('.btn-wishlist');
            if (btnWishlist) {
                toggleWishlist(btnWishlist.dataset.id);
                return;
            }

            const btnQuick = e.target.closest('.btn-quick-view');
            if (btnQuick) {
                openQuickView(btnQuick.dataset.id);
                return;
            }

            const btnWa = e.target.closest('.btn-direct-wa');
            if (btnWa) {
                triggerDirectWhatsAppOrder(btnWa.dataset.id);
                return;
            }

            const btnExploreCol = e.target.closest('.btn-explore-col');
            if (btnExploreCol) {
                const catalogSec = document.getElementById('catalog');
                catalogSec?.scrollIntoView({ behavior: 'smooth' });
                return;
            }
        });

        // Cart Drawer Events
        elements.btnOpenCart?.addEventListener('click', openCartDrawer);
        elements.btnCloseCart?.addEventListener('click', closeCartDrawer);
        elements.drawerBackdrop?.addEventListener('click', closeCartDrawer);

        elements.cartItemsContainer?.addEventListener('click', (e) => {
            const qtyBtn = e.target.closest('.btn-qty');
            if (qtyBtn) {
                const id = qtyBtn.dataset.id;
                const action = qtyBtn.dataset.action;
                updateCartQuantity(id, action === 'inc' ? 1 : -1);
                return;
            }

            const removeBtn = e.target.closest('.btn-remove-item');
            if (removeBtn) {
                removeFromCart(removeBtn.dataset.id);
                return;
            }
        });

        document.getElementById('btn-proceed-checkout')?.addEventListener('click', openCheckoutModal);

        // Wishlist Button
        elements.btnOpenWishlist?.addEventListener('click', openWishlistModal);

        // Checkout Form Submit
        elements.checkoutForm?.addEventListener('submit', handleCheckoutSubmit);

        // Contact Form Submit
        elements.contactForm?.addEventListener('submit', (e) => {
            e.preventDefault();
            showToast('Thank you for reaching out! We will contact you on WhatsApp shortly.');
            elements.contactForm.reset();
        });

        // Modal Close Buttons
        document.querySelectorAll('.modal-close-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.target.closest('.modal-wrapper')?.classList.remove('active');
            });
        });

        // FAQ Accordion Toggle
        elements.faqContainer?.addEventListener('click', (e) => {
            const header = e.target.closest('.faq-header');
            if (header) {
                const card = header.closest('.faq-card');
                card.classList.toggle('open');
            }
        });

        // Back to top button
        window.addEventListener('scroll', () => {
            if (window.scrollY > 400) {
                elements.btnBackTop?.classList.add('visible');
            } else {
                elements.btnBackTop?.classList.remove('visible');
            }
        });

        elements.btnBackTop?.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }
});
