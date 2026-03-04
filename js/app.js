// Global app logic for client side features

function addToCart(productId, quantity = 1, size = 'M') {
    const cart = window.db.getCart();
    const existingItem = cart.find(item => item.productId === productId && item.size === size);

    if (existingItem) {
        existingItem.quantity += quantity;
    } else {
        cart.push({ productId, quantity, size });
    }

    window.db.saveCart(cart);
    updateCartBadge();
    showToast('Añadido a la bolsa');
}

function removeFromCart(productId, size) {
    let cart = window.db.getCart();
    cart = cart.filter(item => !(item.productId === productId && item.size === size));
    window.db.saveCart(cart);

    // Dispatch event to re-render cart
    document.dispatchEvent(new Event('cartUpdated'));
}

function updateCartItemQuantity(productId, size, change) {
    const cart = window.db.getCart();
    const item = cart.find(item => item.productId === productId && item.size === size);

    if (item) {
        item.quantity += change;
        if (item.quantity <= 0) {
            removeFromCart(productId, size);
        } else {
            window.db.saveCart(cart);
            document.dispatchEvent(new Event('cartUpdated'));
        }
    }
}

function updateCartBadge() {
    const badge = document.getElementById('cart-badge');
    if (badge) {
        const cart = window.db.getCart();
        const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);

        if (totalItems > 0) {
            badge.textContent = totalItems;
            badge.style.display = 'flex';
        } else {
            badge.style.display = 'none';
        }
    }
}

function calculateCartTotal(cart) {
    return cart.reduce((total, item) => {
        const product = window.db.getProductById(item.productId);
        if (product) {
            return total + (product.price * item.quantity);
        }
        return total;
    }, 0);
}

// Simple toast notification system
function showToast(message) {
    const toast = document.createElement('div');
    toast.className = 'fixed top-20 left-1/2 -translate-x-1/2 bg-slate-900 text-white px-4 py-2 rounded-full text-xs font-bold z-50 shadow-xl transition-all opacity-0 translate-y-2';
    toast.textContent = message;

    document.body.appendChild(toast);

    // Animate in
    requestAnimationFrame(() => {
        toast.classList.remove('opacity-0', 'translate-y-2');
    });

    // Animate out and remove
    setTimeout(() => {
        toast.classList.add('opacity-0', '-translate-y-2');
        setTimeout(() => toast.remove(), 300);
    }, 2000);
}

// Initialize things on load
document.addEventListener('DOMContentLoaded', () => {
    updateCartBadge();
});

window.app = {
    addToCart,
    removeFromCart,
    updateCartItemQuantity,
    updateCartBadge,
    calculateCartTotal,
    showToast
};