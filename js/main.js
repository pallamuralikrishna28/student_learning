// ----------------------------------------------------
// E-Farming Hub - Master Controller (js/main.js)
// ----------------------------------------------------

document.addEventListener("DOMContentLoaded", () => {
    initTheme();
    initDatabase();
    
    // Page-specific routing logic
    const currentPath = window.location.pathname;
    const pageName = currentPath.substring(currentPath.lastIndexOf("/") + 1);

    if (pageName === "" || pageName === "index.html") {
        initLandingPage();
    } else if (pageName === "marketplace.html") {
        initMarketplacePage();
    } else if (pageName === "seller.html") {
        initSellerPage();
    } else if (pageName === "buyers.html") {
        initBuyersPage();
    } else if (pageName === "admin.html") {
        initAdminLoginPage();
    } else if (pageName === "admin-dashboard.html") {
        initAdminDashboardPage();
    } else if (pageName === "contact.html") {
        initContactPage();
    }
});

// ----------------------------------------------------
// 1. Theme Management (Dark / Light Theme Toggle)
// ----------------------------------------------------
function initTheme() {
    const themeBtn = document.getElementById("theme-toggle");
    if (!themeBtn) return;

    // Check saved theme or default to light
    const savedTheme = localStorage.getItem("theme");
    if (savedTheme === "dark") {
        document.body.classList.add("dark-theme");
        themeBtn.innerHTML = "<i class='bx bx-sun'></i>";
    } else {
        document.body.classList.remove("dark-theme");
        themeBtn.innerHTML = "<i class='bx bx-moon'></i>";
    }

    themeBtn.addEventListener("click", () => {
        const isDark = document.body.classList.toggle("dark-theme");
        localStorage.setItem("theme", isDark ? "dark" : "light");
        themeBtn.innerHTML = isDark ? "<i class='bx bx-sun'></i>" : "<i class='bx bx-moon'></i>";
        
        // Custom animation pop
        themeBtn.style.transform = "scale(0.85)";
        setTimeout(() => themeBtn.style.transform = "scale(1)", 150);
    });
}

// ----------------------------------------------------
// 2. Local Storage Mock Database Initialization
// ----------------------------------------------------
function initDatabase() {
    // Default product listings
    if (!localStorage.getItem("ef_products")) {
        const defaultProducts = [
            {
                id: 1,
                name: "Premium Hybrid Tomato Seeds",
                category: "seeds",
                price: 15.00,
                unit: "packet",
                quantity: "150 Left",
                seller: "GreenGrow Labs",
                image: "https://images.unsplash.com/photo-1592841200221-a6898f307baa?auto=format&fit=crop&q=80&w=400"
            },
            {
                id: 2,
                name: "Organic Basmati Paddy Seeds",
                category: "seeds",
                price: 45.50,
                unit: "kg",
                quantity: "500 Left",
                seller: "Vedic Farms",
                image: "https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&q=80&w=400"
            },
            {
                id: 3,
                name: "Fresh Red Onions",
                category: "vegetables",
                price: 2.20,
                unit: "kg",
                quantity: "2500 Left",
                seller: "Anakapalli Rythu",
                image: "https://images.unsplash.com/photo-1618519764620-7403abdbfee9?auto=format&fit=crop&q=80&w=400"
            },
            {
                id: 4,
                name: "Natural Cold-Pressed Neem Oil",
                category: "home-needs",
                price: 12.99,
                unit: "bottle",
                quantity: "75 Left",
                seller: "NeemShield Organics",
                image: "https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?auto=format&fit=crop&q=80&w=400"
            },
            {
                id: 5,
                name: "Dynamic Organic Potato Tubers",
                category: "vegetables",
                price: 1.80,
                unit: "kg",
                quantity: "1800 Left",
                seller: "Sabbavaram Harvest",
                image: "https://images.unsplash.com/photo-1518977676601-b53f82aba655?auto=format&fit=crop&q=80&w=400"
            },
            {
                id: 6,
                name: "Biological Bio-Fertilizer (Nitrogen Rich)",
                category: "home-needs",
                price: 28.00,
                unit: "bag",
                quantity: "90 Left",
                seller: "BioRoot Solutions",
                image: "https://images.unsplash.com/photo-1599599810769-bcde5a160d32?auto=format&fit=crop&q=80&w=400"
            }
        ];
        localStorage.setItem("ef_products", JSON.stringify(defaultProducts));
    }

    // Default Buyers
    if (!localStorage.getItem("ef_buyers")) {
        const defaultBuyers = [
            { id: 1, name: "Ramesh Kumar", address: "Main Road Area", city: "Anakapalli", state: "Andhra Pradesh", phone: "8919176353", status: "Active" },
            { id: 2, name: "Murali Krishna", address: "Rythu Bazar Junction", city: "Sabbavaram", state: "Andhra Pradesh", phone: "9340443441", status: "Active" },
            { id: 3, name: "Suresh Prasad", address: "Gajuwaka Ward 4", city: "Visakhapatnam", state: "Andhra Pradesh", phone: "9876543210", status: "Active" },
            { id: 4, name: "Devi Annapurna", address: "Bhimavaram Center", city: "Bhimavaram", state: "Andhra Pradesh", phone: "7013456789", status: "Active" },
            { id: 5, name: "Srinivas Rao", address: "Satyanarayanapuram", city: "Vijayawada", state: "Andhra Pradesh", phone: "8123456789", status: "Active" }
        ];
        localStorage.setItem("ef_buyers", JSON.stringify(defaultBuyers));
    }
}

