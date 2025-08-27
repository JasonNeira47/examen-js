class ProductCard extends HTMLElement {
    constructor() {
        super();
        this.attachShadow({ mode: "open" });
    }

    set product(data) {
        this.shadowRoot.innerHTML = `
            <style>
                .card { border: 1px solid #ddd; padding: 1rem; border-radius: 8px; }
                img { max-width: 100%; height: 150px; object-fit: contain; }
                button { background: #29c4cf; color: white; border: none; padding: 0.5rem; cursor: pointer; }
            </style>
            <div class="card">
                <img src="${data.image}" alt="${data.title}">
                <h3>${data.title}</h3>
                <p>$${data.price}</p>
                <button id="add">Agregar al carrito</button>
            </div>
        `;
        this.shadowRoot.querySelector("#add").addEventListener("click", () => {
            this.dispatchEvent(new CustomEvent("add-to-cart", { detail: data }));
        });
    }
}

customElements.define("product-card", ProductCard);
