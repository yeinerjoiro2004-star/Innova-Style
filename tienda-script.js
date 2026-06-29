// Base de datos de productos
const products = [
    // iPhone (3)
    { id: 1, name: 'iPhone 15 Pro', category: 'iphone', price: 999, description: 'Última generación con A17 Pro', image: 'imagenes/iphone-15-pro.jpg' },
    { id: 2, name: 'iPhone 15', category: 'iphone', price: 799, description: 'Diseño elegante y potente', image: 'imagenes/iphone-15.jpg' },
    { id: 3, name: 'iPhone 14', category: 'iphone', price: 699, description: 'Rendimiento excepcional', image: 'imagenes/iphone-14.jpg' },

    // Smartwatch (3)
    { id: 4, name: 'Smartwatch Ultra', category: 'smartwatch', price: 399, description: 'La mejor tecnología en tu muñeca', image: 'imagenes/smartwatch-ultra.jpg' },
    { id: 5, name: 'Smartwatch Series 9', category: 'smartwatch', price: 329, description: 'Conectividad completa', image: 'imagenes/smartwatch-series9.jpg' },
    { id: 6, name: 'Smartwatch SE', category: 'smartwatch', price: 249, description: 'Accesible y funcional', image: 'imagenes/smartwatch-se.jpg' },

    // Audífonos (3)
    { id: 7, name: 'Auriculares PRO 90', category: 'audifonos', price: 349, description: 'Sonido envolvente de alta fidelidad', image: 'imagenes/auriculares-pro90.jpg' },
    { id: 8, name: 'Auriculares PRO 80', category: 'audifonos', price: 299, description: 'Pantalla digital LED integrada', image: 'imagenes/auriculares-pro80.jpg' },
    { id: 9, name: 'REALFIT 3', category: 'audifonos', price: 199, description: 'Sonido potente en tamaño compacto', image: 'imagenes/realfit3.jpg' },

    // Televisores (3)
    { id: 10, name: 'TV 55 QLED', category: 'televisores', price: 699, description: 'Imagen cristalina 4K', image: 'imagenes/tv-55-qled.jpg' },
    { id: 11, name: 'TV 65 OLED', category: 'televisores', price: 999, description: 'Tecnología OLED premium', image: 'imagenes/tv-65-oled.jpg' },
    { id: 12, name: 'TV 43 FHD', category: 'televisores', price: 299, description: 'Compacto y económico', image: 'imagenes/tv-43-fhd.jpg' },

    // Parlantes (3)
    { id: 13, name: 'Parlante Bluetooth Pro', category: 'parlantes', price: 199, description: 'Sonido portátil de calidad', image: 'imagenes/parlante-bluetooth-pro.jpg' },
    { id: 14, name: 'Parlante Mini', category: 'parlantes', price: 79, description: 'Compacto y potente', image: 'imagenes/parlante-mini.jpg' },
    { id: 15, name: 'Parlante Studio', category: 'parlantes', price: 299, description: 'Profesional y versátil', image: 'imagenes/parlante-studio.jpg' },

    // Belleza (3)
    { id: 16, name: 'Espejo LED', category: 'belleza', price: 89, description: 'Iluminación perfecta con control', image: 'imagenes/espejo-led.jpg' },
    { id: 17, name: 'Plancha Cabello', category: 'belleza', price: 129, description: 'Cerámica avanzada y rápida', image: 'imagenes/plancha-cabello.jpg' },
    { id: 18, name: 'Secador Profesional', category: 'belleza', price: 149, description: 'Potente y silencioso', image: 'imagenes/secador-profesional.jpg' },

    // Aros de Luz (3)
    { id: 19, name: 'Aro Luz 18"', category: 'aros', price: 149, description: 'Luz anular profesional grande', image: 'imagenes/aro-luz-18.jpg' },
    { id: 20, name: 'Aro Luz 14"', category: 'aros', price: 99, description: 'Portátil y versátil', image: 'imagenes/aro-luz-14.jpg' },
    { id: 21, name: 'Aro Luz 10"', category: 'aros', price: 59, description: 'Compacto perfecto para fotos', image: 'imagenes/aro-luz-10.jpg' },

    // Accesorios (3)
    { id: 22, name: 'Cable USB Tipo-C', category: 'accesorios', price: 19, description: 'Carga rápida de calidad', image: 'imagenes/cable-usb-tipo-c.jpg' },
    { id: 23, name: 'PowerBank 20000', category: 'accesorios', price: 49, description: 'Batería portátil de larga duración', image: 'imagenes/powerbank-20000.jpg' },
    { id: 24, name: 'Funda Protectora', category: 'accesorios', price: 29, description: 'Protección premium y elegante', image: 'imagenes/funda-protectora.jpg' }
];