// Helper to get items
function getProducts() {
    return JSON.parse(localStorage.getItem("ef_products")) || [];
}

function getBuyers() {
    return JSON.parse(localStorage.getItem("ef_buyers")) || [];
}

// ----------------------------------------------------
// 3. Landing Page Controller
// ----------------------------------------------------
function initLandingPage() {
    // Add dynamic counting animation
    const statsValues = [540, 182, 12]; // Farmers, Buyers, Cities
    const elements = document.querySelectorAll(".stats-count");
    
    elements.forEach((el, index) => {
        let count = 0;
        const target = statsValues[index];
        const step = Math.ceil(target / 50);
        
        const timer = setInterval(() => {
            count += step;
            if (count >= target) {
                el.innerText = target + (index === 2 ? "+" : "");
                clearInterval(timer);
            } else {
                el.innerText = count;
            }
        }, 30);
    });
}

// ----------------------------------------------------
// 4. Marketplace Controller
// ----------------------------------------------------
function initMarketplacePage() {
    const products = getProducts();
    const grid = document.getElementById("product-grid");
    const searchInput = document.getElementById("search-marketplace");
    const tabBtns = document.querySelectorAll(".tab-btn");
    
    let currentCategory = "all";
    let searchQuery = "";

    function renderProducts() {
        if (!grid) return;
        grid.innerHTML = "";

        const filtered = products.filter(p => {
            const matchesCat = (currentCategory === "all" || p.category === currentCategory);
            const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                                  p.seller.toLowerCase().includes(searchQuery.toLowerCase());
            return matchesCat && matchesSearch;
        });

        if (filtered.length === 0) {
            grid.innerHTML = `
                <div style="grid-column: 1/-1; text-align: center; padding: 60px 20px; color: var(--text-muted-dark);">
                    <i class='bx bx-search-alt' style="font-size: 3rem; margin-bottom: 15px; color: var(--primary);"></i>
                    <p style="font-size: 1.1rem; font-weight: 600;">No items found matching your filter</p>
                </div>
            `;
            return;
        }

        filtered.forEach(p => {
            const card = document.createElement("div");
            card.className = "product-card animated-fade-in";
            card.innerHTML = `
                <div class="product-img-wrapper">
                    <img src="${p.image}" alt="${p.name}">
                    <span class="product-tag">${p.category.replace("-", " ")}</span>
                </div>
                <div class="product-info">
                    <h3>${p.name}</h3>
                    <div class="product-seller">
                        <i class='bx bxs-store-alt'></i> Seller: <strong>${p.seller}</strong>
                    </div>
                    <p style="font-size: 0.85rem; color: var(--text-muted-dark); margin-bottom: 15px;">Stock availability: ${p.quantity}</p>
                    <div class="product-meta">
                        <div class="product-price">$${p.price.toFixed(2)} <span>/ ${p.unit}</span></div>
                        <button class="btn btn-primary buy-now-btn" data-id="${p.id}" style="padding: 8px 16px; font-size: 0.85rem;">Buy Now</button>
                    </div>
                </div>
            `;
            grid.appendChild(card);
        });

        // Attach Event Listeners to Buy buttons
        document.querySelectorAll(".buy-now-btn").forEach(btn => {
            btn.addEventListener("click", (e) => {
                const pId = parseInt(e.target.getAttribute("data-id"));
                const product = products.find(p => p.id === pId);
                if (product) {
                    showInteractiveModal(product);
                }
            });
        });
    }

    // Modal Builder
    function showInteractiveModal(product) {
        const modal = document.createElement("div");
        modal.style.position = "fixed";
        modal.style.top = "0";
        modal.style.left = "0";
        modal.style.width = "100%";
        modal.style.height = "100%";
        modal.style.background = "rgba(0,0,0,0.5)";
        modal.style.display = "flex";
        modal.style.alignItems = "center";
        modal.style.justifyContent = "center";
        modal.style.zIndex = "2000";
        modal.style.backdropFilter = "blur(8px)";
        modal.className = "animated-fade-in";

        modal.innerHTML = `
            <div class="glass-form-wrapper" style="max-width: 420px; text-align: center; position: relative;">
                <button id="close-modal" style="position: absolute; top: 15px; right: 15px; background: none; border: none; font-size: 1.5rem; color: var(--text-dark); cursor: pointer;"><i class='bx bx-x'></i></button>
                <div class="card-icon" style="margin: 0 auto 20px;"><i class='bx bx-check-circle'></i></div>
                <h2 style="font-size: 1.6rem; margin-bottom: 10px;">Purchase Successful!</h2>
                <p style="margin-bottom: 20px; font-size: 0.95rem;">You have purchased <strong>1 ${product.unit}</strong> of <strong>${product.name}</strong> for <strong>$${product.price.toFixed(2)}</strong> from <strong>${product.seller}</strong>.</p>
                <button id="btn-modal-ok" class="btn btn-primary" style="width: 100%;">Return to Store</button>
            </div>
        `;

        document.body.appendChild(modal);

        const close = () => document.body.removeChild(modal);
        modal.querySelector("#close-modal").addEventListener("click", close);
        modal.querySelector("#btn-modal-ok").addEventListener("click", close);
    }

    // Tabs Filters
    tabBtns.forEach(btn => {
        btn.addEventListener("click", (e) => {
            tabBtns.forEach(b => b.classList.remove("active"));
            e.target.classList.add("active");
            currentCategory = e.target.getAttribute("data-category");
            renderProducts();
        });
    });

    // Search bar filter
    if (searchInput) {
        searchInput.addEventListener("input", (e) => {
            searchQuery = e.target.value;
            renderProducts();
        });
    }

    renderProducts();
}

