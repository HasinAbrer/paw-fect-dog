const allProducts = [
    { id: 1, name: "Premium Kibble", category: "food", price: 45.00, image: "https://images.unsplash.com/photo-1568640347023-a616a30bc3bd?w=400&h=600&fit=crop" },
    { id: 2, name: "Dental Chews", category: "food", price: 22.00, image: "https://images.unsplash.com/photo-1589924691995-400dc9ecc119?w=400&h=600&fit=crop" },
    { id: 3, name: "Organic Treats", category: "food", price: 18.00, image: "https://images.unsplash.com/photo-1615751072497-5f5169febe17?w=400&h=600&fit=crop" },
    { id: 4, name: "Chew Toy Set", category: "toys", price: 28.00, image: "https://images.unsplash.com/photo-1576201836106-db1758fd1c97?w=400&h=600&fit=crop" },
    { id: 5, name: "Rope Ball", category: "toys", price: 15.00, image: "https://images.unsplash.com/photo-1535930891776-0c2dfb7fda1a?w=400&h=600&fit=crop" },
    { id: 6, name: "Squeaky Plush", category: "toys", price: 12.00, image: "https://images.unsplash.com/photo-1591769225440-811ad7d6eab3?w=400&h=600&fit=crop" },
    { id: 7, name: "Leather Collar", category: "accessories", price: 65.00, image: "https://images.unsplash.com/photo-1601758228041-f3b2795255f1?w=400&h=600&fit=crop" },
    { id: 8, name: "Rope Leash", category: "accessories", price: 35.00, image: "https://images.unsplash.com/photo-1597633425046-08f5110420b5?w=400&h=600&fit=crop" },
    { id: 9, name: "Dog Carrier", category: "accessories", price: 85.00, image: "https://images.unsplash.com/photo-1601758177266-bc599de87707?w=400&h=600&fit=crop" },
    { id: 10, name: "Ceramic Bowl", category: "accessories", price: 25.00, image: "https://images.unsplash.com/photo-1583337130417-3346a1be7dee?w=400&h=600&fit=crop" },
    { id: 11, name: "Orthopedic Bed", category: "accessories", price: 120.00, image: "https://images.unsplash.com/photo-1541364983171-a8ba01e95cfc?w=400&h=600&fit=crop" },
    { id: 12, name: "Winter Sweater", category: "accessories", price: 40.00, image: "https://images.unsplash.com/photo-1598133894008-61f7fdb8cc3a?w=400&h=600&fit=crop" },
];

let currentFilter = 'all';

function renderProducts(filter = 'all') {
    const grid = document.getElementById('shopGrid');
    const filtered = filter === 'all' ? allProducts : allProducts.filter(p => p.category === filter);
    
    grid.innerHTML = filtered.map(product => `
        <div class="bg-white rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition-all">
            <img src="${product.image}" alt="${product.name}" class="w-full h-64 object-cover">
            <div class="p-5">
                <h3 class="font-semibold text-lg mb-2">${product.name}</h3>
                <p class="text-primary font-bold text-xl mb-4">$${product.price.toFixed(2)}</p>
                <button class="add-to-cart w-full bg-primary text-white py-2 rounded hover:bg-[#FF4500] transition" 
                        data-id="${product.id}" data-name="${product.name}" data-price="${product.price}" data-image="${product.image}">
                    Add to Cart
                </button>
            </div>
        </div>
    `).join('');

    document.querySelectorAll('.add-to-cart').forEach(btn => {
        btn.addEventListener('click', addToCart);
    });
}

function addToCart(e) {
    const btn = e.target;
    const product = {
        id: parseInt(btn.dataset.id),
        name: btn.dataset.name,
        price: parseFloat(btn.dataset.price),
        image: btn.dataset.image,
        quantity: 1
    };

    let cart = JSON.parse(localStorage.getItem('pawfect_cart')) || [];
    const existing = cart.find(item => item.id === product.id);
    
    if (existing) {
        existing.quantity++;
    } else {
        cart.push(product);
    }
    
    localStorage.setItem('pawfect_cart', JSON.stringify(cart));
    
    // Show success message
    const msg = document.createElement('div');
    msg.className = 'fixed top-24 right-5 bg-green-500 text-white px-6 py-3 rounded-lg shadow-lg z-[9999] font-semibold flex items-center gap-2';
    msg.innerHTML = `
        <span class="text-xl">✓</span>
        <span>${product.name} added to cart!</span>
    `;
    document.body.appendChild(msg);
    
    setTimeout(() => {
        msg.style.opacity = '0';
        msg.style.transition = 'opacity 0.3s';
        setTimeout(() => msg.remove(), 300);
    }, 2500);
}

document.addEventListener('DOMContentLoaded', () => {
    renderProducts();

    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('.filter-btn').forEach(b => {
                b.classList.remove('active', 'bg-primary', 'text-white');
                b.classList.add('border-gray-300');
            });
            btn.classList.add('active', 'bg-primary', 'text-white', 'border-primary');
            btn.classList.remove('border-gray-300');
            
            const category = btn.dataset.category;
            renderProducts(category);
        });
    });
});
