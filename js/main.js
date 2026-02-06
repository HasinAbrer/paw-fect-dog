// Pawfect E-commerce - Main JavaScript
// Cart, Search, Currency, and Navigation Management

let cart = [];
let currentCurrency = 'USD';

const currencyRates = {
    USD: 1,
    EUR: 0.92,
    GBP: 0.79
};

const currencySymbols = {
    USD: '$',
    EUR: '€',
    GBP: '£'
};

// Initialize cart from localStorage
function initCart() {
    try {
        const saved = localStorage.getItem('pawfect_cart');
        cart = saved ? JSON.parse(saved) : [];
        updateCartCount();
    } catch (e) {
        cart = [];
        console.error('Error loading cart:', e);
    }
}

// Save cart to localStorage
function saveCart() {
    try {
        localStorage.setItem('pawfect_cart', JSON.stringify(cart));
        updateCartCount();
    } catch (e) {
        console.error('Error saving cart:', e);
    }
}

// Update cart counter badge
function updateCartCount() {
    const badge = document.getElementById('cartCount');
    if (badge) {
        const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
        badge.textContent = totalItems;
        badge.style.display = totalItems > 0 ? 'flex' : 'none';
    }
}

// Add product to cart
function addToCart(name, price, image) {
    const product = {
        id: Date.now(),
        name: name,
        price: parseFloat(price),
        image: image,
        quantity: 1
    };
    
    const existing = cart.find(item => item.name === name);
    if (existing) {
        existing.quantity++;
    } else {
        cart.push(product);
    }
    
    saveCart();
    showNotification(`${name} added to cart!`, 'success');
}

// Remove item from cart
function removeFromCart(index) {
    const itemName = cart[index].name;
    cart.splice(index, 1);
    saveCart();
    renderCart();
    showNotification(`${itemName} removed from cart`, 'info');
}

// Update item quantity
function updateQuantity(index, change) {
    if (cart[index]) {
        cart[index].quantity += change;
        if (cart[index].quantity <= 0) {
            removeFromCart(index);
        } else {
            saveCart();
            renderCart();
        }
    }
}

// Convert price to current currency
function convertPrice(priceUSD) {
    return (priceUSD * currencyRates[currentCurrency]).toFixed(2);
}

// Get currency symbol
function getCurrencySymbol() {
    return currencySymbols[currentCurrency];
}

// Render cart items
function renderCart() {
    const cartItems = document.getElementById('cartItems');
    const cartTotal = document.getElementById('cartTotal');
    const emptyCart = document.getElementById('emptyCart');
    
    if (!cartItems) return;
    
    if (cart.length === 0) {
        if (emptyCart) emptyCart.style.display = 'block';
        cartItems.innerHTML = '';
        if (cartTotal) cartTotal.textContent = `${getCurrencySymbol()}0.00`;
        return;
    }
    
    if (emptyCart) emptyCart.style.display = 'none';
    
    let total = 0;
    cartItems.innerHTML = cart.map((item, index) => {
        const itemTotal = item.price * item.quantity;
        total += itemTotal;
        return `
            <div class="flex gap-4 pb-4 border-b border-gray-200">
                <img src="${item.image}" alt="${item.name}" class="w-20 h-20 object-cover rounded-lg">
                <div class="flex-1">
                    <h4 class="font-semibold text-dark">${item.name}</h4>
                    <p class="text-primary font-bold">${getCurrencySymbol()}${convertPrice(item.price)}</p>
                    <div class="flex items-center gap-2 mt-2">
                        <button onclick="updateQuantity(${index}, -1)" class="w-8 h-8 bg-gray-200 rounded-full hover:bg-gray-300 transition-colors font-bold">-</button>
                        <span class="w-8 text-center font-semibold">${item.quantity}</span>
                        <button onclick="updateQuantity(${index}, 1)" class="w-8 h-8 bg-gray-200 rounded-full hover:bg-gray-300 transition-colors font-bold">+</button>
                    </div>
                </div>
                <button onclick="removeFromCart(${index})" class="text-gray-400 hover:text-red-500 transition-colors h-fit">
                    <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/>
                    </svg>
                </button>
            </div>
        `;
    }).join('');
    
    if (cartTotal) {
        cartTotal.textContent = `${getCurrencySymbol()}${convertPrice(total)}`;
    }
}