// ----------------------------------------------------
// 5. Seller Form Controller
// ----------------------------------------------------
function initSellerPage() {
    const form = document.getElementById("seller-listing-form");
    if (!form) return;

    form.addEventListener("submit", (e) => {
        e.preventDefault();
        
        const name = document.getElementById("produce-name").value;
        const category = document.getElementById("produce-category").value;
        const price = parseFloat(document.getElementById("produce-price").value);
        const unit = document.getElementById("produce-unit").value;
        const quantity = document.getElementById("produce-qty").value + " Left";
        const sellerName = document.getElementById("farmer-name").value;
        
        // Random default image placeholder based on category
        let image = "https://images.unsplash.com/photo-1592841200221-a6898f307baa?auto=format&fit=crop&q=80&w=400";
        if (category === "vegetables") {
            image = "https://images.unsplash.com/photo-1618519764620-7403abdbfee9?auto=format&fit=crop&q=80&w=400";
        } else if (category === "home-needs") {
            image = "https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?auto=format&fit=crop&q=80&w=400";
        }

        const products = getProducts();
        const newProduct = {
            id: products.length + 1,
            name,
            category,
            price,
            unit,
            quantity,
            seller: sellerName,
            image
        };

        products.unshift(newProduct); // Add to front of store
        localStorage.setItem("ef_products", JSON.stringify(products));

        // Show elegant custom alerts
        showFloatingNotification("Crop successfully listed in the Marketplace!");
        form.reset();
        
        setTimeout(() => {
            window.location.href = "marketplace.html";
        }, 1200);
    });
}

