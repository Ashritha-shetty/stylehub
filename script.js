/* =========================================
   STYLEHUB - COMPLETE JAVASCRIPT
   ========================================= */

let cart = [];
let wishlist = [];
let currentProducts = [];
let discount = 0;

let orders = JSON.parse(localStorage.getItem("stylehubOrders")) || [];

/* =========================================
   PRODUCTS
   ========================================= */

const products = [
    {
        id: 1,
        name: "Elegant Floral Dress",
        category: "Dresses & Gowns",
        gender: "Women",
        price: 1899,
        oldPrice: 2499,
        color: "Pink",
        sizes: ["S", "M", "L", "XL"],
        image: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=700&q=80"
    },
    {
        id: 2,
        name: "Classic Black Dress",
        category: "Dresses & Gowns",
        gender: "Women",
        price: 2199,
        oldPrice: 2999,
        color: "Black",
        sizes: ["S", "M", "L", "XL"],
        image: "https://images.unsplash.com/photo-1566174053879-31528523f8ae?auto=format&fit=crop&w=700&q=80"
    },
    {
        id: 3,
        name: "Pink Party Gown",
        category: "Dresses & Gowns",
        gender: "Women",
        price: 3499,
        oldPrice: 4499,
        color: "Pink",
        sizes: ["S", "M", "L"],
        image: "https://images.unsplash.com/photo-1566174053879-31528523f8ae?auto=format&fit=crop&w=700&q=80"
    },
    {
        id: 4,
        name: "White Casual Top",
        category: "Tops & Blouses",
        gender: "Women",
        price: 999,
        oldPrice: 1399,
        color: "White",
        sizes: ["S", "M", "L", "XL"],
        image: "https://images.unsplash.com/photo-1551488831-00ddcb6c6bd3?auto=format&fit=crop&w=700&q=80"
    },
    {
        id: 5,
        name: "Blue Denim Jeans",
        category: "Jeans & Trousers",
        gender: "Women",
        price: 1599,
        oldPrice: 2199,
        color: "Blue",
        sizes: ["S", "M", "L", "XL"],
        image: "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?auto=format&fit=crop&w=700&q=80"
    },
    {
        id: 6,
        name: "Men's Casual Shirt",
        category: "Shirts & T-Shirts",
        gender: "Men",
        price: 1299,
        oldPrice: 1799,
        color: "White",
        sizes: ["S", "M", "L", "XL"],
        image: "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?auto=format&fit=crop&w=700&q=80"
    },
    {
        id: 7,
        name: "Men's Black T-Shirt",
        category: "Shirts & T-Shirts",
        gender: "Men",
        price: 799,
        oldPrice: 1199,
        color: "Black",
        sizes: ["S", "M", "L", "XL"],
        image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=700&q=80"
    },
    {
        id: 8,
        name: "Men's Blue Jeans",
        category: "Jeans & Trousers",
        gender: "Men",
        price: 1799,
        oldPrice: 2399,
        color: "Blue",
        sizes: ["S", "M", "L", "XL"],
        image: "https://images.unsplash.com/photo-1542272604-787c3835535d?auto=format&fit=crop&w=700&q=80"
    },
    {
        id: 9,
        name: "Kids Green Outfit",
        category: "Boys Clothing",
        gender: "Kids",
        price: 899,
        oldPrice: 1299,
        color: "Green",
        sizes: ["S", "M", "L"],
        image: "https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?auto=format&fit=crop&w=700&q=80"
    },
    {
        id: 10,
        name: "Girls Pink Dress",
        category: "Girls Clothing",
        gender: "Kids",
        price: 1199,
        oldPrice: 1699,
        color: "Pink",
        sizes: ["S", "M", "L"],
        image: "https://images.unsplash.com/photo-1518831959646-742c3a14ebf7?auto=format&fit=crop&w=700&q=80"
    },
    {
        id: 11,
        name: "Golden Fashion Heels",
        category: "Footwear",
        gender: "Women",
        price: 2499,
        oldPrice: 3299,
        color: "Gold",
        sizes: ["S", "M", "L"],
        image: "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?auto=format&fit=crop&w=700&q=80"
    },
    {
        id: 12,
        name: "White Sneakers",
        category: "Footwear",
        gender: "Men",
        price: 1999,
        oldPrice: 2799,
        color: "White",
        sizes: ["S", "M", "L", "XL"],
        image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=700&q=80"
    },
    {
        id: 13,
        name: "Leather Handbag",
        category: "Accessories",
        gender: "Women",
        price: 2299,
        oldPrice: 2999,
        color: "Black",
        sizes: ["S"],
        image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=700&q=80"
    },
    {
        id: 14,
        name: "Classic Blazer",
        category: "Suits & Blazers",
        gender: "Men",
        price: 3999,
        oldPrice: 4999,
        color: "Black",
        sizes: ["M", "L", "XL"],
        image: "https://images.unsplash.com/photo-1555069519-127aadedf1ee?auto=format&fit=crop&w=700&q=80"
    }
];

