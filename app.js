/* ==========================================================================
   AURA BEAUTY - CORE APPLICATION JAVASCRIPT
   ========================================================================== */

// 1. DATA STORES
const PRODUCTS = [
    {
        id: 1,
        name: "Luminous Silk Foundation",
        brand: "AURA House",
        category: "foundation",
        price: 68.00,
        oldPrice: 85.00,
        rating: 4.9,
        reviewsCount: 1420,
        badge: "Best Seller",
        badgeType: "bestsellers",
        description: "An award-winning lightweight fluid foundation that delivers flawless, medium buildable coverage and a radiant, airbrushed finish for up to 16 hours.",
        ingredients: "Water, Cyclopentasiloxane, Glycerin, Isododecane, Alcohol Denat., Polyglyceryl-4 Isostearate, Cetyl PEG/PPG-10/1 Dimethicone, Hexyl Laurate, Aluminum Starch Octenylsuccinate, Phenoxyethanol, Magnesium Sulfate, Diphenyl Dimethicone.",
        usage: "Apply from the center of the face outwards using a foundation brush or beauty sponge. Build coverage as desired.",
        shades: [
            { name: "01 Light Ivory", color: "#F9ECE1" },
            { name: "02 Warm Beige", color: "#F3D8C4" },
            { name: "03 Honey Glow", color: "#EAC2A5" },
            { name: "04 Radiant Tan", color: "#DDA682" },
            { name: "05 Deep Amber", color: "#A87251" }
        ],
        images: [
            "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?q=80&w=600&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1596704017254-9b121068fb31?q=80&w=600&auto=format&fit=crop"
        ],
        trending: true,
        collection: "bestsellers",
        skinType: "Normal to Dry",
        finish: "Radiant"
    },
    {
        id: 2,
        name: "Velvet Matte Lipstick",
        brand: "AURA House",
        category: "lipstick",
        price: 38.00,
        oldPrice: null,
        rating: 4.8,
        reviewsCount: 890,
        badge: "New Arrival",
        badgeType: "new",
        description: "A highly pigmented, non-drying matte lipstick that glides on like velvet and provides rich, comfortable color all day.",
        ingredients: "Dimethicone, Octyldodecanol, Polyethylene, Polysilicone-11, Silica, Caprylic/Capric Triglyceride, Kaolin, Synthetic Wax, Bis-Diglyceryl Polyacyladipate-2, Microcrystalline Wax.",
        usage: "Apply directly to lips from the bullet or use a lip brush for ultimate precision. Define edges with a lip liner first.",
        shades: [
            { name: "Rose Whisper", color: "#B85B5F" },
            { name: "Sunset Crimson", color: "#A33835" },
            { name: "Nude Horizon", color: "#C08E7B" },
            { name: "Midnight Plum", color: "#6A2C3E" }
        ],
        images: [
            "https://images.unsplash.com/photo-1586495777744-4413f21062fa?q=80&w=600&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1625093742435-6fa192b6fb10?q=80&w=600&auto=format&fit=crop"
        ],
        trending: true,
        collection: "new",
        skinType: "All Skin Types",
        finish: "Matte"
    },
    {
        id: 3,
        name: "Rose Gold Eyeshadow Palette",
        brand: "AURA House",
        category: "eyeshadow",
        price: 74.00,
        oldPrice: 92.00,
        rating: 5.0,
        reviewsCount: 654,
        badge: "Limited Edition",
        badgeType: "limited",
        description: "A curation of 12 ultra-luxurious shades featuring velvety mattes, sparkling metallics, and wet-look shimmers in warm rose gold tones.",
        ingredients: "Mica, Talc, Zinc Stearate, Caprylic/Capric Triglyceride, Dimethicone, Silica, Boron Nitride, Lauroyl Lysine, Sodium Dehydroacetate, Phenoxyethanol, Sorbic Acid.",
        usage: "Sweep lighter shades across the eyelids as a base, define the crease with medium tones, and pack shimmers onto the center of the lid.",
        shades: [
            { name: "Rose Gold Edition", color: "#D4AF37" }
        ],
        images: [
            "https://images.unsplash.com/photo-1596462502278-27bfdc403348?q=80&w=600&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1512496015851-a90fb38ba796?q=80&w=600&auto=format&fit=crop"
        ],
        trending: true,
        collection: "limited",
        skinType: "All Skin Types",
        finish: "Metallic & Matte"
    },
    {
        id: 4,
        name: "High-Shine Radiant Lip Gloss",
        brand: "LUMIÈRE",
        category: "lipgloss",
        price: 32.00,
        oldPrice: null,
        rating: 4.7,
        reviewsCount: 340,
        badge: "Trending",
        badgeType: "trending",
        description: "A nourishing lip gloss that delivers high-shine luster and instant hydration without stickiness. Infused with shea butter.",
        ingredients: "Hydrogenated Polyisobutene, Polybutene, Caprylic/Capric Triglyceride, Ethylene/Propylene/Styrene Copolymer, Butyrospermum Parkii (Shea) Butter, Silica Silylate.",
        usage: "Wear alone for a glossy tint or layer over your favorite Velvet Matte Lipstick for high-shine dimension.",
        shades: [
            { name: "Champagne Drizzle", color: "#F7E1D7" },
            { name: "Peach Petal", color: "#E8A598" },
            { name: "Gold Glaze", color: "#E6C594" }
        ],
        images: [
            "https://images.unsplash.com/photo-1625093742435-6fa192b6fb10?q=80&w=600&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1586495777744-4413f21062fa?q=80&w=600&auto=format&fit=crop"
        ],
        trending: true,
        collection: "kits",
        skinType: "All Skin Types",
        finish: "Glossy"
    },
    {
        id: 5,
        name: "Luminous Silk Concealer",
        brand: "LUMIÈRE",
        category: "concealer",
        price: 42.00,
        oldPrice: null,
        rating: 4.9,
        reviewsCount: 712,
        badge: "Best Seller",
        badgeType: "bestsellers",
        description: "A high-coverage, crease-proof concealer that brightens dark circles and blurs imperfections with a natural satin skin finish.",
        ingredients: "Water, Dimethicone, Butylene Glycol, Neopentyl Glycol Diheptanoate, Trimethylsiloxysilicate, PEG-10 Dimethicone, Glycerin.",
        usage: "Dab a small amount under eyes or onto imperfections. Blend seamlessly with warm fingertips or a concealer brush.",
        shades: [
            { name: "Vanilla 01", color: "#FAF0E6" },
            { name: "Custard 02", color: "#F3E2D3" },
            { name: "Ginger 03", color: "#E3C6B0" }
        ],
        images: [
            "https://images.unsplash.com/photo-1596704017254-9b121068fb31?q=80&w=600&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?q=80&w=600&auto=format&fit=crop"
        ],
        trending: false,
        collection: "bestsellers",
        skinType: "Normal to Combination",
        finish: "Satin"
    },
    {
        id: 6,
        name: "Translucent Setting Powder",
        brand: "AURA House",
        category: "powder",
        price: 46.00,
        oldPrice: 58.00,
        rating: 4.8,
        reviewsCount: 1105,
        badge: "Save 20%",
        badgeType: "sale",
        description: "An incredibly lightweight, micro-refined setting powder that locks in makeup while absorbing shine and blurring pores.",
        ingredients: "Talc, Magnesium Myristate, Nylon-12, Silica, Caprylic/Capric Triglyceride, Tocopherol, Ascorbyl Palmitate, Methylparaben.",
        usage: "Press into the skin with a powder puff or sweep lightly over the T-zone using a large, fluffy powder brush.",
        shades: [
            { name: "Universal Translucent", color: "#FFF9F2" }
        ],
        images: [
            "https://images.unsplash.com/photo-1503236838914-70308a1f0208?q=80&w=600&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1596462502278-27bfdc403348?q=80&w=600&auto=format&fit=crop"
        ],
        trending: false,
        collection: "bestsellers",
        skinType: "Combination to Oily",
        finish: "Matte"
    }
];

const BLOG_POSTS = [
    {
        id: 1,
        title: "Golden Hour Glow: How to Master the Dewy Skin Ritual",
        excerpt: "Discover the luxury step-by-step masterclass to achieving a flawless, lit-from-within glow using our Luminous Silk Foundation.",
        date: "July 10, 2026",
        category: "Artistry Tips",
        image: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?q=80&w=600&auto=format&fit=crop"
    },
    {
        id: 2,
        title: "The Return of High-Gloss Luxury Lips",
        excerpt: "High-shine lip glosses are dominating international runways. Learn how to wear them alone or layered for editorial impact.",
        date: "June 28, 2026",
        category: "Beauty Trends",
        image: "https://images.unsplash.com/photo-1625093742435-6fa192b6fb10?q=80&w=600&auto=format&fit=crop"
    },
    {
        id: 3,
        title: "Ethical Beauty: Sourcing Luxury Natural Ingredients",
        excerpt: "An inside look into our ethical sourcing roadmap, organic rose botanicals, and high-performance clean cosmetics philosophy.",
        date: "May 15, 2026",
        category: "Sustainability",
        image: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?q=80&w=600&auto=format&fit=crop"
    }
];

const FAQS = [
    {
        q: "What is your shipping policy?",
        a: "AURA Beauty provides complimentary standard shipping on all US orders over $75. Expedited shipping is available at checkout. Standard shipping takes 3-5 business days."
    },
    {
        q: "Are AURA Beauty products cruelty-free?",
        a: "Yes, 100%. AURA Beauty is certified cruelty-free. We do not test our products or ingredients on animals, nor do we request others to do so on our behalf."
    },
    {
        q: "How do I choose the correct foundation shade?",
        a: "You can use our online shade finder tool on the product page or contact one of our beauty experts for a complimentary 1-on-1 virtual color match consultation."
    },
    {
        q: "What is your returns policy?",
        a: "We want you to love your purchase. If you are not entirely satisfied, we gladly offer complimentary returns on unused or gently used products within 30 days of purchase."
    }
];

