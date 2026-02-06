// Category pages cart functionality
let cart = [];

function initCart() {
    try {
        const saved = localStorage.getItem('pawfect_cart');
        cart = saved ? JSON.parse(saved) : [];
    } catch (e) {
        cart = [];
    }
}

function saveCart() {
    localStorage.setItem('pawfect_cart', JSON.stringify(cart));
}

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
    
    // Show success message
    const msg = document.createElement('div');
    msg.className = 'fixed top-24 right-5 bg-green-500 text-white px-6 py-3 rounded-lg shadow-lg z-[9999] font-semibold flex items-center gap-2';
    msg.innerHTML = `
        <span class="text-xl">✓</span>
        <span>${name} added to cart!</span>
    `;
    document.body.appendChild(msg);
    
    setTimeout(() => {
        msg.style.opacity = '0';
        msg.style.transition = 'opacity 0.3s';
        setTimeout(() => msg.remove(), 300);
    }, 2500);
}

document.addEventListener('DOMContentLoaded', function() {
    initCart();
    
    document.querySelectorAll('.add-to-cart-btn').forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.preventDefault();
            const name = this.dataset.name;
            const price = this.dataset.price;
            const image = this.dataset.image;
            addToCart(name, price, image);
        });
    });
});