/* =========================================
   DISPLAY PRODUCTS
   ========================================= */

function displayProducts(list) {

    const grid = document.getElementById("productGrid");

    if (!grid) {
        console.error("productGrid not found");
        return;
    }

    currentProducts = list;

    if (list.length === 0) {

        grid.innerHTML = `
            <div style="grid-column:1/-1;text-align:center;padding:40px;">
                <h3>No products found</h3>
                <p>Try another category or filter.</p>
            </div>
        `;

        return;
    }

    grid.innerHTML = list.map(product => {

        const isLiked = wishlist.includes(product.id);

        return `
            <div class="product-card">

                <div class="product-image">

                    <img
                        src="${product.image}"
                        alt="${product.name}"
                        loading="lazy"
                    >

                    <button
                        class="wishlist-btn"
                        onclick="toggleWishlist(${product.id})"
                    >
                        <i class="${isLiked ? "fas" : "far"} fa-heart"></i>
                    </button>

                    <span class="product-badge">
                        SALE
                    </span>

                </div>

                <div class="product-info">

                    <p class="product-category">
                        ${product.category}
                    </p>

                    <h3>${product.name}</h3>

                    <div class="product-price">

                        <strong>
                            ₹${product.price.toLocaleString("en-IN")}
                        </strong>

                        <del>
                            ₹${product.oldPrice.toLocaleString("en-IN")}
                        </del>

                    </div>

                    <div class="product-actions">

                        <button
                            class="secondary-btn"
                            onclick="viewProduct(${product.id})"
                        >
                            View Details
                        </button>

                        <button
                            class="primary-btn"
                            onclick="addToCart(${product.id})"
                        >
                            <i class="fas fa-shopping-bag"></i>
                            Add to Cart
                        </button>

                    </div>

                </div>

            </div>
        `;

    }).join("");
}

/* =========================================
   FILTER CATEGORY
   ========================================= */

function filterCategory(category) {

    const select =
        document.getElementById("categoryFilter");

    if (select) {
        select.value = category;
    }

    applyFilters();

    const productsSection =
        document.getElementById("products");

    if (productsSection) {

        productsSection.scrollIntoView({
            behavior: "smooth"
        });

    }
}

/* =========================================
   APPLY FILTERS
   ========================================= */

