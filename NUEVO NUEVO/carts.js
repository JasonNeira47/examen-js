// Carrito de compras - inicializa desde localStorage o como array vacío
let cart = JSON.parse(localStorage.getItem('cart')) || [];

// Guardar carrito en localStorage
function saveCart() {
    localStorage.setItem('cart', JSON.stringify(cart));
}
// Persiste el estado del carrito en el almacenamiento local del navegador

// Agregar producto al carrito
export function addToCart(product) {
    // Busca si el producto ya existe en el carrito
    const existingItem = cart.find(item => item.id === product.id);
    
    if (existingItem) {
        // Si existe, incrementa la cantidad
        existingItem.quantity += 1;
    } else {
        // Si no existe, agrega un nuevo item
        cart.push({
            id: product.id,
            title: product.title,
            price: product.price,
            image: product.image,
            quantity: 1
        });
    }
    
    saveCart(); // Guarda los cambios
    return cart; // Devuelve el carrito actualizado
}

// Eliminar producto del carrito
export function removeFromCart(productId) {
    // Filtra el producto a eliminar
    cart = cart.filter(item => item.id !== productId);
    saveCart(); // Guarda los cambios
    return cart; // Devuelve el carrito actualizado
}

// Actualizar cantidad de un producto
export function updateQuantity(productId, newQuantity) {
    // Encuentra el producto
    const item = cart.find(item => item.id === productId);
    if (item) {
        // Asegura que la cantidad sea al menos 1
        item.quantity = Math.max(1, newQuantity);
        saveCart(); // Guarda los cambios
    }
    return cart; // Devuelve el carrito actualizado
}

// Vaciar carrito completamente
export function clearCart() {
    cart = []; // Vacía el array
    saveCart(); // Guarda los cambios
    return cart; // Devuelve el carrito vacío
}

// Obtener carrito actual
export function getCart() {
    return cart; // Devuelve el carrito
}

// Calcular total del carrito
export function getCartTotal() {
    // Suma precio * cantidad de todos los items
    return cart.reduce((total, item) => total + (item.price * item.quantity), 0);
}

// Contar cantidad total de items en el carrito
export function getCartItemCount() {
    // Suma las cantidades de todos los items
    return cart.reduce((total, item) => total + item.quantity, 0);
}

// Verificar si el carrito está vacío
export function isCartEmpty() {
    return cart.length === 0; // True si no hay items
}