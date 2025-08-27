grid.innerHTML = "";
products.forEach(p => {
    const card = document.createElement("product-card");
    card.product = p;
    card.addEventListener("add-to-cart", (e) => onAddToCart(e.detail.id, products));
    grid.appendChild(card);
});


// segunda parte//

grid.innerHTML = "";
products.forEach(p => {
    const card = document.createElement("product-card");
    card.product = p;
    card.addEventListener("add-to-cart", (e) => onAddToCart(e.detail.id, products));
    grid.appendChild(card);
});