const OFFERS = [
    {
        title: "The Ultimate Face Glow Set",
        desc: "Includes Luminous Silk Foundation, Liquid Blush, and Setting Powder.",
        price: "$110.00",
        val: "$165.00 Value",
        code: "GLOWSET",
        image: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?q=80&w=400&auto=format&fit=crop"
    },
    {
        title: "Complimentary Luxury Sample Trio",
        desc: "Receive 3 curated deluxe samples of Lip Gloss, Serum, and Primer with every purchase over $50.",
        price: "Free",
        val: "With $50+ purchase",
        code: "DELUXETRIO",
        image: "https://images.unsplash.com/photo-1596704017254-9b121068fb31?q=80&w=400&auto=format&fit=crop"
    }
];

const BRANDS = [
    { name: "AURA House", code: "aura-house", desc: "Our signature in-house range of clean, high-performance makeup.", count: 4 },
    { name: "LUMIÈRE", code: "lumiere", desc: "Sensory, organic formulas focusing on dewy finishes and skin hydration.", count: 2 }
];

// 2. STATE OBJECTS
let state = {
    cart: [],
    wishlist: [],
    giftWrap: false,
    activeShades: {}, // Maps productId -> selected Shade Index
    checkoutStep: 1,
    checkoutData: {
        email: "",
        firstName: "",
        lastName: "",
        address: "",
        city: "",
        zip: "",
        cardNumber: "",
        cardExpiry: "",
        cardCvv: ""
    },
    orders: [
        { id: "AURA-8902", date: "June 25, 2026", status: "Delivered", total: "$106.00" }
    ],
    recentlyViewed: []
};

// Load initial state from LocalStorage if exists
if (localStorage.getItem("aura_cart")) {
    state.cart = JSON.parse(localStorage.getItem("aura_cart"));
}
if (localStorage.getItem("aura_wishlist")) {
    state.wishlist = JSON.parse(localStorage.getItem("aura_wishlist"));
}

// Write mock image frames for 360 preview
const MOCK_360_IMAGES = [
    "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?q=80&w=400&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1596704017254-9b121068fb31?q=80&w=400&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1586495777744-4413f21062fa?q=80&w=400&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1625093742435-6fa192b6fb10?q=80&w=400&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1596462502278-27bfdc403348?q=80&w=400&auto=format&fit=crop"
];

// 3. CORE ROUTER & VIEW CONTROLLER
function router() {
    const hash = window.location.hash || "#/";
    const viewport = document.getElementById("app-viewport");
    
    // Close mega-menu & mobile nav drawer
    document.getElementById("mega-menu").classList.remove("open");
    document.getElementById("mobile-nav-drawer").classList.remove("open");
    window.scrollTo({ top: 0, behavior: 'instant' });

    // Active Navigation Highlighting
    document.querySelectorAll(".nav-link").forEach(link => {
        if (link.getAttribute("href") === hash) {
            link.classList.add("active");
        } else {
            link.classList.remove("active");
        }
    });

    // Parse URL params
    const pathParts = hash.split("?");
    const path = pathParts[0];
    const params = new URLSearchParams(pathParts[1] || "");

    // Route Resolution
    if (path === "#/" || path === "") {
        renderHome(viewport);
    } else if (path === "#/shop") {
        renderShop(viewport, params);
    } else if (path.startsWith("#/product/")) {
        const id = parseInt(path.split("/")[2]);
        renderProductDetail(viewport, id);
    } else if (path === "#/checkout") {
        renderCheckout(viewport);
    } else if (path === "#/account") {
        renderAccount(viewport);
    } else if (path === "#/blog") {
        renderBlog(viewport);
    } else if (path === "#/about") {
        renderAbout(viewport);
    } else if (path === "#/contact") {
        renderContact(viewport);
    } else if (path === "#/brands") {
        renderBrands(viewport);
    } else if (path === "#/offers") {
        renderOffers(viewport);
    } else if (path === "#/faq") {
        renderFAQ(viewport);
    } else if (path === "#/privacy") {
        renderPrivacy(viewport, "Privacy Policy");
    } else if (path === "#/terms") {
        renderPrivacy(viewport, "Terms of Service");
    } else {
        render404(viewport);
    }

    // Initialize Scroll Animations Observer
    setupScrollReveal();
}

// 4. DRAWERS, MODALS & INTERACTIONS SETUP
function initUIListeners() {
    // Header Scroll Indicator & Class toggling
    window.addEventListener("scroll", () => {
        const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
        const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const scrolled = (winScroll / height) * 100;
        document.getElementById("scroll-progress").style.width = scrolled + "%";

        const header = document.getElementById("main-header");
        if (window.scrollY > 50) {
            header.classList.remove("header-transparent");
            header.classList.add("header-solid");
        } else {
            header.classList.add("header-transparent");
            header.classList.remove("header-solid");
        }
    });

    // Hamburger Mobile Menu
    const mobTrigger = document.getElementById("mobile-menu-trigger");
    const mobDrawer = document.getElementById("mobile-nav-drawer");
    const mobClose = document.getElementById("mobile-nav-close");

    mobTrigger.addEventListener("click", () => mobDrawer.classList.add("open"));
    mobClose.addEventListener("click", () => mobDrawer.classList.remove("open"));

    // Cart Drawer Toggle
    const cartTrigger = document.getElementById("cart-trigger");
    const cartDrawer = document.getElementById("cart-drawer");
    const cartClose = document.getElementById("cart-close");

    cartTrigger.addEventListener("click", () => {
        cartDrawer.classList.add("open");
        renderCartDrawerItems();
    });
    cartClose.addEventListener("click", () => cartDrawer.classList.remove("open"));

    // Wishlist Drawer Toggle
    const wishlistTrigger = document.getElementById("wishlist-trigger");
    const wishlistDrawer = document.getElementById("wishlist-drawer");
    const wishlistClose = document.getElementById("wishlist-close");

    wishlistTrigger.addEventListener("click", () => {
        wishlistDrawer.classList.add("open");
        renderWishlistDrawerItems();
    });
    wishlistClose.addEventListener("click", () => wishlistDrawer.classList.remove("open"));

    // Predictive Search Overlay
    const searchTrigger = document.getElementById("search-trigger");
    const searchOverlay = document.getElementById("search-overlay");
    const searchClose = document.getElementById("search-close");
    const searchInput = document.getElementById("predictive-search-input");

    searchTrigger.addEventListener("click", () => {
        searchOverlay.classList.add("open");
        searchInput.focus();
    });
    searchClose.addEventListener("click", () => searchOverlay.classList.remove("open"));

    // Predictive Search Input Logic
    searchInput.addEventListener("input", (e) => {
        const query = e.target.value.toLowerCase().trim();
        const resultsViewport = document.getElementById("search-results-viewport");
        if (!query) {
            resultsViewport.innerHTML = `<p class="search-placeholder-text">Type to search for products, brands, or collections...</p>`;
            return;
        }
        const matches = PRODUCTS.filter(p => p.name.toLowerCase().includes(query) || p.brand.toLowerCase().includes(query) || p.category.toLowerCase().includes(query));
        if (matches.length === 0) {
            resultsViewport.innerHTML = `<p class="search-placeholder-text">No luxury products match your query.</p>`;
        } else {
            resultsViewport.innerHTML = `
                <h4>Matching Collection (${matches.length})</h4>
                <div class="search-suggestions-grid">
                    ${matches.map(p => `
                        <div class="search-suggestion-item">
                            <img src="${p.images[0]}" alt="${p.name}">
                            <div>
                                <a href="#/product/${p.id}" class="search-item-link" onclick="document.getElementById('search-overlay').classList.remove('open')">${p.name}</a>
                                <p>$${p.price.toFixed(2)}</p>
                            </div>
                        </div>
                    `).join('')}
                </div>
            `;
        }
    });

    // Gift Wrap Toggle
    document.getElementById("gift-wrap-toggle").addEventListener("change", (e) => {
        state.giftWrap = e.target.checked;
        updateCartTotals();
    });

    // Hash change handler
    window.addEventListener("hashchange", router);
    
    // Initial router load
    router();
    updateHeaderCounters();
}

// 5. VIEW RENDERERS