// Carrito de compras
let cart = [];

// Renderizar productos
function renderProducts(filter = 'todos') {
    const grid = document.getElementById('products-grid');
    grid.innerHTML = '';

    const filtered = filter === 'todos' ? products : products.filter(p => p.category === filter);

    filtered.forEach(product => {
        const card = document.createElement('div');
        card.className = 'product-card';
        card.innerHTML = `
            <div class="product-image">
                <img src="${product.image}" alt="${product.name}" onerror="this.parentElement.textContent='📦'">
            </div>
            <div class="product-info">
                <div class="product-category">${getCategory(product.category)}</div>
                <div class="product-name">${product.name}</div>
                <div class="product-price">$${product.price}</div>
                <div class="product-description">${product.description}</div>
                <button class="add-to-cart-btn" onclick="addToCart(${product.id})">Agregar al Carrito</button>
            </div>
        `;
        grid.appendChild(card);
    });
}

// Obtener emoji de categoría
function getCategory(cat) {
    const categories = {
        'iphone': '📱 iPhone',
        'smartwatch': '⌚ Smartwatch',
        'audifonos': '🎧 Audífonos',
        'televisores': '📺 Televisores',
        'parlantes': '🔊 Parlantes',
        'belleza': '💄 Belleza',
        'aros': '💡 Aros de Luz',
        'accesorios': '🎒 Accesorios'
    };
    return categories[cat] || cat;
}

// Agregar al carrito
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    const existingItem = cart.find(item => item.id === productId);

    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({ ...product, quantity: 1 });
    }

    updateCart();
    showNotification(`${product.name} agregado al carrito`);
}

// Actualizar carrito
function updateCart() {
    const count = cart.reduce((sum, item) => sum + item.quantity, 0);
    document.getElementById('cart-count').textContent = count;
    renderCartItems();
}

// Renderizar items del carrito
function renderCartItems() {
    const cartItems = document.getElementById('cart-items');
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

    if (cart.length === 0) {
        cartItems.innerHTML = '<p class="empty-cart">Tu carrito está vacío</p>';
    } else {
        cartItems.innerHTML = cart.map(item => `
            <div class="cart-item">
                <div>
                    <div class="cart-item-name">${item.name}</div>
                    <small>Cantidad: ${item.quantity}</small>
                </div>
                <div>
                    <div class="cart-item-price">$${item.price * item.quantity}</div>
                    <button style="background:none; border:none; color:#ff006e; cursor:pointer;" onclick="removeFromCart(${item.id})">✕</button>
                </div>
            </div>
        `).join('');
    }

    document.getElementById('cart-total').textContent = total.toFixed(2);
}

// Eliminar del carrito
function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    updateCart();
}

// Mostrar notificación
function showNotification(message) {
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: linear-gradient(135deg, #00d9ff, #ff006e);
        color: white;
        padding: 15px 25px;
        border-radius: 8px;
        z-index: 3000;
        animation: slideInRight 0.3s ease-out;
        box-shadow: 0 0 20px rgba(0, 217, 255, 0.5);
    `;
    notification.textContent = message;
    document.body.appendChild(notification);

    setTimeout(() => notification.remove(), 3000);
}

// Event listeners para filtros
document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        renderProducts(btn.dataset.category);
    });
});

// Carrito modal
const cartModal = document.getElementById('cart-modal');
const cartIcon = document.querySelector('.cart-icon');
const closeCart = document.querySelector('.close-cart');

cartIcon.addEventListener('click', () => {
    cartModal.classList.add('active');
});

closeCart.addEventListener('click', () => {
    cartModal.classList.remove('active');
});

cartModal.addEventListener('click', (e) => {
    if (e.target === cartModal) {
        cartModal.classList.remove('active');
    }
});

// Inicializar
document.addEventListener('DOMContentLoaded', () => {
    renderProducts();
});

// Agregar estilos para animación
const style = document.createElement('style');
style.textContent = `
    @keyframes slideInRight {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
`;
document.head.appendChild(style);