function applyFilters() {

    const category =
        document.getElementById("categoryFilter")?.value || "All";

    const size =
        document.getElementById("sizeFilter")?.value || "All";

    const color =
        document.getElementById("colorFilter")?.value || "All";

    const price =
        document.getElementById("priceFilter")?.value || "All";

    let filtered = [...products];

    if (category !== "All") {

        filtered = filtered.filter(product =>
            product.category === category ||
            product.gender === category
        );

    }

    if (size !== "All") {

        filtered = filtered.filter(product =>
            product.sizes.includes(size)
        );

    }

    if (color !== "All") {

        filtered = filtered.filter(product =>
            product.color === color
        );

    }

    if (price !== "All") {

        filtered = filtered.filter(product => {

            if (price === "0-1000") {
                return product.price < 1000;
            }

            if (price === "1000-2000") {
                return product.price >= 1000 &&
                       product.price <= 2000;
            }

            if (price === "2000-5000") {
                return product.price > 2000 &&
                       product.price <= 5000;
            }

            if (price === "5000-10000") {
                return product.price > 5000;
            }

            return true;
        });

    }

    displayProducts(filtered);
}

/* =========================================
   PRODUCT DETAILS
   ========================================= */

function viewProduct(id) {

    const product =
        products.find(p => p.id === id);

    if (!product) return;

    const modal =
        document.getElementById("productModal");

    const content =
        document.getElementById("productModalContent");

    if (!modal || !content) return;

    content.innerHTML = `

        <div class="product-detail">

            <img
                src="${product.image}"
                alt="${product.name}"
            >

            <div>

                <p>${product.category}</p>

                <h2>${product.name}</h2>

                <h3>
                    ₹${product.price.toLocaleString("en-IN")}
                </h3>

                <p>
                    Original Price:
                    <del>
                        ₹${product.oldPrice.toLocaleString("en-IN")}
                    </del>
                </p>

                <p>
                    Color:
                    <strong>${product.color}</strong>
                </p>

                <label for="productSize">
                    Select Size
                </label>

                <select id="productSize">

                    ${product.sizes.map(size =>
                        `<option value="${size}">
                            ${size}
                        </option>`
                    ).join("")}

                </select>

                <br><br>

                <button
                    class="primary-btn"
                    onclick="addProductFromModal(${product.id})"
                >
                    Add to Cart
                </button>

            </div>

        </div>
    `;

    modal.classList.add("active");
}

/* =========================================
   ADD PRODUCT FROM MODAL
   ========================================= */

function addProductFromModal(id) {

    const sizeElement =
        document.getElementById("productSize");

    const size =
        sizeElement ? sizeElement.value : "M";

    addToCart(id, size);

    closeProductModal();
}

/* =========================================
   CLOSE PRODUCT MODAL
   ========================================= */

function closeProductModal() {

    const modal =
        document.getElementById("productModal");

    if (modal) {
        modal.classList.remove("active");
    }
}

/* =========================================
   CART
   ========================================= */

function addToCart(id, size = "M") {

    const product =
        products.find(p => p.id === id);

    if (!product) return;

    const existing =
        cart.find(
            item =>
                item.id === id &&
                item.size === size
        );

    if (existing) {

        existing.quantity++;

    } else {

        cart.push({

            id: product.id,
            name: product.name,
            price: product.price,
            image: product.image,
            size: size,
            quantity: 1

        });

    }

    updateCartCount();

    showToast(`${product.name} added to cart`);
}

/* =========================================
   UPDATE CART COUNT
   ========================================= */

function updateCartCount() {

    const count =
        cart.reduce(
            (total, item) =>
                total + item.quantity,
            0
        );

    const element =
        document.getElementById("cartCount");

    if (element) {
        element.textContent = count;
    }
}

/* =========================================
   OPEN CART
   ========================================= */

function openCart() {

    const modal =
        document.getElementById("cartModal");

    if (!modal) return;

    renderCart();

    modal.classList.add("active");
}

/* =========================================
   CLOSE CART
   ========================================= */

function closeCart() {

    const modal =
        document.getElementById("cartModal");

    if (modal) {
        modal.classList.remove("active");
    }
}

/* =========================================
   RENDER CART
   ========================================= */

