// Load cart from localStorage
let cart = JSON.parse(localStorage.getItem("cart")) || [];

// DOM elements
const cartItemsDiv = document.getElementById("cart-items");
const totalPriceElement = document.getElementById("total-price");
const subtotalElement = document.getElementById("subtotal");
const itemCountElement = document.getElementById("item-count");
const checkoutBtn = document.getElementById("checkout-btn");
const clearCartBtn = document.getElementById("clear-cart-btn");
const toast = document.getElementById("toast");
const toastMessage = document.getElementById("toast-message");

// Initialize cart display
document.addEventListener('DOMContentLoaded', function() {
    displayCart();
    setupEventListeners();
});

// Display cart items with enhanced UI
function displayCart() {
    cartItemsDiv.innerHTML = "";
    
    let subtotal = 0;
    let itemCount = 0;

    if (cart.length === 0) {
        cartItemsDiv.innerHTML = `
            <div class="empty-cart">
                <i class="fas fa-shopping-cart"></i>
                <h3>Your cart is empty</h3>
                <p>Looks like you haven't added any items to your cart yet.</p>
                <a href="index.html" class="continue-shopping">
                    <i class="fas fa-arrow-left"></i> Continue Shopping
                </a>
            </div>
        `;
        updateCartSummary(0, 0);
        return;
    }

    cart.forEach((item, index) => {
        const itemTotal = item.price * item.quantity;
        subtotal += itemTotal;
        itemCount += item.quantity;
        
        const cartItemDiv = document.createElement("div");
        cartItemDiv.classList.add("cart-item");
        cartItemDiv.innerHTML = `
            <img src="${item.img}" alt="${item.name}" loading="lazy">
            <div class="cart-item-info">
                <h4>${item.name}</h4>
                <p class="price">₹${item.price.toLocaleString()}</p>
                <div class="quantity-controls">
                    <button class="quantity-btn" onclick="updateQuantity(${index}, -1)">
                        <i class="fas fa-minus"></i>
                    </button>
                    <span class="quantity">${item.quantity}</span>
                    <button class="quantity-btn" onclick="updateQuantity(${index}, 1)">
                        <i class="fas fa-plus"></i>
                    </button>
                </div>
                <p style="font-weight: 600; color: #667eea; margin-top: 0.5rem;">
                    Subtotal: ₹${itemTotal.toLocaleString()}
                </p>
            </div>
            <button class="remove-btn" onclick="removeItem(${index})">
                <i class="fas fa-trash"></i> Remove
            </button>
        `;
        
        cartItemsDiv.appendChild(cartItemDiv);
    });

    updateCartSummary(subtotal, itemCount);
}

// Update cart summary
function updateCartSummary(subtotal, itemCount) {
    subtotalElement.textContent = subtotal.toLocaleString();
    totalPriceElement.textContent = subtotal.toLocaleString();
    itemCountElement.textContent = itemCount;
    
    // Enable/disable checkout button
    if (cart.length === 0) {
        checkoutBtn.disabled = true;
        checkoutBtn.style.opacity = '0.5';
        checkoutBtn.style.cursor = 'not-allowed';
    } else {
        checkoutBtn.disabled = false;
        checkoutBtn.style.opacity = '1';
        checkoutBtn.style.cursor = 'pointer';
    }
}

// Update item quantity
function updateQuantity(index, change) {
    if (cart[index]) {
        cart[index].quantity += change;
        
        // Remove item if quantity becomes 0
        if (cart[index].quantity <= 0) {
            const itemName = cart[index].name;
            cart.splice(index, 1);
            showToast(`${itemName} removed from cart`, 'error');
        } else {
            showToast(`Quantity updated`, 'success');
        }
        
        localStorage.setItem("cart", JSON.stringify(cart));
        displayCart();
        updateCartCount();
    }
}

// Remove item from cart
function removeItem(index) {
    if (cart[index]) {
        const itemName = cart[index].name;
        cart.splice(index, 1);
        localStorage.setItem("cart", JSON.stringify(cart));
        displayCart();
        updateCartCount();
        showToast(`${itemName} removed from cart`, 'error');
    }
}

// Clear entire cart
function clearCart() {
    if (cart.length === 0) return;
    
    if (confirm('Are you sure you want to clear your entire cart?')) {
        cart = [];
        localStorage.setItem("cart", JSON.stringify(cart));
        displayCart();
        updateCartCount();
        showToast('Cart cleared successfully', 'success');
    }
}

// Checkout process
function checkout() {
    if (cart.length === 0) return;
    
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const itemCount = cart.reduce((sum, item) => sum + item.quantity, 0);
    
    // Simulate checkout process
    checkoutBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Processing...';
    checkoutBtn.disabled = true;
    
    setTimeout(() => {
        // Show success message
        const orderNumber = Math.floor(Math.random() * 1000000);
        alert(`🎉 Order Successful!\n\nOrder #${orderNumber}\nItems: ${itemCount}\nTotal: ₹${total.toLocaleString()}\n\nThank you for shopping with ShopEase!`);
        
        // Clear cart
        cart = [];
        localStorage.setItem("cart", JSON.stringify(cart));
        displayCart();
        updateCartCount();
        
        // Reset button
        checkoutBtn.innerHTML = '<i class="fas fa-credit-card"></i> Proceed to Checkout';
        checkoutBtn.disabled = false;
        
        showToast('Order placed successfully!', 'success');
    }, 2000);
}

// Update cart count in header
function updateCartCount() {
    const count = cart.reduce((total, item) => total + item.quantity, 0);
    
    // Update cart count if elements exist (for navigation consistency)
    const cartCountElements = document.querySelectorAll('#cart-count, .cart-count');
    cartCountElements.forEach(element => {
        if (element) element.textContent = count;
    });
}

// Show toast notification
function showToast(message, type = 'success') {
    toastMessage.textContent = message;
    toast.className = `toast ${type}`;
    toast.classList.add('show');
    
    setTimeout(() => {
        toast.classList.remove('show');
    }, 3000);
}

// Setup event listeners
function setupEventListeners() {
    // Checkout button
    checkoutBtn.addEventListener('click', checkout);
    
    // Clear cart button
    clearCartBtn.addEventListener('click', clearCart);
    
    // Keyboard shortcuts
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            toast.classList.remove('show');
        }
        
        // Clear cart with Ctrl+Delete
        if (e.ctrlKey && e.key === 'Delete') {
            e.preventDefault();
            clearCart();
        }
    });
}

// Auto-save cart periodically (in case of browser crashes)
setInterval(() => {
    if (cart.length > 0) {
        localStorage.setItem("cart", JSON.stringify(cart));
    }
}, 30000); // Save every 30 seconds

// Handle page visibility change to save cart
document.addEventListener('visibilitychange', function() {
    if (document.hidden && cart.length > 0) {
        localStorage.setItem("cart", JSON.stringify(cart));
    }
});

// Initialize cart display
displayCart();