// A. HOME VIEW
function renderHome(container) {
    container.innerHTML = `
        <!-- Hero Section -->
        <section class="hero-section">
            <div class="hero-background-glow"></div>
            <div class="hero-container">
                <div class="hero-content-col">
                    <p class="hero-subtitle">The New Art of Radiance</p>
                    <h1 class="hero-title">Elevate Your <span>Beauty Ritual</span></h1>
                    <p class="hero-description">Discover curated luxury makeup essentials formulated with clean, high-performance organic extracts that fuse high-end fashion aesthetics with skin hydration.</p>
                    <div class="hero-actions-row">
                        <a href="#/shop" class="btn btn-primary">Shop Collection</a>
                        <a href="#/about" class="btn btn-secondary">Explore Philosophy</a>
                    </div>
                </div>
                <div class="hero-image-col" id="hero-interactive-image">
                    <div class="hero-main-img-wrapper">
                        <img src="https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?q=80&w=1200&auto=format&fit=crop" alt="AURA Luxury Beauty Composition">
                    </div>
                    <!-- Floating Elements -->
                    <div class="floating-elem floating-1" data-speed="2">
                        <img src="https://images.unsplash.com/photo-1596704017254-9b121068fb31?q=80&w=300&auto=format&fit=crop" alt="Foundation Glow">
                    </div>
                    <div class="floating-elem floating-2" data-speed="-2">
                        <img src="https://images.unsplash.com/photo-1586495777744-4413f21062fa?q=80&w=300&auto=format&fit=crop" alt="Lipstick Matte">
                    </div>
                </div>
            </div>
            <div class="scroll-indicator">
                <span>Scroll</span>
                <div class="scroll-wheel"></div>
            </div>
        </section>

        <!-- Featured Categories -->
        <section class="section-wrapper reveal-on-scroll">
            <div class="section-title-wrapper">
                <p class="section-subtitle">Exquisite Categories</p>
                <h2 class="section-title">Shop by Curated Essentials</h2>
            </div>
            <div class="brands-grid">
                <div class="brand-card">
                    <div class="brand-card-logo"><i class="fa-solid fa-wand-magic-sparkles"></i></div>
                    <h3>Luminous Face</h3>
                    <p class="footer-brand-tag">Flawless foundations & primers</p>
                    <a href="#/shop?category=foundation" class="btn btn-secondary btn-block" style="margin-top: 16px;">Explore</a>
                </div>
                <div class="brand-card">
                    <div class="brand-card-logo"><i class="fa-solid fa-feather"></i></div>
                    <h3>Velvet Lips</h3>
                    <p class="footer-brand-tag">Rich matte & high-shine formulas</p>
                    <a href="#/shop?category=lipstick" class="btn btn-secondary btn-block" style="margin-top: 16px;">Explore</a>
                </div>
                <div class="brand-card">
                    <div class="brand-card-logo"><i class="fa-solid fa-eye"></i></div>
                    <h3>Artistry Eyes</h3>
                    <p class="footer-brand-tag">Saturated pigments & shadows</p>
                    <a href="#/shop?category=eyeshadow" class="btn btn-secondary btn-block" style="margin-top: 16px;">Explore</a>
                </div>
                <div class="brand-card">
                    <div class="brand-card-logo"><i class="fa-solid fa-gift"></i></div>
                    <h3>Luxury Sets</h3>
                    <p class="footer-brand-tag">Curated master kits & gifts</p>
                    <a href="#/shop?collection=kits" class="btn btn-secondary btn-block" style="margin-top: 16px;">Explore</a>
                </div>
            </div>
        </section>

        <!-- Best Sellers Grid -->
        <section class="section-wrapper reveal-on-scroll">
            <div class="section-title-wrapper">
                <p class="section-subtitle">Highly Coveted</p>
                <h2 class="section-title">The Best Sellers</h2>
            </div>
            <div class="product-grid">
                ${renderProductListMarkup(PRODUCTS.filter(p => p.collection === "bestsellers"))}
            </div>
        </section>

        <!-- Before / After Interactive Showcase -->
        <section class="section-wrapper reveal-on-scroll">
            <div class="section-title-wrapper">
                <p class="section-subtitle">Visible Artistry</p>
                <h2 class="section-title">The Foundation Transformation</h2>
            </div>
            <div class="before-after-container" id="before-after-slider">
                <div class="before-after-img before-img"></div>
                <div class="before-after-img after-img" id="after-img-mask"></div>
                <div class="before-after-slider-bar" id="slider-bar">
                    <div class="before-after-handle">
                        <i class="fa-solid fa-chevron-left"></i>
                        <i class="fa-solid fa-chevron-right"></i>
                    </div>
                </div>
                <span class="ba-badge left">Before</span>
                <span class="ba-badge right">After</span>
            </div>
        </section>

        <!-- Product Comparison Banner & Showcase -->
        <section class="section-wrapper reveal-on-scroll">
            <div class="section-title-wrapper">
                <p class="section-subtitle">AURA Artistry Hub</p>
                <h2 class="section-title">Compare Formulas & Finishes</h2>
            </div>
            <div class="compare-table-container">
                <table class="compare-table">
                    <thead>
                        <tr>
                            <th>Feature</th>
                            <th>Luminous Silk Foundation</th>
                            <th>Translucent Setting Powder</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td><strong>Finish</strong></td>
                            <td>Radiant Glow</td>
                            <td>Smooth Velvet Matte</td>
                        </tr>
                        <tr>
                            <td><strong>Coverage</strong></td>
                            <td>Medium Buildable</td>
                            <td>Sheer Weightless</td>
                        </tr>
                        <tr>
                            <td><strong>Skin Type</strong></td>
                            <td>Normal to Dry</td>
                            <td>Combination to Oily</td>
                        </tr>
                        <tr>
                            <td><strong>Wear Time</strong></td>
                            <td>Up to 16 Hours</td>
                            <td>Up to 12 Hours</td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </section>

        <!-- New Arrivals Showcase -->
        <section class="section-wrapper reveal-on-scroll">
            <div class="section-title-wrapper">
                <p class="section-subtitle">Freshly Curated</p>
                <h2 class="section-title">The New Arrivals</h2>
            </div>
            <div class="product-grid">
                ${renderProductListMarkup(PRODUCTS.filter(p => p.collection === "new"))}
            </div>
        </section>

        <!-- Testimonials -->
        <section class="section-wrapper reveal-on-scroll">
            <div class="section-title-wrapper">
                <p class="section-subtitle">AURA Devotees</p>
                <h2 class="section-title">Customer Whispers</h2>
            </div>
            <div class="brands-grid">
                <div class="brand-card">
                    <div class="product-rating"><i class="fa-solid fa-star"></i><i class="fa-solid fa-star"></i><i class="fa-solid fa-star"></i><i class="fa-solid fa-star"></i><i class="fa-solid fa-star"></i></div>
                    <p style="font-style: italic; font-size: 13px; color: var(--color-text-muted); line-height: 1.6;">"The Luminous Silk Foundation melts into my skin. It feels like absolute silk and looks radiant even after a long workday. Unbelievable finish!"</p>
                    <h4 style="margin-top: 12px; font-size: 12px; letter-spacing: 0.1em; text-transform: uppercase;">Eleanor V.</h4>
                </div>
                <div class="brand-card">
                    <div class="product-rating"><i class="fa-solid fa-star"></i><i class="fa-solid fa-star"></i><i class="fa-solid fa-star"></i><i class="fa-solid fa-star"></i><i class="fa-solid fa-star"></i></div>
                    <p style="font-style: italic; font-size: 13px; color: var(--color-text-muted); line-height: 1.6;">"The Velvet Matte Lipstick stays rich and moisturized all night. I wore Sunset Crimson for my wedding event and got endless compliments."</p>
                    <h4 style="margin-top: 12px; font-size: 12px; letter-spacing: 0.1em; text-transform: uppercase;">Sofia R.</h4>
                </div>
                <div class="brand-card">
                    <div class="product-rating"><i class="fa-solid fa-star"></i><i class="fa-solid fa-star"></i><i class="fa-solid fa-star"></i><i class="fa-solid fa-star"></i><i class="fa-solid fa-star"></i></div>
                    <p style="font-style: italic; font-size: 13px; color: var(--color-text-muted); line-height: 1.6;">"A beautiful luxury brand. Everything from the rose gold details to the organic formulas screams premium. Will never shop elsewhere again."</p>
                    <h4 style="margin-top: 12px; font-size: 12px; letter-spacing: 0.1em; text-transform: uppercase;">Penelope K.</h4>
                </div>
                <div class="brand-card">
                    <div class="product-rating"><i class="fa-solid fa-star"></i><i class="fa-solid fa-star"></i><i class="fa-solid fa-star"></i><i class="fa-solid fa-star"></i><i class="fa-solid fa-star"></i></div>
                    <p style="font-style: italic; font-size: 13px; color: var(--color-text-muted); line-height: 1.6;">"The Translucent setting powder is like real-life Photoshop. No white cast, just beautiful poreless satin skin. Strongly recommend."</p>
                    <h4 style="margin-top: 12px; font-size: 12px; letter-spacing: 0.1em; text-transform: uppercase;">Amelia T.</h4>
                </div>
            </div>
        </section>
    `;

    // Initialize Hero Parallax and Before/After slider handlers
    setupHeroParallax();
    setupBeforeAfterSlider();
}

