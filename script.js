// Enhanced product data with categories and better images
const products = [
    { 
        id: 1, 
        name: "Premium Cotton T-Shirt", 
        price: 599, 
        category: "clothing",
        img: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=300&h=300&fit=crop&crop=center",
        description: "Comfortable premium cotton t-shirt"
    },
    { 
        id: 2, 
        name: "Running Shoes", 
        price: 1299, 
        category: "clothing",
        img: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=300&h=300&fit=crop&crop=center",
        description: "High-performance running shoes"
    },
    { 
        id: 3, 
        name: "Smart Watch", 
        price: 2499, 
        category: "electronics",
        img: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=300&h=300&fit=crop&crop=center",
        description: "Feature-rich smartwatch"
    },
    { 
        id: 4, 
        name: "Leather Handbag", 
        price: 1899, 
        category: "accessories",
        img: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=300&h=300&fit=crop&crop=center",
        description: "Elegant leather handbag"
    },
    { 
        id: 5, 
        name: "Wireless Headphones", 
        price: 3499, 
        category: "electronics",
        img: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=300&h=300&fit=crop&crop=center",
        description: "Premium wireless headphones"
    },
    { 
        id: 6, 
        name: "Denim Jacket", 
        price: 2199, 
        category: "clothing",
        img: "https://images.unsplash.com/photo-1576871337622-98d48d1cf531?w=300&h=300&fit=crop&crop=center",
        description: "Classic denim jacket"
    },
    { 
        id: 7, 
        name: "Sunglasses", 
        price: 899, 
        category: "accessories",
        img: "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=300&h=300&fit=crop&crop=center",
        description: "Stylish UV protection sunglasses"
    },
    { 
        id: 8, 
        name: "Smartphone", 
        price: 15999, 
        category: "electronics",
        img: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=300&h=300&fit=crop&crop=center",
        description: "Latest smartphone with advanced features"
    }
];

// Load cart from localStorage
let cart = JSON.parse(localStorage.getItem("cart")) || [];
let filteredProducts = [...products];

// DOM elements
const productList = document.getElementById("product-list");
const searchInput = document.getElementById("search-input");
const filterButtons = document.querySelectorAll(".filter-btn");
const cartCountElement = document.getElementById("cart-count");
const cartBadgeElement = document.getElementById("cart-badge");
const toast = document.getElementById("toast");
const toastMessage = document.getElementById("toast-message");

// Initialize the page
document.addEventListener('DOMContentLoaded', function() {
    displayProducts(filteredProducts);
    updateCartCount();
    setupEventListeners();
});

// Update cart count display
function updateCartCount() {
    const count = cart.reduce((total, item) => total + item.quantity, 0);
    cartCountElement.textContent = count;
    cartBadgeElement.textContent = count;
    
    // Hide badge if cart is empty
    if (count === 0) {
        cartBadgeElement.style.display = 'none';
    } else {
        cartBadgeElement.style.display = 'flex';
    }
}

// Add product to cart with quantity management
function addToCart(product) {
    const existingItem = cart.find(item => item.id === product.id);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({ ...product, quantity: 1 });
    }
    
    localStorage.setItem("cart", JSON.stringify(cart));
    updateCartCount();
    showToast(`${product.name} added to cart!`, 'success');
    
    // Add visual feedback to button
    const button = event.target;
    const originalText = button.innerHTML;
    button.innerHTML = '<i class="fas fa-check"></i> Added!';
    button.style.background = '#2ecc71';
    
    setTimeout(() => {
        button.innerHTML = originalText;
        button.style.background = '';
    }, 1500);
}

// Display products with enhanced layout
function displayProducts(productsToShow) {
    productList.innerHTML = "";
    
    if (productsToShow.length === 0) {
        productList.innerHTML = `
            <div class="empty-state" style="grid-column: 1 / -1; text-align: center; padding: 3rem; color: #666;">
                <i class="fas fa-search" style="font-size: 3rem; margin-bottom: 1rem; color: #ccc;"></i>
                <h3>No products found</h3>
                <p>Try adjusting your search or filter criteria</p>
            </div>
        `;
        return;
    }
    
    productsToShow.forEach(product => {
        const productDiv = document.createElement("div");
        productDiv.classList.add("product");
        productDiv.setAttribute('data-category', product.category);
        
        productDiv.innerHTML = `
            <img src="${product.img}" alt="${product.name}" loading="lazy">
            <div class="category">${product.category.charAt(0).toUpperCase() + product.category.slice(1)}</div>
            <h3>${product.name}</h3>
            <p class="price">₹${product.price.toLocaleString()}</p>
            <p style="color: #666; font-size: 0.9rem; margin-bottom: 1rem;">${product.description}</p>
            <button onclick='addToCart(${JSON.stringify(product)})' class="add-to-cart-btn">
                <i class="fas fa-cart-plus"></i> Add to Cart
            </button>
        `;
        
        productList.appendChild(productDiv);
    });
}

// Filter products by category
function filterProducts(category) {
    if (category === 'all') {
        filteredProducts = [...products];
    } else {
        filteredProducts = products.filter(product => product.category === category);
    }
    
    // Apply current search if any
    const searchTerm = searchInput.value.toLowerCase();
    if (searchTerm) {
        filteredProducts = filteredProducts.filter(product =>
            product.name.toLowerCase().includes(searchTerm) ||
            product.description.toLowerCase().includes(searchTerm)
        );
    }
    
    displayProducts(filteredProducts);
}

// Search products
function searchProducts() {
    const searchTerm = searchInput.value.toLowerCase();
    
    // Get currently active category
    const activeCategory = document.querySelector('.filter-btn.active').dataset.category;
    let baseProducts = activeCategory === 'all' ? products : products.filter(p => p.category === activeCategory);
    
    if (searchTerm) {
        filteredProducts = baseProducts.filter(product =>
            product.name.toLowerCase().includes(searchTerm) ||
            product.description.toLowerCase().includes(searchTerm) ||
            product.category.toLowerCase().includes(searchTerm)
        );
    } else {
        filteredProducts = baseProducts;
    }
    
    displayProducts(filteredProducts);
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
    // Filter buttons
    filterButtons.forEach(button => {
        button.addEventListener('click', function() {
            // Remove active class from all buttons
            filterButtons.forEach(btn => btn.classList.remove('active'));
            // Add active class to clicked button
            this.classList.add('active');
            
            // Filter products
            filterProducts(this.dataset.category);
        });
    });
    
    // Search input
    searchInput.addEventListener('input', searchProducts);
    
    // Search input focus effects
    searchInput.addEventListener('focus', function() {
        this.parentElement.style.transform = 'scale(1.02)';
    });
    
    searchInput.addEventListener('blur', function() {
        this.parentElement.style.transform = 'scale(1)';
    });
}

// Smooth scroll for navigation
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Add loading animation for images
document.addEventListener('DOMContentLoaded', function() {
    const images = document.querySelectorAll('img');
    images.forEach(img => {
        img.addEventListener('load', function() {
            this.style.opacity = '1';
        });
        img.style.opacity = '0';
        img.style.transition = 'opacity 0.3s ease';
    });
});

// Keyboard navigation support
document.addEventListener('keydown', function(e) {
    if (e.key === '/') {
        e.preventDefault();
        searchInput.focus();
    }
    
    if (e.key === 'Escape') {
        searchInput.blur();
        toast.classList.remove('show');
    }
});

// Initialize cart count on page load
updateCartCount();
