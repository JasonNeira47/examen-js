window.addEventListener("cartUpdated", () => {
    displayCart();
    updateCartCount();
});
//
// segunda parte 

function saveFilters() {
    const filters = {
        search: document.getElementById('search-input').value,
        category: document.getElementById('category-filter').value,
        price: document.getElementById('price-filter').value,
        sortBy: document.getElementById('sort-by').value
    };
    localStorage.setItem("filters", JSON.stringify(filters));
}

function loadFilters() {
    const saved = JSON.parse(localStorage.getItem("filters"));
    if (saved) {
        document.getElementById('search-input').value = saved.search;
        document.getElementById('category-filter').value = saved.category;
        document.getElementById('price-filter').value = saved.price;
        document.getElementById('price-value').textContent = saved.price;
        document.getElementById('sort-by').value = saved.sortBy;
    }
}

// Guardar al cambiar
document.querySelectorAll("#search-input, #category-filter, #price-filter, #sort-by")
    .forEach(el => el.addEventListener("change", saveFilters));

// Al iniciar
document.addEventListener("DOMContentLoaded", loadFilters);

// 

//tercera parte //

async function handleCheckout() {
    const cartItems = getCart();
    if (cartItems.length === 0) {
        showNotification('El carrito está vacío', 'error');
        return;
    }

    try {
        const response = await fetch("https://fakestoreapi.com/carts", {
            method: "POST",
            body: JSON.stringify({
                userId: 1,
                date: new Date().toISOString(),
                products: cartItems.map(i => ({ productId: i.id, quantity: i.quantity }))
            }),
            headers: { "Content-Type": "application/json" }
        });

        const data = await response.json();
        console.log("Pedido confirmado:", data);
        showNotification("¡Compra realizada con éxito!");
        clearCart();
        closeCart();
        updateCartCount();
    } catch (error) {
        showNotification("Error en el checkout", "error");
    }
}