function renderCart() {

    const container =
        document.getElementById("cartItems");

    if (!container) return;

    if (cart.length === 0) {

        container.innerHTML = `

            <div style="text-align:center;padding:30px;">

                <i
                    class="fas fa-shopping-bag"
                    style="font-size:40px;"
                ></i>

                <h3>Your cart is empty</h3>

                <p>Add some products to your cart.</p>

            </div>

        `;

        updateCartTotals();

        return;
    }

    container.innerHTML = cart.map(item => `

        <div class="cart-item">

            <img
                src="${item.image}"
                alt="${item.name}"
            >

            <div class="cart-item-info">

                <h4>${item.name}</h4>

                <p>
                    Size: ${item.size}
                </p>

                <strong>
                    ₹${item.price.toLocaleString("en-IN")}
                </strong>

                <div class="quantity-controls">

                    <button
                        onclick="changeQuantity(
                            ${item.id},
                            '${item.size}',
                            -1
                        )"
                    >
                        −
                    </button>

                    <span>
                        ${item.quantity}
                    </span>

                    <button
                        onclick="changeQuantity(
                            ${item.id},
                            '${item.size}',
                            1
                        )"
                    >
                        +
                    </button>

                </div>

                <button
                    onclick="removeFromCart(
                        ${item.id},
                        '${item.size}'
                    )"
                >
                    Remove
                </button>

            </div>

        </div>

    `).join("");

    updateCartTotals();
}

/* =========================================
   CHANGE QUANTITY
   ========================================= */

function changeQuantity(id, size, change) {

    const item =
        cart.find(
            product =>
                product.id === id &&
                product.size === size
        );

    if (!item) return;

    item.quantity += change;

    if (item.quantity <= 0) {

        cart =
            cart.filter(
                product =>
                    !(
                        product.id === id &&
                        product.size === size
                    )
            );

    }

    updateCartCount();

    renderCart();
}

/* =========================================
   REMOVE FROM CART
   ========================================= */

function removeFromCart(id, size) {

    cart =
        cart.filter(
            item =>
                !(
                    item.id === id &&
                    item.size === size
                )
        );

    updateCartCount();

    renderCart();
}

/* =========================================
   CART TOTAL
   ========================================= */

function updateCartTotals() {

    const subtotal =
        cart.reduce(
            (total, item) =>
                total + item.price * item.quantity,
            0
        );

    const delivery =
        subtotal > 0 ? 99 : 0;

    const total =
        Math.max(
            0,
            subtotal + delivery - discount
        );

    const subtotalElement =
        document.getElementById("cartSubtotal");

    const deliveryElement =
        document.getElementById("cartDelivery");

    const totalElement =
        document.getElementById("cartTotal");

    if (subtotalElement) {

        subtotalElement.textContent =
            `₹${subtotal.toLocaleString("en-IN")}`;

    }

    if (deliveryElement) {

        deliveryElement.textContent =
            `₹${delivery.toLocaleString("en-IN")}`;

    }

    if (totalElement) {

        totalElement.textContent =
            `₹${total.toLocaleString("en-IN")}`;

    }

    const checkoutTotal =
        document.getElementById("checkoutTotal");

    if (checkoutTotal) {

        checkoutTotal.textContent =
            `₹${total.toLocaleString("en-IN")}`;

    }
}

/* =========================================
   WISHLIST
   ========================================= */

function toggleWishlist(id) {

    if (wishlist.includes(id)) {

        wishlist =
            wishlist.filter(
                productId =>
                    productId !== id
            );

        showToast("Removed from wishlist");

    } else {

        wishlist.push(id);

        showToast("Added to wishlist");
    }

    updateWishlistCount();

    applyFilters();
}

/* =========================================
   WISHLIST COUNT
   ========================================= */

function updateWishlistCount() {

    const element =
        document.getElementById("wishlistCount");

    if (element) {
        element.textContent =
            wishlist.length;
    }
}

/* =========================================
   SHOW WISHLIST
   ========================================= */

function showWishlist() {

    if (wishlist.length === 0) {

        showToast("Your wishlist is empty");

        return;
    }

    const names =
        wishlist.map(id => {

            const product =
                products.find(
                    p => p.id === id
                );

            return product
                ? product.name
                : "";

        });

    alert(
        "Wishlist:\n\n" +
        names.join("\n")
    );
}

