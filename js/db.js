const DEFAULT_PRODUCTS = [
    {
        id: "LNC-001",
        name: "Conjunto Encaje 'Ethereal'",
        description: "Una pieza maestra de nuestra colección de vanguardia, confeccionada con la seda más fina para una silueta etérea.",
        price: 54.99,
        category: "Conjuntos",
        color: "Rosa Pastel",
        stock: 12,
        image: "https://lh3.googleusercontent.com/aida-public/AB6AXuD4cKLFk2KPRE7rIXm_YMjJ0fKCvTAq_FjoQn8cTfhW0TxcSz5bAVLNgWnxARbStXPhKAmE7XGojn1LEFmOhy8h-4-lHY4FAyVtHxTukG6TVL8i9WHGrk4cVqYBeKIN8hPnghdC4U86oT32xtE_uI0cpWfQlf8ChWw2lysuaSMz0jj-kUfU9GDOto87BIpBKwHxu4-uDUhv3PpCl-yEFDR3QnSul5PxEm7fyB-X9X0tObg1xMO4noukicJoAqQ0SZnjAJzBlKDOlA"
    },
    {
        id: "LNC-042",
        name: "Body Seda 'Passion'",
        description: "Body de seda roja elegante minimalista",
        price: 72.00,
        category: "Bodys",
        color: "Rojo Carmesí",
        stock: 2,
        image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAedzLk8uag0YAfcU2afGjI-sW7x6Yl7Olx5rGNK7O5SbLli2U3V12tcQzakPqb4k2xhSaN0c05ywzVE10F6W8vQjFSUVR0wpyYT3LEqwyTkwPKN5R-_3HvxUHPD-_WJorclKTR5PVnlDUaG0rHuzqkkmIog6huRMvcpsmWKoO-bZnlskw8amxne4AWukIUBPDLxGcIv7PfZFdEApkYHoFMgArB0iw4BeGCMdb57azdyPmpGyQfdPSE7WFsmn-gnavwfsme9hFS4A"
    },
    {
        id: "LNC-015",
        name: "Bralette 'Midnight'",
        description: "Bralette negro minimalista sobre fondo blanco",
        price: 38.50,
        category: "Seda",
        color: "Negro Carbón",
        stock: 0,
        image: "https://lh3.googleusercontent.com/aida-public/AB6AXuChtAWWeVmyrqgvJbhDGftryUNWTlUKQh9y9p4QqFA-GxwX0iqwXutVFFzUjmliGlo8dK87Esg_WpAskeRtic9UtgGXlYJvB5IZ9y2VVxHVYT2Or836YQLkEHjOr_TB8Xf7fmH20YcbSnhJ6esWnngOmjXSYa5Axje3eKcV1ayemT8vUHM5UxzUD0WRdvVyR7zoTYq2XrNu6SwKM2cACx_6BCdyoFI8zfSjF0H9FeDQTOBTX2MdrMo-OcpKxzVlBKCSL0ZWK1FRhw"
    },
    {
        id: "LNC-098",
        name: "Pijama Satin 'Pure'",
        description: "Pijama de seda blanca de lujo",
        price: 89.90,
        category: "Seda",
        color: "Blanco Marfil",
        stock: 8,
        image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBU3AA-VpslwyCq3WF_bMT7RU1x1VneQFg3GZqpDVhF1pur9XUCF8e4Kx-XqP52dJIG8i8BfYll2c8i-rXFgqSp0SkX7KO21QRD8vdPLO9SS7l0pY3G2vSpS2yJAkwfYdCtTUAyQpNC7Np8PkNEUJ7fh7r4cg_A1VoeoMFV4ERwK6bOky5a5Paahqk9g__m8b3ydoPTb1nSd40VRPYEJo4Wqc7iWw9JmwVL4PZy07-Rm6YjIxlq4J64EVrIG0222rlPCXR_pWSw2w"
    },
    {
        id: "LNC-005",
        name: "Conjunto Seda Carmesí",
        description: "Conjunto de seda carmesí elegante",
        price: 149.00,
        category: "Conjuntos",
        color: "Carmesí",
        stock: 5,
        image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAoa5VtlyX4lWEdPoXnl2MVdGYAcLVsZURSTBS5g13HC0KbpzurwmXO9FzPOh5ns7DErBRLuL4l5MbtoBGjoX1fThN3jB9nqhCc-6NWs2qBMbUUEq8SOLFj7bXYbG6MI2gwvPT0fE2n3RSTdCP5PklL8A4MW-vIawHWXbKHuwItlHO_c89slxoO4DJLHQtEwsxcqo8hwTD2PgJq5xrap2dcJw1G84lWkpFaE359SxAyEZNAbNd1rLDnEhuyUhhZIm3jlbTQsNgwLg"
    },
    {
        id: "LNC-006",
        name: "Body Encaje Rosa",
        description: "Detalle de body de encaje rosa artesanal",
        price: 185.00,
        category: "Bodys",
        color: "Rosa",
        stock: 3,
        image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAXhVIj1q2uprg5Mv_GWmw5I_DG8cDPaWKxCPXBmQKmmoo1wYkYbRF7synEcqPiQMT3eHb0m6YvNyG_zV7Ql6WQ4K07NWx2XKnp6T1tfimnXa1a5MOuy5PB-XRZ3dydWj-XYx27TxaYeV0iIi_5HIfREav7URW5coVanOsb8yCcevmSOkLmwh23g0T9kSZ7WKi7YPqzeBjn7b_0eemWXCeChS8ai0c8ljPr63M4f9PU5F0TjbJZMhowSMxBUCgucf8NWhBoRHg8OA"
    }
];

