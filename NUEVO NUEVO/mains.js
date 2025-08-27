// Importa funciones de los módulos
import { getProducts, getProductsByCategory } from './api.js';
import { 
    displayProducts, showLoading, displayCart, updateCartCount, 
    showNotification, setAddToCartHandler, setUpdateQuantityHandler, 
    setRemoveFromCartHandler, displayProductDetail, 
    setViewDetailsHandler, setAddToCartDetailHandler 
} from './ui.js';
import { addToCart, updateQuantity, removeFromCart, clearCart, getCart } from './cart.js';

// Variables globales para almacenar productos
let allProducts = []; // Todos los productos obtenidos de la API
let filteredProducts = []; // Productos después de aplicar filtros

// Inicializar la aplicación cuando el DOM esté completamente cargado
document.addEventListener('DOMContentLoaded', async () => {
    await loadProducts(); // Carga los productos
    setupEventListeners(); // Configura los event listeners
    updateCartCount(); // Actualiza el contador del carrito
    
    // Configurar handlers (callbacks) para las interacciones de UI
    setAddToCartHandler(handleAddToCart);
    setUpdateQuantityHandler(handleUpdateQuantity);
    setRemoveFromCartHandler(handleRemoveFromCart);
    setViewDetailsHandler(handleViewDetails);
    setAddToCartDetailHandler(handleAddToCartDetail);
});

// Cargar productos desde la API
async function loadProducts() {
    showLoading(true); // Muestra el indicador de carga
    try {
        allProducts = await getProducts(); // Obtiene todos los productos
        filteredProducts = [...allProducts]; // Copia para filtrar
        displayProducts(filteredProducts); // Muestra los productos
    } catch (error) {
        showNotification('Error al cargar los productos', 'error');
        console.error('Error:', error);
    } finally {
        showLoading(false); // Oculta el indicador de carga
    }
}

// Configurar event listeners para los elementos de la interfaz
function setupEventListeners() {
    // Búsqueda
    document.getElementById('search-btn').addEventListener('click', filterProducts); 
    document.getElementById('search-input').addEventListener('input', filterProducts);
    
    // Filtros
    document.getElementById('category-filter').addEventListener('change', filterProducts);
    document.getElementById('price-filter').addEventListener('input', function() {
        document.getElementById('price-value').textContent = this.value;
        filterProducts();
    });
    document.getElementById('sort-by').addEventListener('change', filterProducts);
    
    // Limpiar filtros
    document.getElementById('clear-filters').addEventListener('click', clearFilters);
    
    // Carrito
    document.getElementById('cart-btn').addEventListener('click', openCart);
    document.getElementById('close-cart').addEventListener('click', closeCart);
    document.getElementById('clear-cart').addEventListener('click', handleClearCart);
    document.getElementById('checkout').addEventListener('click', handleCheckout);
    
    // Modal de producto
    document.getElementById('close-product-modal').addEventListener('click', closeProductModal);

    // Modal de éxito (post-compra)
    const closeSuccess = document.getElementById('close-success');
    if (closeSuccess) {
        closeSuccess.addEventListener('click', () => {
            document.getElementById('success-modal').style.display = 'none';
        });
    }
    
    // Cerrar modales al hacer clic fuera de ellos
    window.addEventListener('click', (e) => {
        if (e.target.id === 'cart-modal') {
            closeCart();
        }
        if (e.target.id === 'product-modal') {
            closeProductModal();
        }
        if (e.target.id === 'success-modal') {
            document.getElementById('success-modal').style.display = 'none';
        }
    });
}

// Filtrar productos según los criterios seleccionados
function filterProducts() {
    const searchTerm = document.getElementById('search-input').value.toLowerCase();
    const category = document.getElementById('category-filter').value;
    const maxPrice = parseFloat(document.getElementById('price-filter').value);
    const sortBy = document.getElementById('sort-by').value;
    
    // Aplica los filtros
    filteredProducts = allProducts.filter(product => {
        const matchesSearch = product.title.toLowerCase().includes(searchTerm) ||
                             product.description.toLowerCase().includes(searchTerm);
        const matchesCategory = category === 'all' || product.category === category;
        const matchesPrice = product.price <= maxPrice;
        
        return matchesSearch && matchesCategory && matchesPrice;
    });
    
    // Ordena los productos según el criterio seleccionado
    sortProducts(sortBy);
    
    // Muestra los productos filtrados y ordenados
    displayProducts(filteredProducts);
}