// Toggle cart modal
function toggleCart() {
    const cartModal = document.getElementById('cartModal');
    if (!cartModal) return;
    
    const isVisible = cartModal.classList.contains('translate-x-0');
    
    if (isVisible) {
        cartModal.classList.remove('translate-x-0');
        cartModal.classList.add('translate-x-full');
        document.body.style.overflow = 'auto';
    } else {
        renderCart();
        cartModal.classList.remove('translate-x-full');
        cartModal.classList.add('translate-x-0');
        document.body.style.overflow = 'hidden';
    }
}

// Checkout function
function checkout() {
    if (cart.length === 0) {
        showNotification('Your cart is empty!', 'warning');
        return;
    }
    
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const itemCount = cart.reduce((sum, item) => sum + item.quantity, 0);
    
    showNotification(
        `Order confirmed! ${itemCount} item(s) totaling ${getCurrencySymbol()}${convertPrice(total)}. Thank you for your purchase!`,
        'success',
        5000
    );
    
    cart = [];
    saveCart();
    renderCart();
    toggleCart();
}

// Toggle menu
function toggleMenu() {
    const menu = document.getElementById('mobileMenu');
    const overlay = document.getElementById('menuOverlay');
    
    if (!menu) return;
    
    const isVisible = menu.classList.contains('translate-x-0');
    
    if (isVisible) {
        menu.classList.remove('translate-x-0');
        menu.classList.add('-translate-x-full');
        if (overlay) overlay.classList.add('hidden');
        document.body.style.overflow = 'auto';
    } else {
        menu.classList.remove('-translate-x-full');
        menu.classList.add('translate-x-0');
        if (overlay) overlay.classList.remove('hidden');
        document.body.style.overflow = 'hidden';
    }
}

// Close menu when overlay clicked
function closeMenu() {
    const menu = document.getElementById('mobileMenu');
    const overlay = document.getElementById('menuOverlay');
    
    if (menu) {
        menu.classList.remove('translate-x-0');
        menu.classList.add('-translate-x-full');
    }
    if (overlay) {
        overlay.classList.add('hidden');
    }
    document.body.style.overflow = 'auto';
}

// Search functionality
const searchProducts = [
    { name: "Premium Kibble", price: 45.00, image: "https://images.unsplash.com/photo-1568640347023-a616a30bc3bd?w=400" },
    { name: "Dental Chews", price: 22.00, image: "https://images.unsplash.com/photo-1589924691995-400dc9ecc119?w=400" },
    { name: "Organic Treats", price: 18.00, image: "https://images.unsplash.com/photo-1615751072497-5f5169febe17?w=400" },
    { name: "Chew Toy Set", price: 28.00, image: "https://images.unsplash.com/photo-1576201836106-db1758fd1c97?w=400" },
    { name: "Rope Ball", price: 15.00, image: "https://images.unsplash.com/photo-1535930891776-0c2dfb7fda1a?w=400" },
    { name: "Squeaky Plush", price: 12.00, image: "https://images.unsplash.com/photo-1591769225440-811ad7d6eab3?w=400" },
    { name: "Leather Collar", price: 65.00, image: "https://images.unsplash.com/photo-1601758228041-f3b2795255f1?w=400" },
    { name: "Rope Leash", price: 35.00, image: "https://images.unsplash.com/photo-1597633425046-08f5110420b5?w=400" },
    { name: "Orthopedic Bed", price: 120.00, image: "https://images.unsplash.com/photo-1541364983171-a8ba01e95cfc?w=400" },
    { name: "Grooming Kit", price: 55.00, image: "https://images.unsplash.com/photo-1530281700549-e82e7bf110d6?w=400" },
    { name: "Natural Shampoo", price: 16.00, image: "https://images.unsplash.com/photo-1581888227599-779811939961?w=400" },
    { name: "Nail Clippers", price: 19.00, image: "https://images.unsplash.com/photo-1600804340584-c7db2eacf0bf?w=400" }
];

function toggleSearch() {
    const searchModal = document.getElementById('searchModal');
    const searchInput = document.getElementById('searchInput');
    
    if (!searchModal) return;
    
    const isVisible = !searchModal.classList.contains('hidden');
    
    if (isVisible) {
        searchModal.classList.add('hidden');
        document.body.style.overflow = 'auto';
    } else {
        searchModal.classList.remove('hidden');
        if (searchInput) {
            setTimeout(() => searchInput.focus(), 100);
        }
        performSearch('');
        document.body.style.overflow = 'hidden';
    }
}