// ----------------------------------------------------
// 6. Buyers Registry Controller
// ----------------------------------------------------
function initBuyersPage() {
    const buyers = getBuyers();
    const tableBody = document.querySelector("#buyers-table-body");
    const searchInput = document.getElementById("search-buyers");
    const stateFilter = document.getElementById("filter-state");

    function renderBuyers(list) {
        if (!tableBody) return;
        tableBody.innerHTML = "";

        if (list.length === 0) {
            tableBody.innerHTML = `
                <tr>
                    <td colspan="7" style="text-align: center; padding: 40px; color: var(--text-muted-dark);">
                        <i class='bx bx-user-x' style="font-size: 2.5rem; display: block; margin-bottom: 10px; color: var(--primary);"></i>
                        No registered buyers found matching search criteria.
                    </td>
                </tr>
            `;
            return;
        }

        list.forEach((b, index) => {
            const tr = document.createElement("tr");
            tr.innerHTML = `
                <td><strong>${index + 1}</strong></td>
                <td><strong>${b.name}</strong></td>
                <td>${b.address}</td>
                <td>${b.city}</td>
                <td><span style="font-weight: 600;">${b.state}</span></td>
                <td><a href="tel:${b.phone}" style="color: var(--primary); font-weight: 600;"><i class='bx bxs-phone'></i> ${b.phone}</a></td>
                <td><span class="status-pill status-active">${b.status}</span></td>
            `;
            tableBody.appendChild(tr);
        });
    }

    function handleFilter() {
        const query = searchInput.value.toLowerCase();
        const selectedState = stateFilter.value;

        const filtered = buyers.filter(b => {
            const matchesSearch = b.name.toLowerCase().includes(query) || 
                                  b.city.toLowerCase().includes(query) || 
                                  b.phone.includes(query);
            const matchesState = (selectedState === "all" || b.state === selectedState);
            return matchesSearch && matchesState;
        });

        renderBuyers(filtered);
    }

    if (searchInput) searchInput.addEventListener("input", handleFilter);
    if (stateFilter) stateFilter.addEventListener("change", handleFilter);

    // Initial render
    renderBuyers(buyers);
}

// ----------------------------------------------------
// 7. Admin Logins & Dynamic Admin Dashboard
// ----------------------------------------------------
function initAdminLoginPage() {
    const form = document.getElementById("admin-login-form");
    if (!form) return;

    form.addEventListener("submit", (e) => {
        e.preventDefault();
        const user = document.getElementById("username").value;
        const pass = document.getElementById("password").value;

        // Dynamic validation
        if (user === "admin" && pass === "admin") {
            showFloatingNotification("Admin login successful. Redirecting...");
            setTimeout(() => {
                window.location.href = "admin-dashboard.html";
            }, 1000);
        } else {
            showFloatingNotification("Invalid admin credentials! Hint: admin / admin", "error");
        }
    });
}

