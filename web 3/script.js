const products = [
    { id: 1, name: "Burger 🍔", price: 120 },
    { id: 2, name: "Pizza 🍕", price: 350 },
    { id: 3, name: "Fries 🍟", price: 90 },
    { id: 4, name: "Hotdog  \%)$.", price: 80 },
    { id: 5, name: "Fried Chicken 🍗", price: 60 },
    { id: 6, name: "Ice Cream 🍨", price: 70 }
];

let cart = JSON.parse(localStorage.getItem("cart")) || {};

function saveCart() {
    localStorage.setItem("cart", JSON.stringify(cart));
}

function renderProducts() {
    const container = document.getElementById("productList");
    if (!container) return;
    container.innerHTML = "";

    products.forEach(p => {
        const inCart = cart[p.id];
        container.innerHTML += `
      <div class="card">
        <div style="font-size:40px">${p.name.split(" ")[1]}</div>
        <h3>${p.name}</h3>
        <p>₱${p.price}</p>
        <button onclick="addToCart(${p.id})" ${inCart ? "disabled" : ""}>
          ${inCart ? "Already in Cart" : "Add to Cart"}
        </button>
      </div>
    `;
    });
}

function addToCart(id) {
    if (!cart[id]) {
        const product = products.find(p => p.id === id);
        cart[id] = { ...product, qty: 1 };
    }
    update();
}

function increaseQty(id) {
    cart[id].qty++;
    update();
}

function decreaseQty(id) {
    cart[id].qty--;
    if (cart[id].qty <= 0) delete cart[id];
    update();
}

function removeItem(id) {
    delete cart[id];
    update();
}

function clearCart() {
    cart = {};
    update();
}

function checkout() {
    alert("Checkout successful!");
}

function renderCart() {
    const container = document.getElementById("cartItems");
    const totalEl = document.getElementById("cartTotal");
    const countEl = document.getElementById("cartCount");

    if (!container) return;
    container.innerHTML = "";

    let total = 0;
    let count = 0;
    const items = Object.values(cart);

    if (items.length === 0) {
        container.innerHTML = "<p class='empty'>Cart is empty</p>";
    }

    items.forEach(item => {
        const subtotal = item.price * item.qty;
        total += subtotal;
        count += item.qty;

        container.innerHTML += `
      <div class="cart-item">
        <strong>${item.name}</strong><br>
        ₱${item.price} × ${item.qty} = ₱${subtotal}<br>
        <button onclick="increaseQty(${item.id})">+</button>
        <button onclick="decreaseQty(${item.id})">-</button>
        <button onclick="removeItem(${item.id})">Remove</button>
      </div>
    `;
    });

    totalEl.textContent = total;
    countEl.textContent = count;
}

function update() {
    saveCart();
    renderProducts();
    renderCart();
}

// Initial Call
update();