// B. SHOP VIEW WITH FILTERS & SORT
function renderShop(container, params) {
    const activeCategory = params.get("category") || "";
    const activeCollection = params.get("collection") || "";
    const activeSearch = params.get("search") || "";

    // Set initial filtering UI state
    let filteredList = [...PRODUCTS];

    if (activeCategory) filteredList = filteredList.filter(p => p.category === activeCategory);
    if (activeCollection) filteredList = filteredList.filter(p => p.collection === activeCollection);
    if (activeSearch) filteredList = filteredList.filter(p => p.name.toLowerCase().includes(activeSearch.toLowerCase()));

    container.innerHTML = `
        <section class="section-wrapper" style="padding-top: calc(var(--header-height) + 20px);">
            <div class="section-title-wrapper">
                <p class="section-subtitle">Exquisite Collection</p>
                <h1 class="section-title">Shop All Cosmetics</h1>
            </div>

            <div class="shop-toolbar">
                <p><span id="shop-result-count">${filteredList.length}</span> Products Found</p>
                <select id="shop-sort" class="sort-select">
                    <option value="featured">Featured Favorites</option>
                    <option value="low-high">Price: Low to High</option>
                    <option value="high-low">Price: High to Low</option>
                    <option value="rating">Top Rated</option>
                </select>
            </div>

            <div class="shop-layout">
                <!-- Advanced Sidebar Filters -->
                <aside class="filter-sidebar">
                    <div class="filter-group">
                        <h4>Category</h4>
                        <div class="filter-list">
                            <label class="checkbox-container">Foundation
                                <input type="checkbox" class="filter-chk-category" value="foundation" ${activeCategory === 'foundation' ? 'checked' : ''}>
                                <span class="checkmark"></span>
                            </label>
                            <label class="checkbox-container">Lipstick
                                <input type="checkbox" class="filter-chk-category" value="lipstick" ${activeCategory === 'lipstick' ? 'checked' : ''}>
                                <span class="checkmark"></span>
                            </label>
                            <label class="checkbox-container">Lip Gloss
                                <input type="checkbox" class="filter-chk-category" value="lipgloss" ${activeCategory === 'lipgloss' ? 'checked' : ''}>
                                <span class="checkmark"></span>
                            </label>
                            <label class="checkbox-container">Eyeshadow
                                <input type="checkbox" class="filter-chk-category" value="eyeshadow" ${activeCategory === 'eyeshadow' ? 'checked' : ''}>
                                <span class="checkmark"></span>
                            </label>
                            <label class="checkbox-container">Setting Powder
                                <input type="checkbox" class="filter-chk-category" value="powder" ${activeCategory === 'powder' ? 'checked' : ''}>
                                <span class="checkmark"></span>
                            </label>
                        </div>
                    </div>

                    <div class="filter-group">
                        <h4>Skin Finish</h4>
                        <div class="filter-list">
                            <label class="checkbox-container">Radiant Glow
                                <input type="checkbox" class="filter-chk-finish" value="Radiant">
                                <span class="checkmark"></span>
                            </label>
                            <label class="checkbox-container">Velvet Matte
                                <input type="checkbox" class="filter-chk-finish" value="Matte">
                                <span class="checkmark"></span>
                            </label>
                            <label class="checkbox-container">Glossy Luster
                                <input type="checkbox" class="filter-chk-finish" value="Glossy">
                                <span class="checkmark"></span>
                            </label>
                            <label class="checkbox-container">Satin Perfection
                                <input type="checkbox" class="filter-chk-finish" value="Satin">
                                <span class="checkmark"></span>
                            </label>
                        </div>
                    </div>

                    <div class="filter-group">
                        <h4>Brand</h4>
                        <div class="filter-list">
                            <label class="checkbox-container">AURA House
                                <input type="checkbox" class="filter-chk-brand" value="AURA House">
                                <span class="checkmark"></span>
                            </label>
                            <label class="checkbox-container">LUMIÈRE
                                <input type="checkbox" class="filter-chk-brand" value="LUMIÈRE">
                                <span class="checkmark"></span>
                            </label>
                        </div>
                    </div>
                </aside>

                <!-- Products Viewport -->
                <div class="product-grid" id="shop-products-grid">
                    ${renderProductListMarkup(filteredList)}
                </div>
            </div>
        </section>
    `;

    // Active Shop filtering logic
    const checkboxes = container.querySelectorAll("input[type='checkbox']");
    const sortSelect = container.querySelector("#shop-sort");

    const applyFilters = () => {
        let results = [...PRODUCTS];

        // Filter categories
        const checkedCategories = Array.from(container.querySelectorAll(".filter-chk-category:checked")).map(el => el.value);
        if (checkedCategories.length > 0) {
            results = results.filter(p => checkedCategories.includes(p.category));
        }

        // Filter finishes
        const checkedFinishes = Array.from(container.querySelectorAll(".filter-chk-finish:checked")).map(el => el.value);
        if (checkedFinishes.length > 0) {
            results = results.filter(p => checkedFinishes.includes(p.finish));
        }

        // Filter brands
        const checkedBrands = Array.from(container.querySelectorAll(".filter-chk-brand:checked")).map(el => el.value);
        if (checkedBrands.length > 0) {
            results = results.filter(p => checkedBrands.includes(p.brand));
        }

        // Sort Options
        const sortVal = sortSelect.value;
        if (sortVal === "low-high") {
            results.sort((a, b) => a.price - b.price);
        } else if (sortVal === "high-low") {
            results.sort((a, b) => b.price - a.price);
        } else if (sortVal === "rating") {
            results.sort((a, b) => b.rating - a.rating);
        }

        // Update count & DOM
        document.getElementById("shop-result-count").innerText = results.length;
        document.getElementById("shop-products-grid").innerHTML = renderProductListMarkup(results);
    };

    checkboxes.forEach(chk => chk.addEventListener("change", applyFilters));
    sortSelect.addEventListener("change", applyFilters);
}

// C. PRODUCT DETAIL VIEW (360 PREVIEW & GALLERY)
function renderProductDetail(container, id) {
    const product = PRODUCTS.find(p => p.id === id);
    if (!product) {
        render404(container);
        return;
    }

    // Add to recently viewed state
    if (!state.recentlyViewed.includes(product.id)) {
        state.recentlyViewed.push(product.id);
    }

    container.innerHTML = `
        <section class="section-wrapper" style="padding-top: calc(var(--header-height) + 20px);">
            <div class="product-detail-grid">
                <!-- Gallery Column -->
                <div class="product-detail-gallery">
                    <div class="main-gallery-view" id="main-gallery-view-box">
                        <img src="${product.images[0]}" alt="${product.name}" id="product-main-view-image">
                    </div>
                    <div class="gallery-thumbnails">
                        ${product.images.map((img, idx) => `
                            <button class="thumbnail-btn ${idx === 0 ? 'active' : ''}" data-img="${img}">
                                <img src="${img}" alt="${product.name} Thumbnail">
                            </button>
                        `).join('')}
                    </div>

                    <!-- 360 Degree View Simulator -->
                    <div style="margin-top: 40px; border-top: 1px solid var(--color-border); padding-top: 20px;">
                        <h4 style="font-size: 11px; text-transform: uppercase; letter-spacing: 0.1em; margin-bottom: var(--space-md);">Interactive 360° Studio view</h4>
                        <div class="view-360-container" id="product-360-container">
                            <img src="${MOCK_360_IMAGES[0]}" alt="360 Frame" class="frame-360" id="frame-360-element">
                            <div class="hint-360">
                                <i class="fa-solid fa-arrows-left-right"></i> Drag horizontally to spin
                            </div>
                        </div>
                    </div>
                </div>

                <!-- Info Details Column -->
                <div class="product-detail-info">
                    <p class="product-brand">${product.brand}</p>
                    <h1 class="product-title-luxury">${product.name}</h1>
                    <div class="product-rating" style="text-align: left; margin-bottom: var(--space-md);">
                        <i class="fa-solid fa-star"></i><i class="fa-solid fa-star"></i><i class="fa-solid fa-star"></i><i class="fa-solid fa-star"></i><i class="fa-solid fa-star"></i>
                        <span>(${product.reviewsCount} Luxury Reviews)</span>
                    </div>
                    <div class="product-prices" style="justify-content: flex-start; font-size: 24px; margin-bottom: var(--space-lg);">
                        <span>$${product.price.toFixed(2)}</span>
                        ${product.oldPrice ? `<span class="price-old">$${product.oldPrice.toFixed(2)}</span>` : ''}
                    </div>

                    <p class="product-detail-desc">${product.description}</p>

                    <!-- Shade Swatch Selector -->
                    <div class="shades-selector-wrapper">
                        <h4>Select Shade: <span id="selected-shade-name" style="font-weight: 600; color: var(--color-text-muted);">${product.shades[0].name}</span></h4>
                        <div class="shade-selector-swatches">
                            ${product.shades.map((s, idx) => `
                                <div class="swatch-dot ${idx === 0 ? 'active' : ''}" style="background-color: ${s.color};" data-shade-idx="${idx}" data-shade-name="${s.name}"></div>
                            `).join('')}
                        </div>
                    </div>

                    <div style="display: flex; gap: var(--space-md); margin-bottom: var(--space-xl);">
                        <button class="btn btn-primary" style="flex: 1;" id="add-to-cart-detail-btn">Add to Shopping Bag</button>
                        <button class="btn btn-secondary" id="add-to-wishlist-detail-btn" style="width: 55px; display: flex; align-items: center; justify-content: center; font-size: 16px;"><i class="fa-regular fa-heart"></i></button>
                    </div>

                    <!-- Accordion Info Blocks -->
                    <div class="accordion-container">
                        <div class="accordion-item active">
                            <button class="accordion-header">Ingredients <i class="fa-solid fa-chevron-down"></i></button>
                            <div class="accordion-content">
                                <p>${product.ingredients}</p>
                            </div>
                        </div>
                        <div class="accordion-item">
                            <button class="accordion-header">How to Use <i class="fa-solid fa-chevron-down"></i></button>
                            <div class="accordion-content">
                                <p>${product.usage}</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Sticky Buy Box -->
            <div class="sticky-buy-box" id="product-detail-sticky-box">
                <div style="display: flex; align-items: center; gap: var(--space-md);">
                    <img src="${product.images[0]}" alt="${product.name}" style="width: 50px; height: 50px; border-radius: var(--radius-sm);">
                    <div>
                        <h4 style="font-size: 13px; font-weight: 600;">${product.name}</h4>
                        <p style="font-size: 12px; color: var(--color-accent-rose); font-weight: 500;">$${product.price.toFixed(2)}</p>
                    </div>
                </div>
                <button class="btn btn-primary" id="sticky-add-btn">Add to Bag</button>
            </div>
        </section>
    `;

    // Interactive details implementation
    setupProductDetailInteractions(product);
}

// D. WISHLIST VIEW (Drawer-based implementation but accessible)
function renderWishlistDrawerItems() {
    const listContainer = document.getElementById("wishlist-drawer-items");
    if (state.wishlist.length === 0) {
        listContainer.innerHTML = `<p class="empty-message">Your luxury wishlist is currently empty.</p>`;
        return;
    }
    listContainer.innerHTML = state.wishlist.map(id => {
        const item = PRODUCTS.find(p => p.id === id);
        if (!item) return '';
        return `
            <div class="cart-item">
                <img src="${item.images[0]}" alt="${item.name}" class="cart-item-img">
                <div class="cart-item-details">
                    <div>
                        <h4 class="cart-item-title">${item.name}</h4>
                        <p class="cart-item-shade">$${item.price.toFixed(2)}</p>
                    </div>
                    <div style="display: flex; gap: var(--space-sm); align-items: center; margin-top: 8px;">
                        <button class="btn btn-primary" onclick="moveWishlistToCart(${item.id})" style="padding: 6px 12px; font-size: 9px;">Add to Bag</button>
                        <button onclick="removeFromWishlist(${item.id})" style="font-size: 13px; color: var(--color-text-muted);"><i class="fa-solid fa-trash"></i></button>
                    </div>
                </div>
            </div>
        `;
    }).join('');
}

