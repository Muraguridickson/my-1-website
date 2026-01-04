document.addEventListener('DOMContentLoaded', () => {

    // --- Data: Services ---
    const services = [
        {
            category: 'Chairs',
            icon: 'fa-chair',
            title: 'Office Chair Repair',
            desc: 'Hydraulic replacement, wheel fix, and fabric restoration for ergonomic comfort.',
            color: 'var(--primary)'
        },
        {
            category: 'Gaming',
            icon: 'fa-gamepad',
            title: 'Gaming Chair Fix',
            desc: 'Complete restoration for racing-style chairs. Tilt mechanism, armrests, and leather fixes.',
            color: 'var(--secondary)'
        },
        {
            category: 'Furniture',
            icon: 'fa-couch',
            title: 'Sofa Repair',
            desc: 'Spring replacement, cushion refilling, and upholstery services for your living room.',
            color: 'var(--accent)'
        },
        {
            category: 'Furniture',
            icon: 'fa-wheelchair', // Closest generic
            title: 'Recliner Services',
            desc: 'Motor, remote, and mechanism repair for automated and manual recliners.',
            color: 'var(--accent)'
        },
        {
            category: 'Home',
            icon: 'fa-wind', // Chimney/Air
            title: 'Chimney Cleaning',
            desc: 'Deep cleaning and maintenance for kitchen chimneys to ensure safety and hygiene.',
            color: '#10b981' // Emerald
        },
        {
            category: 'Home',
            icon: 'fa-tv',
            title: 'Appliance Repair',
            desc: 'Expert repair services for TVs, washing machines, and other home electronics.',
            color: '#ef4444' // Red
        },
        {
            category: 'Decor',
            icon: 'fa-scroll', // Curtains
            title: 'Curtain Installation',
            desc: 'Professional installation of rods, tracks, and blinds with premium accessories.',
            color: '#f472b6' // Pink
        }
    ];

    // --- Render Services ---
    const serviceGrid = document.getElementById('services-grid');

    if (serviceGrid) {
        services.forEach((service, index) => {
            const card = document.createElement('div');
            card.className = 'service-card fade-in-up';
            card.style.animationDelay = `${index * 0.1}s`;

            card.innerHTML = `
                <div class="icon-box" style="color: ${service.color}; box-shadow: 0 0 15px ${service.color}40;">
                    <i class="fa-solid ${service.icon}"></i>
                </div>
                <h3>${service.title}</h3>
                <p>${service.desc}</p>
                <a href="#contact" class="card-link">Book Service <i class="fa-solid fa-arrow-right"></i></a>
            `;

            serviceGrid.appendChild(card);
        });
    }

    // --- Interaction: Scroll Observer for Animation ---
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, { threshold: 0.1 });

    document.querySelectorAll('.fade-in-up').forEach(el => observer.observe(el));

    // --- Store Content Data ---
    // --- Store Content Data (KES) ---
    const storeData = {
        'chair-parts': [
            // Whole Chairs & Mechanisms
            { name: "Ergonomic Office Chair t30", price: "Ksh 28,000", image: "images/Ergonomic Office Chair t30 image.png" },
            { name: "Ergonomic Flexon Mesh Office Chair", price: "Ksh 32,000", image: "images/flexon-chair.jpg" },
            { name: "Pneumatic Storage Bed Lift Mechanism", price: "Ksh 9,000", image: "images/bed-lift-mechanism.jpg" },

            // Chair Parts
            { name: "Office Chair Armrest", price: "Ksh 3,000", image: "images/office-chair-armrest.jpg" },
            { name: "Office Chair Backrest", price: "From Ksh 3,000", image: "images/office-chair-backrest.jpg" },
            { name: "Castor Wheels", price: "Ksh 1,500", image: "images/castor-wheels.jpg" },
            { name: "Hydraulic Gas Lift", price: "Ksh 2,000", image: "images/hydraulic-gas-lift.jpg" },
            { name: "Plastic Star Base", price: "Ksh 3,000", image: "images/plastic-star-base.jpg" },
            { name: "Chrome Star Base", price: "Ksh 3,500", image: "images/chrome-star-base.jpg" },
            { name: "Metallic Star Base", price: "Ksh 4,000", image: "images/metallic-star-base.jpg" },
            { name: "Office Chair Mechanism", price: "From Ksh 3,000", image: "images/office-chair-mechanism.jpg" },

            { name: "Adjustable Armrests (Pair)", price: "Ksh 4,500", image: "images/adjustable-armrests.jpg" }
        ],
        'fabrics': [
            { name: "Premium Leather (Black)", price: "Ksh 6,500 / yard", image: "images/premium-leather-black.jpg" },
            { name: "Velvet Upholstery (Blue)", price: "Ksh 5,200 / yard", image: "images/velvet-upholstery-blue.jpg" },
            { name: "Mesh Fabric Replacement", price: "Ksh 2,600 / sheet", image: "images/mesh-fabric-replacement.jpg" },
            { name: "High Density Foam Block", price: "Ksh 4,500", image: "images/high-density-foam-block.jpg" }
        ],
        'curtains': [

            { name: "Double Curtain Rails (1800)", price: "Ksh 1,800", image: "images/double-curtain-rails.jpg" },
            { name: "Curtain Tracks", price: "Ksh 1,500", image: "images/curtain-tracks.png" },
            { name: "Automatic Curtain Rails", price: "Ksh 15,000", image: "images/automatic-curtain-rails.jpg" },
            { name: "Curtain Rod Finials (Elegant)", price: "Ksh 600", image: "images/curtain-rod-finials-elegant.jpg" },
            { name: "Curtain Rod Corner Joints", price: "Ksh 800", image: "images/curtain-rod-corner-joints.jpg" },
            { name: "Powder-Coated Curtain Rods", price: "Ksh 1,800", image: "images/powder-coated-curtain-rods.jpg" },
            { name: "Jua Kali Curtain Rods", price: "Ksh 3,500", image: "images/jua-kali-curtain-rods.jpg" },

            { name: "Brass Curtain Rod", price: "Ksh 7,800", image: "images/brass-curtain-rod.jpg" },
            { name: "Wall Brackets (Set)", price: "Ksh 1,900", image: "images/wall-brackets-set.jpg" }
        ]
    };

    // --- Cart State ---
    let cartCount = 0;
    let cartTotal = 0;
    let cartItems = [];

    // --- Tab Switching Logic ---
    window.switchTab = (category) => {
        const grid = document.getElementById('store-grid');
        const buttons = document.querySelectorAll('.tab-btn');

        buttons.forEach(btn => {
            btn.classList.remove('active');
            if (btn.onclick.toString().includes(category)) btn.classList.add('active');
        });

        grid.innerHTML = '';
        storeData[category].forEach(item => {
            const card = document.createElement('div');
            card.className = 'product-card';

            // Image vs Icon Logic
            let visualContent = '';
            if (item.image) {
                visualContent = `<img src="${item.image}" alt="${item.name}">`;
            } else {
                visualContent = `<i class="fa-solid ${item.icon || 'fa-box'}"></i>`;
            }

            card.innerHTML = `
                <div class="product-img">
                    ${visualContent}
                </div>
                <div class="product-info">
                    <h4>${item.name}</h4>
                    <span class="price">${item.price}</span>
                    <button class="btn-cart" onclick="addToCart('${item.name}', '${item.price}')"><i class="fa-solid fa-cart-plus"></i> Add to Cart</button>
                </div>
            `;
            grid.appendChild(card);
        });
    };

    // --- Cart Functions ---
    window.addToCart = (name, priceStr) => {
        // Parse Price (Remove 'Ksh ' and commas)
        const price = parseFloat(priceStr.replace(/[^0-9.]/g, ''));

        // Add to State
        cartItems.push({ name, price });
        cartCount++;
        cartTotal += price;

        // Update UI
        updateCartUI();

        // Visual Feedback
        const badge = document.getElementById('cart-count');
        badge.style.transform = 'scale(1.5)';
        setTimeout(() => badge.style.transform = 'scale(1)', 200);
    };

    window.toggleCart = () => {
        const sidebar = document.getElementById('cart-sidebar');
        const overlay = document.getElementById('cart-overlay');
        sidebar.classList.toggle('open');
        overlay.classList.toggle('open');
    };

    function updateCartUI() {
        // Update Badge
        document.getElementById('cart-count').innerText = cartCount;

        // Update Total
        const totalElem = document.getElementById('cart-total');
        if (totalElem) totalElem.innerText = 'Ksh ' + cartTotal.toLocaleString();

        // Update List
        const list = document.getElementById('cart-items');
        if (!list) return;

        if (cartCount === 0) {
            list.innerHTML = '<p class="empty-msg">Your cart is empty.</p>';
        } else {
            list.innerHTML = cartItems.map((item, index) => `
                <div class="cart-item">
                    <div class="cart-item-info">
                        <h5>${item.name}</h5>
                        <span>Ksh ${item.price.toLocaleString()}</span>
                    </div>
                    <i class="fa-solid fa-trash" style="color: #ef4444; cursor: pointer;" onclick="removeFromCart(${index})"></i>
                </div>
            `).join('');
        }
    }

    // Optional: Remove item logic
    window.removeFromCart = (index) => {
        const removedItem = cartItems.splice(index, 1)[0];
        cartCount--;
        cartTotal -= removedItem.price;
        updateCartUI();
    };

    // Initialize Store
    if (document.getElementById('store-grid')) {
        switchTab('chair-parts');
    }

    // --- Navbar Scroll Effect ---
    window.addEventListener('scroll', () => {
        const header = document.querySelector('.glass-header');
        if (window.scrollY > 50) {
            header.style.background = 'rgba(255, 255, 255, 0.98)';
            header.style.boxShadow = '0 4px 20px rgba(0,0,0,0.05)';
        } else {
            header.style.background = 'rgba(255, 255, 255, 0.8)';
            header.style.boxShadow = 'none';
        }
    });

    // --- Parallax Effect ---
    const heroBg = document.getElementById('hero-bg');
    if (heroBg) {
        window.addEventListener('scroll', () => {
            const scrollValues = window.scrollY;
            heroBg.style.transform = `translateY(${scrollValues * 0.5}px)`;
        });
    }

});