// Ordenar productos según el criterio seleccionado
function sortProducts(sortBy) {
    switch (sortBy) {
        case 'price-asc':
            filteredProducts.sort((a, b) => a.price - b.price); // Precio ascendente
            break;
        case 'price-desc':
            filteredProducts.sort((a, b) => b.price - a.price); // Precio descendente
            break;
        case 'name-asc':
            filteredProducts.sort((a, b) => a.title.localeCompare(b.title)); // Nombre A-Z
            break;
        case 'name-desc':
            filteredProducts.sort((a, b) => b.title.localeCompare(a.title)); // Nombre Z-A
            break;
    }
}

// Limpiar todos los filtros
function clearFilters() {
    document.getElementById('search-input').value = '';
    document.getElementById('category-filter').value = 'all';
    document.getElementById('price-filter').value = 1000;
    document.getElementById('price-value').textContent = '1000';
    document.getElementById('sort-by').value = 'default';
    
    filterProducts(); // Vuelve a aplicar filtros (que ahora están limpios)
}

// Handlers del carrito

// Agregar producto al carrito
function handleAddToCart(productId, products) {
    const product = products.find(p => p.id === productId);
    if (product) {
        addToCart(product);
        updateCartCount();
        showNotification(`${product.title} agregado al carrito`);
    }
}

// Actualizar cantidad de un producto en el carrito
function handleUpdateQuantity(productId, action) {
    const item = getCart().find(item => item.id === productId);
    if (item) {
        const newQuantity = action === 'increase' ? item.quantity + 1 : item.quantity - 1;
        if (newQuantity > 0) {
            updateQuantity(productId, newQuantity);
            displayCart();
            updateCartCount();
        }
    }
}

// Eliminar producto del carrito
function handleRemoveFromCart(productId) {
    const item = getCart().find(item => item.id === productId);
    if (item) {
        removeFromCart(productId);
        displayCart();
        updateCartCount();
        showNotification('Producto eliminado del carrito');
    }
}

// Vaciar todo el carrito
function handleClearCart() {
    if (confirm('¿Estás seguro de vaciar el carrito?')) {
        clearCart();
        displayCart();
        updateCartCount();
        showNotification('Carrito vaciado');
    }
}

// Procesar compra (checkout)
function handleCheckout() {
    if (getCart().length === 0) {
        showNotification('El carrito está vacío', 'error');
        return;
    }
    
    // Mostrar modal de éxito en lugar de un alert
    document.getElementById('success-modal').style.display = 'flex';
    
    clearCart(); // Vacía el carrito después de la compra
    closeCart(); // Cierra el modal del carrito
    updateCartCount(); // Actualiza el contador
}

// Handlers para detalles de producto

// Ver detalles de un producto
function handleViewDetails(productId, products) {
    const product = products.find(p => p.id === productId);
    if (product) {
        displayProductDetail(product);
    }
}

// Agregar al carrito desde la vista detallada (con cantidad específica)
function handleAddToCartDetail(productId, quantity) {
    const product = allProducts.find(p => p.id === productId);
    if (product) {
        for (let i = 0; i < quantity; i++) {
            addToCart(product); // Agrega la cantidad especificada
        }
        updateCartCount();
        showNotification(`${quantity} ${product.title} agregado(s) al carrito`);
        closeProductModal(); // Cierra el modal de detalles
    }
}

// Abrir y cerrar modales

// Abrir modal del carrito
function openCart() {
    displayCart(); // Muestra el contenido del carrito
    document.getElementById('cart-modal').style.display = 'block';
}

// Cerrar modal del carrito
function closeCart() {
    document.getElementById('cart-modal').style.display = 'none';
}

// Cerrar modal de detalles de producto
function closeProductModal() {
    document.getElementById('product-modal').style.display = 'none';
}