// E. CART DRAWER VIEW & CALCULATOR
function renderCartDrawerItems() {
    const listContainer = document.getElementById("cart-drawer-items");
    if (state.cart.length === 0) {
        listContainer.innerHTML = `<p class="empty-message">Your shopping bag is empty.</p>`;
        document.getElementById("cart-drawer-footer-sec").style.display = "none";
        return;
    }
    document.getElementById("cart-drawer-footer-sec").style.display = "block";
    listContainer.innerHTML = state.cart.map((cartItem, idx) => {
        const product = PRODUCTS.find(p => p.id === cartItem.id);
        if (!product) return '';
        return `
            <div class="cart-item">
                <img src="${product.images[0]}" alt="${product.name}" class="cart-item-img">
                <div class="cart-item-details">
                    <div>
                        <h4 class="cart-item-title">${product.name}</h4>
                        <p class="cart-item-shade">Shade: ${cartItem.shade}</p>
                    </div>
                    <div class="cart-qty-price-row">
                        <div class="qty-control">
                            <button class="qty-btn" onclick="updateQty(${idx}, -1)">-</button>
                            <span class="qty-val">${cartItem.qty}</span>
                            <button class="qty-btn" onclick="updateQty(${idx}, 1)">+</button>
                        </div>
                        <span style="font-weight: 600;">$${(product.price * cartItem.qty).toFixed(2)}</span>
                    </div>
                </div>
            </div>
        `;
    }).join('');
    updateCartTotals();
}

function updateCartTotals() {
    let subtotal = 0;
    state.cart.forEach(item => {
        const product = PRODUCTS.find(p => p.id === item.id);
        if (product) {
            subtotal += product.price * item.qty;
        }
    });

    if (state.giftWrap) {
        subtotal += 5.00;
    }

    document.getElementById("cart-subtotal").innerText = `$${subtotal.toFixed(2)}`;

    // Free shipping threshold calculator ($75)
    const threshold = 75.00;
    const progressText = document.getElementById("shipping-progress-text");
    const progressBar = document.querySelector(".shipping-progress-fill");

    if (subtotal >= threshold) {
        progressText.innerText = "Congratulations! You have unlocked complimentary shipping.";
        progressBar.style.width = "100%";
    } else {
        const remaining = threshold - subtotal;
        progressText.innerText = `Spend $${remaining.toFixed(2)} more for Free Shipping`;
        const percentage = (subtotal / threshold) * 100;
        progressBar.style.width = `${percentage}%`;
    }
}

// F. MULTI-STEP CHECKOUT VIEW
function renderCheckout(container) {
    if (state.cart.length === 0) {
        container.innerHTML = `
            <section class="section-wrapper" style="padding-top: calc(var(--header-height) + 40px); text-align: center;">
                <h2 class="product-title-luxury">Your bag is empty</h2>
                <p class="footer-brand-tag" style="margin-top: 16px;">Add items to your shopping bag to continue.</p>
                <a href="#/shop" class="btn btn-primary" style="margin-top: 24px;">Return to Shop</a>
            </section>
        `;
        return;
    }

    container.innerHTML = `
        <section class="section-wrapper" style="padding-top: calc(var(--header-height) + 20px);">
            <div class="checkout-grid">
                <!-- Form steps -->
                <div>
                    <div class="checkout-steps">
                        <span class="checkout-step ${state.checkoutStep === 1 ? 'active' : ''}">1. Information</span>
                        <span class="checkout-step ${state.checkoutStep === 2 ? 'active' : ''}">2. Payment</span>
                        <span class="checkout-step ${state.checkoutStep === 3 ? 'active' : ''}">3. Review</span>
                    </div>

                    <div id="checkout-step-content">
                        ${renderCheckoutStepForm()}
                    </div>
                </div>

                <!-- Summary Column -->
                <div style="background-color: var(--color-secondary); padding: var(--space-xl); border: 1px solid var(--color-border); height: fit-content;">
                    <h3 style="font-family: var(--font-serif); font-size: 18px; margin-bottom: var(--space-lg); border-bottom: 1px solid var(--color-border); padding-bottom: var(--space-sm);">Order Summary</h3>
                    <div style="max-height: 250px; overflow-y: auto; margin-bottom: var(--space-lg);">
                        ${state.cart.map(item => {
                            const p = PRODUCTS.find(pr => pr.id === item.id);
                            return `
                                <div style="display: flex; justify-content: space-between; margin-bottom: var(--space-sm); font-size: 13px;">
                                    <span>${p.name} (x${item.qty})</span>
                                    <span>$${(p.price * item.qty).toFixed(2)}</span>
                                </div>
                            `;
                        }).join('')}
                    </div>
                    <div style="display: flex; justify-content: space-between; margin-top: var(--space-md); border-top: 1px solid var(--color-border); padding-top: var(--space-md); font-weight: 600;">
                        <span>Estimated Total</span>
                        <span id="checkout-grand-total"></span>
                    </div>
                </div>
            </div>
        </section>
    `;

    // Recalc total on Checkout screen
    let total = 0;
    state.cart.forEach(item => {
        const p = PRODUCTS.find(pr => pr.id === item.id);
        total += p.price * item.qty;
    });
    if (state.giftWrap) total += 5.00;
    document.getElementById("checkout-grand-total").innerText = `$${total.toFixed(2)}`;

    setupCheckoutStepHandlers(container);
}

function renderCheckoutStepForm() {
    if (state.checkoutStep === 1) {
        return `
            <form id="checkout-form-step1">
                <h2 style="font-family: var(--font-serif); font-size: 24px; margin-bottom: var(--space-lg);">Delivery Address</h2>
                <div class="form-group">
                    <label>Email Address</label>
                    <input type="email" class="form-control" id="checkout-email" value="${state.checkoutData.email}" required>
                </div>
                <div style="display: grid; grid-template-columns: 1fr 1fr; gap: var(--space-md);">
                    <div class="form-group">
                        <label>First Name</label>
                        <input type="text" class="form-control" id="checkout-fname" value="${state.checkoutData.firstName}" required>
                    </div>
                    <div class="form-group">
                        <label>Last Name</label>
                        <input type="text" class="form-control" id="checkout-lname" value="${state.checkoutData.lastName}" required>
                    </div>
                </div>
                <div class="form-group">
                    <label>Address</label>
                    <input type="text" class="form-control" id="checkout-address" value="${state.checkoutData.address}" required>
                </div>
                <div style="display: grid; grid-template-columns: 1fr 1fr; gap: var(--space-md);">
                    <div class="form-group">
                        <label>City</label>
                        <input type="text" class="form-control" id="checkout-city" value="${state.checkoutData.city}" required>
                    </div>
                    <div class="form-group">
                        <label>Zip/Postal Code</label>
                        <input type="text" class="form-control" id="checkout-zip" value="${state.checkoutData.zip}" required>
                    </div>
                </div>
                <button type="submit" class="btn btn-primary" style="margin-top: 24px;">Continue to Payment</button>
            </form>
        `;
    } else if (state.checkoutStep === 2) {
        return `
            <form id="checkout-form-step2">
                <h2 style="font-family: var(--font-serif); font-size: 24px; margin-bottom: var(--space-lg);">Credit Card Payment</h2>
                <div class="form-group">
                    <label>Card Number</label>
                    <input type="text" class="form-control" placeholder="1111 2222 3333 4444" id="checkout-card" value="${state.checkoutData.cardNumber}" required>
                </div>
                <div style="display: grid; grid-template-columns: 1fr 1fr; gap: var(--space-md);">
                    <div class="form-group">
                        <label>Expiration Date</label>
                        <input type="text" class="form-control" placeholder="MM/YY" id="checkout-expiry" value="${state.checkoutData.cardExpiry}" required>
                    </div>
                    <div class="form-group">
                        <label>CVV/Security Code</label>
                        <input type="password" class="form-control" placeholder="123" id="checkout-cvv" value="${state.checkoutData.cardCvv}" required>
                    </div>
                </div>
                <div style="display: flex; gap: var(--space-md); margin-top: 24px;">
                    <button type="button" class="btn btn-secondary" onclick="changeCheckoutStep(1)">Back</button>
                    <button type="submit" class="btn btn-primary">Review & Order</button>
                </div>
            </form>
        `;
    } else {
        return `
            <div>
                <h2 style="font-family: var(--font-serif); font-size: 24px; margin-bottom: var(--space-lg);">Review & Place Order</h2>
                <div style="background-color: var(--color-secondary); padding: var(--space-md); border: 1px solid var(--color-border); margin-bottom: var(--space-lg);">
                    <p><strong>Deliver To:</strong> ${state.checkoutData.firstName} ${state.checkoutData.lastName}</p>
                    <p>${state.checkoutData.address}, ${state.checkoutData.city}, ${state.checkoutData.zip}</p>
                    <p style="margin-top: 8px;"><strong>Payment Card:</strong> **** **** **** ${state.checkoutData.cardNumber.slice(-4) || '4444'}</p>
                </div>
                <div style="display: flex; gap: var(--space-md); margin-top: 24px;">
                    <button type="button" class="btn btn-secondary" onclick="changeCheckoutStep(2)">Back</button>
                    <button class="btn btn-primary" onclick="completeCheckoutOrder()">Submit Order</button>
                </div>
            </div>
        `;
    }
}

// G. CUSTOMER ACCOUNT VIEW
function renderAccount(container) {
    container.innerHTML = `
        <section class="section-wrapper" style="padding-top: calc(var(--header-height) + 20px);">
            <div class="section-title-wrapper" style="text-align: left;">
                <p class="section-subtitle">Private Access</p>
                <h1 class="section-title">Welcome Back, Eleanor</h1>
            </div>

            <div class="account-layout">
                <aside class="account-sidebar-nav">
                    <button class="account-nav-btn active" data-tab="orders">Orders History</button>
                    <button class="account-nav-btn" data-tab="profile">My Profile</button>
                    <button class="account-nav-btn" onclick="logoutUser()">Log Out</button>
                </aside>

                <div id="account-tab-content">
                    ${renderAccountOrders()}
                </div>
            </div>
        </section>
    `;

    // Account tabs switching
    const navButtons = container.querySelectorAll(".account-nav-btn");
    navButtons.forEach(btn => {
        btn.addEventListener("click", () => {
            const tab = btn.getAttribute("data-tab");
            if (!tab) return;
            navButtons.forEach(b => b.classList.remove("active"));
            btn.classList.add("active");

            if (tab === "orders") {
                container.getElementById("account-tab-content").innerHTML = renderAccountOrders();
            } else if (tab === "profile") {
                container.getElementById("account-tab-content").innerHTML = renderAccountProfile();
            }
        });
    });
}