/* =========================================
   SEARCH
   ========================================= */

function openSearch() {

    const box =
        document.getElementById("searchBox");

    if (box) {

        box.classList.add("active");

        const input =
            document.getElementById("searchInput");

        if (input) {
            input.focus();
        }

    }
}

function closeSearch() {

    const box =
        document.getElementById("searchBox");

    if (box) {
        box.classList.remove("active");
    }
}

function searchProducts() {

    const input =
        document.getElementById("searchInput");

    if (!input) return;

    const search =
        input.value.toLowerCase().trim();

    if (!search) {

        applyFilters();

        return;
    }

    const filtered =
        products.filter(product =>

            product.name
                .toLowerCase()
                .includes(search) ||

            product.category
                .toLowerCase()
                .includes(search) ||

            product.gender
                .toLowerCase()
                .includes(search) ||

            product.color
                .toLowerCase()
                .includes(search)

        );

    displayProducts(filtered);
}

/* =========================================
   ACCOUNT
   ========================================= */

function showAccount() {

    const modal =
        document.getElementById("accountModal");

    if (modal) {
        modal.classList.add("active");
    }
}

function closeAccount() {

    const modal =
        document.getElementById("accountModal");

    if (modal) {
        modal.classList.remove("active");
    }
}

function loginUser(event) {

    event.preventDefault();

    const email =
        document.getElementById("loginEmail").value;

    if (email) {

        showToast("Login successful");

        closeAccount();
    }
}

function showRegister() {

    const content =
        document.getElementById("accountContent");

    if (!content) return;

    content.innerHTML = `

        <div class="account-header">

            <i class="far fa-user-circle"></i>

            <h2>Create Account</h2>

            <p>
                Join the StyleHub community.
            </p>

        </div>

        <form onsubmit="registerUser(event)">

            <input
                type="text"
                id="registerName"
                placeholder="Full Name"
                required
            >

            <input
                type="email"
                id="registerEmail"
                placeholder="Email Address"
                required
            >

            <input
                type="password"
                id="registerPassword"
                placeholder="Password"
                required
            >

            <button
                class="primary-btn"
                type="submit"
            >
                Create Account
            </button>

        </form>

        <p class="register-text">

            Already have an account?

            <button
                type="button"
                onclick="location.reload()"
            >
                Login
            </button>

        </p>
    `;
}

function registerUser(event) {

    event.preventDefault();

    showToast("Account created successfully");

    closeAccount();
}

/* =========================================
   CHECKOUT
   ========================================= */

function openCheckout() {

    if (cart.length === 0) {

        showToast("Your cart is empty");

        return;
    }

    const modal =
        document.getElementById("checkoutModal");

    if (modal) {

        updateCartTotals();

        modal.classList.add("active");
    }
}

function closeCheckout() {

    const modal =
        document.getElementById("checkoutModal");

    if (modal) {
        modal.classList.remove("active");
    }
}

/* =========================================
   PLACE ORDER
   ========================================= */

function placeOrder(event) {

    event.preventDefault();

    if (cart.length === 0) {

        showToast("Your cart is empty");

        return;
    }

    /* Calculate total */

    const subtotal =
        cart.reduce(
            (total, item) =>
                total + item.price * item.quantity,
            0
        );

    const delivery =
        subtotal > 0 ? 99 : 0;

    const total =
        Math.max(
            0,
            subtotal + delivery - discount
        );

    /* Create order ID */

    const orderId =
        "SH" +
        Date.now()
            .toString()
            .slice(-6);

    /* Create order */

    const newOrder = {

        id: orderId,

        date:
            new Date()
                .toLocaleDateString("en-IN"),

        items:
            JSON.parse(
                JSON.stringify(cart)
            ),

        subtotal:
            subtotal,

        delivery:
            delivery,

        discount:
            discount,

        total:
            total,

        status:
            "Order Placed"

    };

    /* Save order */

    orders.unshift(newOrder);

    localStorage.setItem(
        "stylehubOrders",
        JSON.stringify(orders)
    );

    /* Show success */

    showToast(
        `Order #${orderId} placed successfully!`
    );

    /* Clear cart */

    cart = [];

    discount = 0;

    updateCartCount();

    updateCartTotals();

    closeCheckout();

    closeCart();

    /* Open tracking */

    setTimeout(function() {

        openOrderTracking();

    }, 700);
}

