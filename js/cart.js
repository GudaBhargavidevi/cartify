let cart = JSON.parse(localStorage.getItem("cart")) || [];

const cartItems = document.getElementById("cart-items");
const cartTotal = document.getElementById("cart-total");
const cartCount = document.getElementById("cart-count");

function updateCartCount(){

    let totalItems = 0;

    cart.forEach(item => {
        totalItems += item.quantity;
    });

    if(cartCount){
        cartCount.textContent = totalItems;
    }

}

function displayCart(){

    cartItems.innerHTML = "";

    if(cart.length === 0){

        cartItems.innerHTML = `

        <div class="empty-cart">

            <h2>Your Cart is Empty</h2>

            <p>Add products to continue shopping.</p>

            <a href="products.html">Shop Now</a>

        </div>

        `;

        cartTotal.textContent = "$0";

        updateCartCount();

        return;

    }

    let total = 0;

    cart.forEach(item=>{

        total += item.price * item.quantity;

        cartItems.innerHTML += `

        <div class="cart-item">

            <img src="${item.image}" alt="${item.name}">

            <div class="item-details">

                <h3>${item.name}</h3>

                <p>${item.description}</p>

                <div class="item-price">

                    $${item.price}

                </div>

            </div>

            <div class="quantity-box">

                <button onclick="decreaseQuantity(${item.id})">-</button>

                <span>${item.quantity}</span>

                <button onclick="increaseQuantity(${item.id})">+</button>

            </div>

            <button
            class="remove-btn"
            onclick="removeItem(${item.id})">

                Remove

            </button>

        </div>

        `;

    });

    cartTotal.textContent = "$" + total.toFixed(2);

    updateCartCount();

}

function increaseQuantity(id){

    const item = cart.find(product => product.id === id);

    item.quantity++;

    localStorage.setItem("cart", JSON.stringify(cart));

    displayCart();

}

function decreaseQuantity(id){

    const item = cart.find(product => product.id === id);

    if(item.quantity > 1){

        item.quantity--;

    }else{

        cart = cart.filter(product => product.id !== id);

    }

    localStorage.setItem("cart", JSON.stringify(cart));

    displayCart();

}

function removeItem(id){

    cart = cart.filter(product => product.id !== id);

    localStorage.setItem("cart", JSON.stringify(cart));

    displayCart();

}

displayCart();