function renderAccountOrders() {
    return `
        <h2 style="font-family: var(--font-serif); font-size: 22px; margin-bottom: var(--space-md);">Your Orders</h2>
        ${state.orders.length === 0 ? '<p>No orders placed yet.</p>' : `
            <table class="compare-table">
                <thead>
                    <tr>
                        <th>Order ID</th>
                        <th>Date</th>
                        <th>Status</th>
                        <th>Total</th>
                    </tr>
                </thead>
                <tbody>
                    ${state.orders.map(o => `
                        <tr>
                            <td><strong>${o.id}</strong></td>
                            <td>${o.date}</td>
                            <td><span style="color: var(--color-success); font-weight: 600;">${o.status}</span></td>
                            <td>${o.total}</td>
                        </tr>
                    `).join('')}
                </tbody>
            </table>
        `}
    `;
}

function renderAccountProfile() {
    return `
        <h2 style="font-family: var(--font-serif); font-size: 22px; margin-bottom: var(--space-md);">Profile Settings</h2>
        <div style="background-color: var(--color-secondary); padding: var(--space-lg); border: 1px solid var(--color-border); max-width: 500px;">
            <p style="margin-bottom: 8px;"><strong>Full Name:</strong> Eleanor Vane</p>
            <p style="margin-bottom: 8px;"><strong>Email Address:</strong> eleanor.vane@aura-house.com</p>
            <p><strong>Joined House:</strong> January 2026</p>
            <button class="btn btn-secondary" style="margin-top: 16px;">Edit Profile Information</button>
        </div>
    `;
}

// H. EDITORIAL BLOG VIEW
function renderBlog(container) {
    container.innerHTML = `
        <section class="section-wrapper" style="padding-top: calc(var(--header-height) + 20px);">
            <div class="section-title-wrapper">
                <p class="section-subtitle">AURA Artistry Journal</p>
                <h1 class="section-title">The Editorial</h1>
            </div>

            <div class="blog-grid">
                ${BLOG_POSTS.map(post => `
                    <article class="blog-card reveal-on-scroll">
                        <div class="blog-img-wrapper">
                            <img src="${post.image}" alt="${post.title}">
                        </div>
                        <div class="blog-content">
                            <span class="blog-date">${post.date} • ${post.category}</span>
                            <h3 class="blog-title">${post.title}</h3>
                            <p class="footer-brand-tag" style="margin-bottom: 16px;">${post.excerpt}</p>
                            <a href="#/blog" class="btn btn-secondary btn-block">Read Article</a>
                        </div>
                    </article>
                `).join('')}
            </div>
        </section>
    `;
}

// I. STORIES & PHILOSOPHY (ABOUT PAGE)
function renderAbout(container) {
    container.innerHTML = `
        <section class="section-wrapper" style="padding-top: calc(var(--header-height) + 20px);">
            <div class="section-title-wrapper">
                <p class="section-subtitle">Heritage & Vision</p>
                <h1 class="section-title">The House of AURA</h1>
            </div>

            <div class="checkout-grid" style="align-items: center; margin-bottom: var(--space-giant);">
                <div class="hero-main-img-wrapper" style="width: 100%;">
                    <img src="https://images.unsplash.com/photo-1596462502278-27bfdc403348?q=80&w=1000&auto=format&fit=crop" alt="Premium lab ingredients" style="height: 450px;">
                </div>
                <div class="reveal-on-scroll">
                    <h2 style="font-family: var(--font-serif); font-size: 28px; margin-bottom: var(--space-md);">Our Formulation Philosophy</h2>
                    <p class="footer-brand-tag" style="line-height: 1.8; margin-bottom: 16px;">At AURA, we believe makeup should be an extension of premium skincare. We combine highly active botanical extracts, hydrating peptides, and micro-refined mineral pigments to craft formulas that enhance skin vitality.</p>
                    <p class="footer-brand-tag" style="line-height: 1.8;">Our signature ingredient, Cold-Pressed White Rose Oil, is responsibly harvested at golden hour to preserve its exquisite skin-soothing properties.</p>
                </div>
            </div>

            <div id="ethical" class="checkout-grid" style="align-items: center; direction: rtl;">
                <div class="hero-main-img-wrapper" style="width: 100%;">
                    <img src="https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?q=80&w=1000&auto=format&fit=crop" alt="Clean beauty" style="height: 450px;">
                </div>
                <div style="direction: ltr;" class="reveal-on-scroll">
                    <h2 style="font-family: var(--font-serif); font-size: 28px; margin-bottom: var(--space-md);">100% Cruelty-Free & Ethical</h2>
                    <p class="footer-brand-tag" style="line-height: 1.8; margin-bottom: 16px;">Sustainability is woven into everything we do. Our packaging is made from PCR recycled materials, and our glass bottles are infinitely recyclable.</p>
                    <p class="footer-brand-tag" style="line-height: 1.8;">We proudly partner with ethical mica mines, ensuring safe labor conditions and fair wages for all communities involved in our supply chain.</p>
                </div>
            </div>
        </section>
    `;
}

// J. BRANDS SHOWCASE VIEW
function renderBrands(container) {
    container.innerHTML = `
        <section class="section-wrapper" style="padding-top: calc(var(--header-height) + 20px);">
            <div class="section-title-wrapper">
                <p class="section-subtitle">House Collaborators</p>
                <h1 class="section-title">Featured Brands</h1>
            </div>

            <div class="brands-grid">
                ${BRANDS.map(brand => `
                    <div class="brand-card">
                        <h2 class="brand-card-logo">${brand.name}</h2>
                        <p class="footer-brand-tag" style="margin-bottom: 16px;">${brand.desc}</p>
                        <span style="font-size: 11px; letter-spacing: 0.1em; text-transform: uppercase; color: var(--color-accent-rose);">${brand.count} Exquisite Products</span>
                        <a href="#/shop?brand=${brand.name}" class="btn btn-secondary btn-block" style="margin-top: var(--space-md);">View Collection</a>
                    </div>
                `).join('')}
            </div>
        </section>
    `;
}

// K. OFFERS & FLASH SALE VIEW
function renderOffers(container) {
    container.innerHTML = `
        <section class="section-wrapper" style="padding-top: calc(var(--header-height) + 20px);">
            <div class="section-title-wrapper">
                <p class="section-subtitle">Exclusive Privileges</p>
                <h1 class="section-title">House Offers</h1>
            </div>

            <div class="checkout-grid">
                ${OFFERS.map(offer => `
                    <div class="brand-card" style="text-align: left; display: grid; grid-template-columns: 150px 1fr; gap: var(--space-md); align-items: center;">
                        <img src="${offer.image}" alt="${offer.title}" style="width: 100%; border-radius: var(--radius-sm);">
                        <div>
                            <span style="font-size: 10px; color: var(--color-accent-rose); font-weight: 600; letter-spacing: 0.1em; text-transform: uppercase;">Limited Offer</span>
                            <h3 style="font-family: var(--font-serif); font-size: 20px; margin: 4px 0;">${offer.title}</h3>
                            <p class="footer-brand-tag" style="margin-bottom: var(--space-sm);">${offer.desc}</p>
                            <div style="font-size: 14px; font-weight: 600; margin-bottom: var(--space-md);">
                                Price: ${offer.price} <span style="font-size: 12px; color: var(--color-accent); font-weight: 400; margin-left: 8px;">(${offer.val})</span>
                            </div>
                            <span style="border: 1px dashed var(--color-text); padding: 4px 8px; font-size: 11px; font-weight: 600;">Code: ${offer.code}</span>
                        </div>
                    </div>
                `).join('')}
            </div>
        </section>
    `;
}

// L. FAQ VIEW
function renderFAQ(viewport) {
    viewport.innerHTML = `
        <section class="section-wrapper" style="padding-top: calc(var(--header-height) + 20px);">
            <div class="section-title-wrapper">
                <p class="section-subtitle">Concierge Help</p>
                <h1 class="section-title">Frequently Asked Questions</h1>
            </div>

            <div class="accordion-container" style="max-width: 800px; margin: 0 auto;">
                ${FAQS.map(faq => `
                    <div class="accordion-item">
                        <button class="accordion-header">${faq.q} <i class="fa-solid fa-chevron-down"></i></button>
                        <div class="accordion-content">
                            <p>${faq.a}</p>
                        </div>
                    </div>
                `).join('')}
            </div>
        </section>
    `;

    // Hook up FAQ Accordions
    viewport.querySelectorAll(".accordion-header").forEach(header => {
        header.addEventListener("click", () => {
            const item = header.parentElement;
            item.classList.toggle("active");
        });
    });
}