const DEFAULT_ORDERS = [
    {
        id: "REF-8821",
        customerName: "Elena Rodriguez",
        status: "Link Generado",
        date: "12 Oct, 14:30",
        total: 125.00,
        items: [
            { productId: "LNC-001", quantity: 1, size: "S" }
        ]
    },
    {
        id: "REF-8819",
        customerName: "Sofia Martí",
        status: "Confirmado",
        date: "12 Oct, 11:15",
        total: 240.50,
        items: [
             { productId: "LNC-005", quantity: 1, size: "M" }
        ]
    }
];

function initDB() {
    if (!localStorage.getItem('viciosas_products')) {
        localStorage.setItem('viciosas_products', JSON.stringify(DEFAULT_PRODUCTS));
    }
    if (!localStorage.getItem('viciosas_orders')) {
        localStorage.setItem('viciosas_orders', JSON.stringify(DEFAULT_ORDERS));
    }
    if (!localStorage.getItem('viciosas_cart')) {
        localStorage.setItem('viciosas_cart', JSON.stringify([]));
    }
    if (!localStorage.getItem('viciosas_admin_cart')) {
        localStorage.setItem('viciosas_admin_cart', JSON.stringify([]));
    }
}

function getProducts() {
    return JSON.parse(localStorage.getItem('viciosas_products') || '[]');
}

function getProductById(id) {
    const products = getProducts();
    return products.find(p => p.id === id);
}

function saveProducts(products) {
    localStorage.setItem('viciosas_products', JSON.stringify(products));
}

function getOrders() {
    return JSON.parse(localStorage.getItem('viciosas_orders') || '[]');
}

function getOrderById(id) {
    const orders = getOrders();
    return orders.find(o => o.id === id);
}

function saveOrders(orders) {
    localStorage.setItem('viciosas_orders', JSON.stringify(orders));
}

function getCart() {
    return JSON.parse(localStorage.getItem('viciosas_cart') || '[]');
}

function saveCart(cart) {
    localStorage.setItem('viciosas_cart', JSON.stringify(cart));
}

function getAdminCart() {
     return JSON.parse(localStorage.getItem('viciosas_admin_cart') || '[]');
}

function saveAdminCart(cart) {
     localStorage.setItem('viciosas_admin_cart', JSON.stringify(cart));
}

// Format currency
function formatMoney(amount) {
    return new Intl.NumberFormat('es-ES', { style: 'currency', currency: 'EUR' }).format(amount);
}

// Generate unique ID
function generateId(prefix = 'REF') {
    return prefix + '-' + Math.random().toString(36).substr(2, 4).toUpperCase();
}

// Initialize on load
initDB();

window.db = {
    getProducts,
    getProductById,
    saveProducts,
    getOrders,
    getOrderById,
    saveOrders,
    getCart,
    saveCart,
    getAdminCart,
    saveAdminCart,
    formatMoney,
    generateId
};