/* =========================================
   ORDER TRACKING
   ========================================= */

function openOrderTracking() {

    const modal =
        document.getElementById(
            "orderTrackingModal"
        );

    if (!modal) {

        showToast(
            "Order Tracking is not available"
        );

        return;
    }

    renderOrders();

    modal.classList.add("active");
}

function closeOrderTracking() {

    const modal =
        document.getElementById(
            "orderTrackingModal"
        );

    if (modal) {

        modal.classList.remove("active");

    }
}

/* =========================================
   RENDER ORDERS
   ========================================= */

function renderOrders() {

    const container =
        document.getElementById(
            "orderTrackingContent"
        );

    if (!container) return;

    if (orders.length === 0) {

        container.innerHTML = `

            <div
                style="
                    text-align:center;
                    padding:30px;
                "
            >

                <i
                    class="fas fa-box-open"
                    style="font-size:45px;"
                ></i>

                <h3>
                    No Orders Yet
                </h3>

                <p>
                    Your placed orders
                    will appear here.
                </p>

            </div>

        `;

        return;
    }

    container.innerHTML =
        orders.map(order => `

        <div
            class="order-card"
            style="
                border:1px solid #ddd;
                border-radius:12px;
                padding:20px;
                margin-bottom:20px;
            "
        >

            <div
                style="
                    display:flex;
                    justify-content:space-between;
                    gap:20px;
                    margin-bottom:20px;
                "
            >

                <div>

                    <h3>
                        Order #${order.id}
                    </h3>

                    <p>
                        Placed on ${order.date}
                    </p>

                </div>

                <strong>
                    ₹${order.total.toLocaleString("en-IN")}
                </strong>

            </div>


            <div>

                ${order.items.map(item => `

                    <div
                        style="
                            display:flex;
                            align-items:center;
                            gap:15px;
                            margin-bottom:15px;
                        "
                    >

                        <img
                            src="${item.image}"
                            alt="${item.name}"
                            style="
                                width:70px;
                                height:80px;
                                object-fit:cover;
                                border-radius:8px;
                            "
                        >

                        <div>

                            <h4>
                                ${item.name}
                            </h4>

                            <p>
                                Size: ${item.size}
                            </p>

                            <p>
                                Quantity:
                                ${item.quantity}
                            </p>

                        </div>

                    </div>

                `).join("")}

            </div>


            <div
                class="tracking-timeline"
                style="
                    display:flex;
                    justify-content:space-between;
                    align-items:flex-start;
                    gap:5px;
                    margin-top:25px;
                    overflow-x:auto;
                "
            >

                <div
                    style="
                        text-align:center;
                        min-width:90px;
                    "
                >

                    <div
                        style="
                            background:#222;
                            color:white;
                            width:35px;
                            height:35px;
                            border-radius:50%;
                            display:flex;
                            align-items:center;
                            justify-content:center;
                            margin:auto;
                        "
                    >
                        ✓
                    </div>

                    <small>
                        Order Placed
                    </small>

                </div>


                <div
                    style="
                        text-align:center;
                        min-width:90px;
                    "
                >

                    <div
                        style="
                            background:#ddd;
                            width:35px;
                            height:35px;
                            border-radius:50%;
                            display:flex;
                            align-items:center;
                            justify-content:center;
                            margin:auto;
                        "
                    >
                        2
                    </div>

                    <small>
                        Confirmed
                    </small>

                </div>


                <div
                    style="
                        text-align:center;
                        min-width:90px;
                    "
                >

                    <div
                        style="
                            background:#ddd;
                            width:35px;
                            height:35px;
                            border-radius:50%;
                            display:flex;
                            align-items:center;
                            justify-content:center;
                            margin:auto;
                        "
                    >
                        3
                    </div>

                    <small>
                        Shipped
                    </small>

                </div>


                <div
                    style="
                        text-align:center;
                        min-width:90px;
                    "
                >

                    <div
                        style="
                            background:#ddd;
                            width:35px;
                            height:35px;
                            border-radius:50%;
                            display:flex;
                            align-items:center;
                            justify-content:center;
                            margin:auto;
                        "
                    >
                        4
                    </div>

                    <small>
                        Out for Delivery
                    </small>

                </div>


                <div
                    style="
                        text-align:center;
                        min-width:90px;
                    "
                >

                    <div
                        style="
                            background:#ddd;
                            width:35px;
                            height:35px;
                            border-radius:50%;
                            display:flex;
                            align-items:center;
                            justify-content:center;
                            margin:auto;
                        "
                    >
                        5
                    </div>

                    <small>
                        Delivered
                    </small>

                </div>

            </div>


            <div
                style="
                    margin-top:20px;
                    padding:12px;
                    background:#f5f5f5;
                    border-radius:8px;
                "
            >

                <strong>
                    Current Status:
                </strong>

                <span>
                    ${order.status}
                </span>

            </div>

        </div>

    `).join("");
}