// M. CONTACT VIEW
function renderContact(container) {
    container.innerHTML = `
        <section class="section-wrapper" style="padding-top: calc(var(--header-height) + 20px);">
            <div class="section-title-wrapper">
                <p class="section-subtitle">Concierge Desk</p>
                <h1 class="section-title">Contact AURA</h1>
            </div>

            <div class="checkout-grid">
                <!-- Form -->
                <form id="contact-form" style="background-color: var(--color-secondary); padding: var(--space-xl); border: 1px solid var(--color-border);">
                    <h3 style="font-family: var(--font-serif); font-size: 20px; margin-bottom: var(--space-lg);">Send us a Message</h3>
                    <div class="form-group">
                        <label>Your Name</label>
                        <input type="text" class="form-control" required>
                    </div>
                    <div class="form-group">
                        <label>Email Address</label>
                        <input type="email" class="form-control" required>
                    </div>
                    <div class="form-group">
                        <label>Message Detail</label>
                        <textarea class="form-control" rows="5" required style="resize: none;"></textarea>
                    </div>
                    <button type="submit" class="btn btn-primary btn-block" style="margin-top: 16px;">Send Message</button>
                </form>

                <!-- Details & Map -->
                <div>
                    <h3 style="font-family: var(--font-serif); font-size: 20px; margin-bottom: var(--space-lg);">The AURA House Boutique</h3>
                    <p class="footer-brand-tag" style="line-height: 1.8; margin-bottom: 8px;"><strong>Address:</strong> 720 Fifth Avenue, New York, NY 10019</p>
                    <p class="footer-brand-tag" style="line-height: 1.8; margin-bottom: 8px;"><strong>Concierge Hotline:</strong> +1 (800) 555-AURA</p>
                    <p class="footer-brand-tag" style="line-height: 1.8; margin-bottom: var(--space-xl);"><strong>Hours:</strong> Mon - Sat: 10AM - 8PM, Sun: 11AM - 6PM</p>

                    <!-- Interactive Map Mock -->
                    <div style="background-color: var(--color-beige); border-radius: var(--radius-sm); height: 280px; display: flex; flex-direction: column; align-items: center; justify-content: center; color: var(--color-text-muted); border: 1px solid var(--color-border);">
                        <i class="fa-solid fa-map-location-dot" style="font-size: 40px; margin-bottom: 12px;"></i>
                        <p style="font-size: 13px; font-weight: 500;">Virtual Map View Enabled</p>
                    </div>
                </div>
            </div>
        </section>
    `;

    // Handle contact form mock submission
    document.getElementById("contact-form").addEventListener("submit", (e) => {
        e.preventDefault();
        alert("Thank you. Your concierge query has been successfully received. We will contact you within 24 hours.");
        e.target.reset();
    });
}

// N. PRIVACY & TERMS
function renderPrivacy(container, title) {
    container.innerHTML = `
        <section class="section-wrapper" style="padding-top: calc(var(--header-height) + 20px); max-width: 800px;">
            <div class="section-title-wrapper" style="text-align: left;">
                <h1 class="section-title">${title}</h1>
            </div>
            <div style="line-height: 1.8; color: var(--color-text-muted); font-size: 14px;">
                <p style="margin-bottom: 16px;">Welcome to the House of AURA. We hold the trust of our clients as our absolute priority. This document outlines details regarding our operations, terms, data security policies, and product guidelines.</p>
                <h3 style="color: var(--color-text); margin: 24px 0 12px; font-family: var(--font-serif); font-size: 18px;">1. Client Information Usage</h3>
                <p style="margin-bottom: 16px;">We utilize encrypted SSL technology to secure all credit card transactions, address details, and personal correspondence. We never share client metrics with third-party tracking portals.</p>
                <h3 style="color: var(--color-text); margin: 24px 0 12px; font-family: var(--font-serif); font-size: 18px;">2. Return Guidelines</h3>
                <p>Returns can be requested via the account panel within 30 days of purchase for a complete refund.</p>
            </div>
        </section>
    `;
}

// O. 404 VIEW
function render404(container) {
    container.innerHTML = `
        <section class="section-wrapper" style="padding-top: calc(var(--header-height) + 40px); text-align: center;">
            <h1 class="hero-title" style="font-size: 80px; color: var(--color-accent-rose);">404</h1>
            <h2 class="product-title-luxury">Page Not Found</h2>
            <p class="footer-brand-tag" style="margin-top: 16px;">The requested luxury view does not exist in our catalog.</p>
            <a href="#/" class="btn btn-primary" style="margin-top: 24px;">Return to Main Salon</a>
        </section>
    `;
}

// 6. UTILITY MARKUP & INTERACTIVE IMPLEMENTATION HELPERS

// Renders reusable product cards
function renderProductListMarkup(list) {
    if (list.length === 0) {
        return `<p style="grid-column: span 4; text-align: center; color: var(--color-text-muted);">No luxury cosmetics found in this collection.</p>`;
    }
    return list.map(product => {
        const selectedShadeIdx = state.activeShades[product.id] || 0;
        return `
            <div class="product-card">
                <div class="product-image-container">
                    ${product.badge ? `<span class="product-badge ${product.badgeType}-badge">${product.badge}</span>` : ''}
                    <a href="#/product/${product.id}">
                        <img src="${product.images[0]}" alt="${product.name}" class="product-img">
                        <img src="${product.images[1] || product.images[0]}" alt="${product.name} Hover" class="product-img-hover">
                    </a>
                    <div class="product-card-actions">
                        <button class="card-action-btn" onclick="addToWishlist(${product.id})" aria-label="Add to Wishlist"><i class="fa-regular fa-heart"></i></button>
                        <button class="card-action-btn" onclick="quickViewProduct(${product.id})" aria-label="Quick View"><i class="fa-solid fa-eye"></i></button>
                        <button class="card-action-btn" onclick="addDirectToCart(${product.id}, ${selectedShadeIdx})" aria-label="Add to Cart"><i class="fa-solid fa-bag-shopping"></i></button>
                    </div>
                </div>
                <div class="product-details">
                    <p class="product-brand">${product.brand}</p>
                    <h3 class="product-card-title"><a href="#/product/${product.id}">${product.name}</a></h3>
                    <div class="product-rating">
                        <i class="fa-solid fa-star"></i><i class="fa-solid fa-star"></i><i class="fa-solid fa-star"></i><i class="fa-solid fa-star"></i><i class="fa-solid fa-star"></i>
                        <span>(${product.rating})</span>
                    </div>
                    <div class="product-prices">
                        <span>$${product.price.toFixed(2)}</span>
                        ${product.oldPrice ? `<span class="price-old">$${product.oldPrice.toFixed(2)}</span>` : ''}
                    </div>

                    <!-- Shade Swatches -->
                    <div class="swatch-container">
                        ${product.shades.map((s, index) => `
                            <div class="swatch-dot ${index === selectedShadeIdx ? 'active' : ''}" style="background-color: ${s.color};" onclick="setProductShade(${product.id}, ${index}, event)" title="${s.name}"></div>
                        `).join('')}
                    </div>
                </div>
            </div>
        `;
    }).join('');
}

// Interactive Shade selection on card
window.setProductShade = function(productId, index, event) {
    event.stopPropagation();
    state.activeShades[productId] = index;
    // Rerender the active products page grid or element if active in DOM
    const shopGrid = document.getElementById("shop-products-grid");
    if (shopGrid) {
        // Find product card and update active class
        const card = event.target.closest(".product-card");
        if (card) {
            const dots = card.querySelectorAll(".swatch-dot");
            dots.forEach(d => d.classList.remove("active"));
            event.target.classList.add("active");
        }
    } else {
        router();
    }
};

// Add product directly to cart from card list
window.addDirectToCart = function(productId, shadeIdx) {
    const product = PRODUCTS.find(p => p.id === productId);
    if (!product) return;
    const selectedShade = product.shades[shadeIdx] || product.shades[0];
    
    // Check if item shade exists in cart
    const existing = state.cart.find(c => c.id === productId && c.shade === selectedShade.name);
    if (existing) {
        existing.qty++;
    } else {
        state.cart.push({
            id: productId,
            shade: selectedShade.name,
            qty: 1
        });
    }

    localStorage.setItem("aura_cart", JSON.stringify(state.cart));
    updateHeaderCounters();
    
    // Open Cart Drawer
    document.getElementById("cart-drawer").classList.add("open");
    renderCartDrawerItems();
};

// Add product to Wishlist
window.addToWishlist = function(productId) {
    if (!state.wishlist.includes(productId)) {
        state.wishlist.push(productId);
        localStorage.setItem("aura_wishlist", JSON.stringify(state.wishlist));
        updateHeaderCounters();
        alert("Product added to your wishlist!");
    } else {
        alert("Product is already in your wishlist.");
    }
};

window.removeFromWishlist = function(productId) {
    state.wishlist = state.wishlist.filter(id => id !== productId);
    localStorage.setItem("aura_wishlist", JSON.stringify(state.wishlist));
    updateHeaderCounters();
    renderWishlistDrawerItems();
};

window.moveWishlistToCart = function(productId) {
    window.addDirectToCart(productId, 0);
    window.removeFromWishlist(productId);
};

// Update header bag & wishlist bubble counts
function updateHeaderCounters() {
    let cartTotalQty = 0;
    state.cart.forEach(item => cartTotalQty += item.qty);
    document.getElementById("cart-count").innerText = cartTotalQty;
    document.getElementById("wishlist-count").innerText = state.wishlist.length;
}

// Quick View Simulator Modal
window.quickViewProduct = function(productId) {
    const product = PRODUCTS.find(p => p.id === productId);
    if (!product) return;
    
    // Create quick view overlay modal dynamically
    const overlay = document.createElement("div");
    overlay.className = "overlay-container open";
    overlay.id = "quick-view-overlay";
    overlay.innerHTML = `
        <div class="search-overlay-box" style="margin: 40px auto; max-width: 800px; display: grid; grid-template-columns: 1fr 1fr; gap: var(--space-xl); position: relative;">
            <button class="close-btn" onclick="document.getElementById('quick-view-overlay').remove()" style="position: absolute; top: var(--space-md); right: var(--space-md);"><i class="fa-solid fa-xmark"></i></button>
            <div>
                <img src="${product.images[0]}" alt="${product.name}" style="width: 100%; height: 350px; object-fit: cover;">
            </div>
            <div>
                <span class="product-brand">${product.brand}</span>
                <h2 style="font-family: var(--font-serif); font-size: 22px; margin: 8px 0;">${product.name}</h2>
                <div class="product-prices" style="justify-content: flex-start; margin-bottom: var(--space-md);">
                    <span>$${product.price.toFixed(2)}</span>
                </div>
                <p class="footer-brand-tag" style="margin-bottom: var(--space-md);">${product.description}</p>
                <button class="btn btn-primary btn-block" onclick="window.addDirectToCart(${product.id}, 0); document.getElementById('quick-view-overlay').remove()">Add to bag</button>
            </div>
        </div>
    `;
    document.body.appendChild(overlay);
};

