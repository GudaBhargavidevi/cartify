let cart = JSON.parse(localStorage.getItem("cart")) || [];

const summaryItems = document.getElementById("summary-items");
const summaryTotal = document.getElementById("summary-total");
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

function displaySummary(){

    summaryItems.innerHTML = "";

    if(cart.length === 0){

        summaryItems.innerHTML = `
            <p>Your cart is empty.</p>
        `;

        summaryTotal.textContent = "$0";

        return;

    }

    let total = 0;

    cart.forEach(item => {

        total += item.price * item.quantity;

        summaryItems.innerHTML += `

        <div class="summary-item">

            <p>${item.name} × ${item.quantity}</p>

            <p>$${(item.price * item.quantity).toFixed(2)}</p>

        </div>

        `;

    });

    summaryTotal.textContent = "$" + total.toFixed(2);

}

displaySummary();

updateCartCount();

document.getElementById("checkout-form").addEventListener("submit",function(e){

    e.preventDefault();

    if(cart.length === 0){

        alert("Your cart is empty.");

        return;

    }

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const address = document.getElementById("address").value.trim();
    const payment = document.getElementById("payment").value;

    if(name==="" || email==="" || phone==="" || address==="" || payment===""){

        alert("Please fill all the fields.");

        return;

    }

    alert("🎉 Order Placed Successfully!");

    localStorage.removeItem("cart");

    window.location.href="index.html";

});