function initAdminDashboardPage() {
    const products = getProducts();
    const buyers = getBuyers();

    // Total counts calculations
    const activeProducts = products.length;
    const totalBuyers = buyers.length;
    
    // Dynamic Stats updates
    const statProds = document.getElementById("stat-products");
    const statBuyers = document.getElementById("stat-buyers");
    const statRevenue = document.getElementById("stat-revenue");

    if (statProds) statProds.innerText = activeProducts;
    if (statBuyers) statBuyers.innerText = totalBuyers;
    if (statRevenue) {
        const totalSum = products.reduce((acc, curr) => acc + (curr.price * 5), 0); // Simulated calculation
        statRevenue.innerText = "$" + totalSum.toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2});
    }

    // Dynamic Graph rendering (Seeds vs Veg vs Home-Needs)
    const seedCount = products.filter(p => p.category === "seeds").length;
    const vegCount = products.filter(p => p.category === "vegetables").length;
    const homeCount = products.filter(p => p.category === "home-needs").length;
    const maxVal = Math.max(seedCount, vegCount, homeCount, 1);

    const barSeed = document.getElementById("bar-seeds");
    const barVeg = document.getElementById("bar-veg");
    const barHome = document.getElementById("bar-home");

    if (barSeed) {
        const pct = (seedCount / maxVal) * 100;
        barSeed.style.height = `${pct}%`;
        barSeed.setAttribute("data-value", seedCount);
    }
    if (barVeg) {
        const pct = (vegCount / maxVal) * 100;
        barVeg.style.height = `${pct}%`;
        barVeg.setAttribute("data-value", vegCount);
    }
    if (barHome) {
        const pct = (homeCount / maxVal) * 100;
        barHome.style.height = `${pct}%`;
        barHome.setAttribute("data-value", homeCount);
    }

    // Render Recent Listings Table in dashboard
    const listBody = document.getElementById("dashboard-listings-body");
    if (listBody) {
        listBody.innerHTML = "";
        products.slice(0, 4).forEach((p, idx) => {
            const tr = document.createElement("tr");
            tr.innerHTML = `
                <td><strong>#${p.id}</strong></td>
                <td><strong>${p.name}</strong></td>
                <td><span class="status-pill status-active">${p.category}</span></td>
                <td>$${p.price.toFixed(2)}</td>
                <td>${p.seller}</td>
            `;
            listBody.appendChild(tr);
        });
    }
}

// ----------------------------------------------------
// 8. Contact & Map Page
// ----------------------------------------------------
function initContactPage() {
    const form = document.getElementById("contact-form");
    if (!form) return;

    form.addEventListener("submit", (e) => {
        e.preventDefault();
        showFloatingNotification("Thank you! Your inquiry has been submitted successfully.");
        form.reset();
    });
}

// Utility Toast Notifications
function showFloatingNotification(message, type = "success") {
    const toast = document.createElement("div");
    toast.style.position = "fixed";
    toast.style.bottom = "20px";
    toast.style.right = "20px";
    toast.style.padding = "16px 24px";
    toast.style.borderRadius = "var(--border-radius-md)";
    toast.style.color = "white";
    toast.style.fontWeight = "600";
    toast.style.zIndex = "9999";
    toast.style.boxShadow = "var(--shadow-premium)";
    toast.style.display = "flex";
    toast.style.alignItems = "center";
    toast.style.gap = "8px";
    toast.className = "animated-fade-in";

    if (type === "success") {
        toast.style.background = "var(--primary)";
        toast.innerHTML = `<i class='bx bx-check-circle' style="font-size: 1.3rem;"></i> ${message}`;
    } else {
        toast.style.background = "var(--accent-red)";
        toast.innerHTML = `<i class='bx bx-error-circle' style="font-size: 1.3rem;"></i> ${message}`;
    }

    document.body.appendChild(toast);
    setTimeout(() => {
        toast.style.opacity = "0";
        toast.style.transform = "translateY(20px)";
        toast.style.transition = "all 0.5s ease";
        setTimeout(() => document.body.removeChild(toast), 500);
    }, 3000);
}