/* =========================================
   COUPON
   ========================================= */

function applyCoupon() {

    const input =
        document.getElementById("couponInput");

    const message =
        document.getElementById("couponMessage");

    if (!input || !message) return;

    const code =
        input.value
            .trim()
            .toUpperCase();

    const subtotal =
        cart.reduce(
            (total, item) =>
                total + item.price * item.quantity,
            0
        );

    if (
        code === "STYLE10" &&
        subtotal > 0
    ) {

        discount =
            Math.round(
                subtotal * 0.10
            );

        message.textContent =
            "10% discount applied!";

        updateCartTotals();

    } else {

        discount = 0;

        message.textContent =
            "Invalid coupon code.";

        updateCartTotals();
    }
}

/* =========================================
   CONTACT
   ========================================= */

function submitContact(event) {

    event.preventDefault();

    showToast(
        "Message sent successfully!"
    );

    event.target.reset();
}

/* =========================================
   NEWSLETTER
   ========================================= */

function subscribeNewsletter(event) {

    event.preventDefault();

    showToast(
        "Thank you for subscribing!"
    );

    event.target.reset();
}

/* =========================================
   MOBILE MENU
   ========================================= */

function toggleMenu() {

    const navbar =
        document.getElementById("navbar");

    if (navbar) {

        navbar.classList.toggle(
            "active"
        );

    }
}

/* =========================================
   TOAST
   ========================================= */

function showToast(message) {

    const toast =
        document.getElementById("toast");

    const toastMessage =
        document.getElementById(
            "toastMessage"
        );

    if (!toast || !toastMessage) return;

    toastMessage.textContent =
        message;

    toast.classList.add("active");

    setTimeout(function() {

        toast.classList.remove("active");

    }, 2500);
}

/* =========================================
   CLOSE MODALS
   ========================================= */

window.addEventListener(
    "click",
    function(event) {

        const modals =
            document.querySelectorAll(
                ".modal"
            );

        modals.forEach(function(modal) {

            if (
                event.target === modal
            ) {

                modal.classList.remove(
                    "active"
                );

            }

        });

    }
);

/* =========================================
   INITIAL LOAD
   ========================================= */

document.addEventListener(
    "DOMContentLoaded",
    function() {

        displayProducts(products);

        updateCartCount();

        updateWishlistCount();

    }
);