function performSearch(query) {
    const resultsContainer = document.getElementById('searchResults');
    if (!resultsContainer) return;
    
    const filteredProducts = query.trim() === '' 
        ? searchProducts 
        : searchProducts.filter(p => p.name.toLowerCase().includes(query.toLowerCase()));
    
    if (filteredProducts.length === 0) {
        resultsContainer.innerHTML = '<p class="text-center text-gray-500 py-8">No products found</p>';
        return;
    }
    
    resultsContainer.innerHTML = filteredProducts.map(product => `
        <div class="flex gap-4 p-4 hover:bg-gray-50 rounded-lg transition-colors">
            <img src="${product.image}" alt="${product.name}" class="w-20 h-20 object-cover rounded-lg">
            <div class="flex-1">
                <h4 class="font-semibold text-dark">${product.name}</h4>
                <p class="text-primary font-bold">${getCurrencySymbol()}${convertPrice(product.price)}</p>
            </div>
            <button onclick="addToCartFromSearch('${product.name}', ${product.price}, '${product.image}')" 
                    class="bg-primary text-white px-4 py-2 rounded-lg hover:bg-primaryHover transition-colors h-fit">
                Add
            </button>
        </div>
    `).join('');
}

function addToCartFromSearch(name, price, image) {
    addToCart(name, price, image);
}

// Currency change
function changeCurrency(currency) {
    currentCurrency = currency;
    
    // Update all currency displays
    document.querySelectorAll('[data-price]').forEach(el => {
        const priceUSD = parseFloat(el.dataset.price);
        el.textContent = `${getCurrencySymbol()}${convertPrice(priceUSD)}`;
    });
    
    // Update currency selector text
    const currencyText = document.getElementById('currencyText');
    if (currencyText) {
        currencyText.textContent = currency;
    }
    
    // Re-render cart with new currency
    renderCart();
    
    showNotification(`Currency changed to ${currency}`, 'success');
}

// Notification system
function showNotification(message, type = 'success', duration = 3000) {
    const notification = document.createElement('div');
    
    const icons = {
        success: '✓',
        error: '✕',
        warning: '⚠',
        info: 'ℹ'
    };
    
    const colors = {
        success: 'bg-green-500',
        error: 'bg-red-500',
        warning: 'bg-yellow-500',
        info: 'bg-blue-500'
    };
    
    notification.className = `fixed top-24 right-5 ${colors[type]} text-white px-6 py-3 rounded-lg shadow-lg z-[9999] font-medium flex items-center gap-2 transition-all duration-300`;
    notification.innerHTML = `
        <span class="text-xl">${icons[type]}</span>
        <span>${message}</span>
    `;
    
    document.body.appendChild(notification);
    
    // Animate in
    setTimeout(() => {
        notification.style.opacity = '1';
        notification.style.transform = 'translateX(0)';
    }, 10);
    
    // Remove after duration
    setTimeout(() => {
        notification.style.opacity = '0';
        notification.style.transform = 'translateX(100%)';
        setTimeout(() => notification.remove(), 300);
    }, duration);
}

// Newsletter subscription
function subscribeNewsletter(email) {
    if (!email || !email.includes('@')) {
        showNotification('Please enter a valid email address', 'warning');
        return;
    }
    
    showNotification(`Thank you for subscribing! Welcome to Pawfect newsletter.`, 'success');
    
    // Clear the input
    const emailInput = document.getElementById('newsletterEmail');
    if (emailInput) {
        emailInput.value = '';
    }
}

// Initialize when DOM is ready
document.addEventListener('DOMContentLoaded', function() {
    initCart();
    
    // Add to cart buttons on homepage
    document.querySelectorAll('.add-to-cart-btn').forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.preventDefault();
            const name = this.dataset.name;
            const price = this.dataset.price;
            const image = this.dataset.image;
            addToCart(name, price, image);
        });
    });
    
    // Search input listener
    const searchInput = document.getElementById('searchInput');
    if (searchInput) {
        searchInput.addEventListener('input', (e) => {
            performSearch(e.target.value);
        });
    }
    
    // Newsletter form
    const newsletterForm = document.getElementById('newsletterForm');
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const email = document.getElementById('newsletterEmail').value;
            subscribeNewsletter(email);
        });
    }
    
    // Close modals on overlay click
    const searchModal = document.getElementById('searchModal');
    if (searchModal) {
        searchModal.addEventListener('click', function(e) {
            if (e.target === this) {
                toggleSearch();
            }
        });
    }
    
    const cartModal = document.getElementById('cartModal');
    if (cartModal) {
        const cartOverlay = cartModal.previousElementSibling;
        if (cartOverlay && cartOverlay.id === 'cartOverlay') {
            cartOverlay.addEventListener('click', toggleCart);
        }
    }
});