// Update Cart Quantity
window.updateQty = function(idx, change) {
    if (state.cart[idx]) {
        state.cart[idx].qty += change;
        if (state.cart[idx].qty <= 0) {
            state.cart.splice(idx, 1);
        }
        localStorage.setItem("aura_cart", JSON.stringify(state.cart));
        updateHeaderCounters();
        renderCartDrawerItems();
    }
};

// Checkout routing controls
window.changeCheckoutStep = function(step) {
    state.checkoutStep = step;
    const container = document.getElementById("checkout-step-content");
    if (container) {
        // Highlight correct step header in layout
        const steps = document.querySelectorAll(".checkout-step");
        steps.forEach((el, idx) => {
            if (idx + 1 === step) {
                el.classList.add("active");
            } else {
                el.classList.remove("active");
            }
        });
        container.innerHTML = renderCheckoutStepForm();
        setupCheckoutFormSubmitListeners();
    }
};

function setupCheckoutFormSubmitListeners() {
    const f1 = document.getElementById("checkout-form-step1");
    if (f1) {
        f1.addEventListener("submit", (e) => {
            e.preventDefault();
            state.checkoutData.email = document.getElementById("checkout-email").value;
            state.checkoutData.firstName = document.getElementById("checkout-fname").value;
            state.checkoutData.lastName = document.getElementById("checkout-lname").value;
            state.checkoutData.address = document.getElementById("checkout-address").value;
            state.checkoutData.city = document.getElementById("checkout-city").value;
            state.checkoutData.zip = document.getElementById("checkout-zip").value;
            window.changeCheckoutStep(2);
        });
    }

    const f2 = document.getElementById("checkout-form-step2");
    if (f2) {
        f2.addEventListener("submit", (e) => {
            e.preventDefault();
            state.checkoutData.cardNumber = document.getElementById("checkout-card").value;
            state.checkoutData.cardExpiry = document.getElementById("checkout-expiry").value;
            state.checkoutData.cardCvv = document.getElementById("checkout-cvv").value;
            window.changeCheckoutStep(3);
        });
    }
}

function setupCheckoutStepHandlers(container) {
    setupCheckoutFormSubmitListeners();
}

window.completeCheckoutOrder = function() {
    // Generate order entry
    const newOrderId = `AURA-${Math.floor(1000 + Math.random() * 9000)}`;
    const date = new Date().toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" });
    
    // Calc total
    let total = 0;
    state.cart.forEach(item => {
        const p = PRODUCTS.find(pr => pr.id === item.id);
        total += p.price * item.qty;
    });
    if (state.giftWrap) total += 5.00;

    state.orders.unshift({
        id: newOrderId,
        date: date,
        status: "Processing",
        total: `$${total.toFixed(2)}`
    });

    // Clear cart
    state.cart = [];
    state.checkoutStep = 1;
    localStorage.removeItem("aura_cart");
    updateHeaderCounters();

    // Render Order Confirmation success screen
    const viewport = document.getElementById("app-viewport");
    viewport.innerHTML = `
        <section class="section-wrapper" style="padding-top: calc(var(--header-height) + 40px); text-align: center;">
            <i class="fa-regular fa-circle-check" style="font-size: 60px; color: var(--color-success); margin-bottom: 24px;"></i>
            <h1 class="product-title-luxury">Order Confirmed</h1>
            <p class="footer-brand-tag" style="margin-top: 16px;">Thank you for your order. Your order ID is <strong>${newOrderId}</strong>.</p>
            <p class="footer-brand-tag">A confirmation email has been dispatched to ${state.checkoutData.email}.</p>
            <div style="margin-top: 32px; display: flex; gap: var(--space-md); justify-content: center;">
                <a href="#/account" class="btn btn-primary">Track Order</a>
                <a href="#/shop" class="btn btn-secondary">Continue Shopping</a>
            </div>
        </section>
    `;
};

window.logoutUser = function() {
    alert("You have successfully signed out of House of AURA.");
    window.location.hash = "#/";
};

// 7. COMPONENT HANDLERS (HERO PARALLAX, BEFORE/AFTER DRAG, 360 PREVIEW, ACCORDIONS)

// Mouse-movement Parallax effect on hero image
function setupHeroParallax() {
    const heroImageArea = document.getElementById("hero-interactive-image");
    if (!heroImageArea) return;
    
    heroImageArea.addEventListener("mousemove", (e) => {
        const rect = heroImageArea.getBoundingClientRect();
        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top - rect.height / 2;

        const floats = heroImageArea.querySelectorAll(".floating-elem");
        floats.forEach(el => {
            const speed = parseFloat(el.getAttribute("data-speed"));
            const moveX = (x * speed) / 60;
            const moveY = (y * speed) / 60;
            el.style.transform = `translate(${moveX}px, ${moveY}px)`;
        });
    });
}

// Before & After Interactive Drag Slider
function setupBeforeAfterSlider() {
    const container = document.getElementById("before-after-slider");
    if (!container) return;

    const bar = document.getElementById("slider-bar");
    const mask = document.getElementById("after-img-mask");
    let active = false;

    const slide = (x) => {
        const rect = container.getBoundingClientRect();
        let posX = x - rect.left;
        if (posX < 0) posX = 0;
        if (posX > rect.width) posX = rect.width;
        
        const percentage = (posX / rect.width) * 100;
        bar.style.left = `${percentage}%`;
        mask.style.width = `${percentage}%`;
    };

    const startDrag = () => { active = true; };
    const stopDrag = () => { active = false; };
    const dragging = (e) => {
        if (!active) return;
        const x = e.pageX || e.touches[0].pageX;
        slide(x);
    };

    bar.addEventListener("mousedown", startDrag);
    window.addEventListener("mouseup", stopDrag);
    window.addEventListener("mousemove", dragging);

    bar.addEventListener("touchstart", startDrag);
    window.addEventListener("touchend", stopDrag);
    window.addEventListener("touchmove", dragging);
}

// Product Details shading, accordions, gallery thumbnails, and 360 preview
function setupProductDetailInteractions(product) {
    // 1. Gallery switching
    const thumbnails = document.querySelectorAll(".thumbnail-btn");
    const mainImg = document.getElementById("product-main-view-image");

    thumbnails.forEach(btn => {
        btn.addEventListener("click", () => {
            thumbnails.forEach(t => t.classList.remove("active"));
            btn.classList.add("active");
            mainImg.src = btn.getAttribute("data-img");
        });
    });

    // 2. Shade select state update
    const dots = document.querySelectorAll(".shade-selector-swatches .swatch-dot");
    const shadeNameLabel = document.getElementById("selected-shade-name");

    dots.forEach(dot => {
        dot.addEventListener("click", () => {
            dots.forEach(d => d.classList.remove("active"));
            dot.classList.add("active");
            const idx = parseInt(dot.getAttribute("data-shade-idx"));
            const name = dot.getAttribute("data-shade-name");
            shadeNameLabel.innerText = name;
            state.activeShades[product.id] = idx;
        });
    });

    // 3. Add to Bag handlers
    const addBtn = document.getElementById("add-to-cart-detail-btn");
    const stickyAddBtn = document.getElementById("sticky-add-btn");
    
    const handleAdd = () => {
        const currentShadeIdx = state.activeShades[product.id] || 0;
        window.addDirectToCart(product.id, currentShadeIdx);
    };

    addBtn.addEventListener("click", handleAdd);
    if (stickyAddBtn) stickyAddBtn.addEventListener("click", handleAdd);

    // Add to Wishlist handler
    const wishBtn = document.getElementById("add-to-wishlist-detail-btn");
    wishBtn.addEventListener("click", () => {
        window.addToWishlist(product.id);
    });

    // 4. Accordion Toggle
    const accHeaders = document.querySelectorAll(".accordion-header");
    accHeaders.forEach(header => {
        header.addEventListener("click", () => {
            const item = header.parentElement;
            item.classList.toggle("active");
        });
    });

    // 5. Sticky Buy Box scroll listener
    const stickyBox = document.getElementById("product-detail-sticky-box");
    window.addEventListener("scroll", () => {
        if (!stickyBox) return;
        if (window.scrollY > 400) {
            stickyBox.classList.add("active");
        } else {
            stickyBox.classList.remove("active");
        }
    });

    // 6. 360 Spin View Simulator Drag Logic
    const spinContainer = document.getElementById("product-360-container");
    const frameImg = document.getElementById("frame-360-element");
    if (spinContainer && frameImg) {
        let isSpinning = false;
        let startX = 0;
        let currentFrameIndex = 0;
        const totalFrames = MOCK_360_IMAGES.length;

        spinContainer.addEventListener("mousedown", (e) => {
            isSpinning = true;
            startX = e.clientX;
        });

        window.addEventListener("mouseup", () => {
            isSpinning = false;
        });

        window.addEventListener("mousemove", (e) => {
            if (!isSpinning) return;
            const diffX = e.clientX - startX;
            // Every 15px change frames
            if (Math.abs(diffX) > 15) {
                if (diffX > 0) {
                    currentFrameIndex = (currentFrameIndex + 1) % totalFrames;
                } else {
                    currentFrameIndex = (currentFrameIndex - 1 + totalFrames) % totalFrames;
                }
                frameImg.src = MOCK_360_IMAGES[currentFrameIndex];
                startX = e.clientX;
            }
        });
    }
}

// 8. SCROLL FADE UP REVEALS
function setupScrollReveal() {
    const elements = document.querySelectorAll(".reveal-on-scroll");
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("revealed");
            }
        });
    }, { threshold: 0.1 });

    elements.forEach(el => observer.observe(el));
}

// 9. APP INITIALIZATION ENTRY POINT
document.addEventListener("DOMContentLoaded", initUIListeners);
