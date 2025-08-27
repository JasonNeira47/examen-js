function dispatchCartUpdated() {
    window.dispatchEvent(new CustomEvent("cartUpdated"));
}

export function addToCart(product) {
    const existingItem = cart.find(item => item.id === product.id);
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({ ...product, quantity: 1 });
    }
    saveCart();
    dispatchCartUpdated();
    return cart;
}

export function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    saveCart();
    dispatchCartUpdated();
    return cart;
}
