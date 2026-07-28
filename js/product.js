const products = [
{
id:1,
name:"Wireless Headphones",
category:"Electronics",
price:99,
rating:4.8,
image:"https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500",
description:"Premium wireless headphones with deep bass and crystal clear sound."
},
{
id:2,
name:"Smart Watch",
category:"Electronics",
price:149,
rating:4.7,
image:"https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500",
description:"Track your fitness and notifications with this smartwatch."
},
{
id:3,
name:"Running Shoes",
category:"Shoes",
price:89,
rating:4.6,
image:"https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500",
description:"Comfortable running shoes for daily workouts."
},
{
id:4,
name:"Leather Jacket",
category:"Fashion",
price:129,
rating:4.8,
image:"https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500",
description:"Premium quality leather jacket."
},
{
id:5,
name:"Backpack",
category:"Accessories",
price:59,
rating:4.5,
image:"https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500",
description:"Travel backpack with multiple compartments."
},
{
id:6,
name:"Bluetooth Speaker",
category:"Electronics",
price:79,
rating:4.7,
image:"https://images.unsplash.com/photo-1589003077984-894e133dabab?w=500",
description:"Portable Bluetooth speaker with rich sound."
},
{
id:7,
name:"Laptop",
category:"Electronics",
price:899,
rating:4.9,
image:"https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=500",
description:"Powerful laptop for work and gaming."
},
{
id:8,
name:"Gaming Mouse",
category:"Electronics",
price:49,
rating:4.5,
image:"https://images.unsplash.com/photo-1527814050087-3793815479db?w=500",
description:"RGB gaming mouse with adjustable DPI."
},
{
id:9,
name:"Sneakers",
category:"Shoes",
price:110,
rating:4.8,
image:"https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?w=500",
description:"Stylish sneakers for everyday wear."
},
{
id:10,
name:"Handbag",
category:"Fashion",
price:95,
rating:4.6,
image:"https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=500",
description:"Elegant handbag for women."
},
{
id:11,
name:"Coffee Mug",
category:"Accessories",
price:19,
rating:4.4,
image:"https://images.unsplash.com/photo-1514228742587-6b1558fcf93a?w=500",
description:"Ceramic coffee mug with modern design."
},
{
id:12,
name:"Smartphone",
category:"Electronics",
price:699,
rating:4.9,
image:"https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=500",
description:"Latest Android smartphone with excellent camera."
}
];

const id = Number(localStorage.getItem("selectedProduct"));

const product = products.find(item => item.id === id);

document.getElementById("product-image").src = product.image;
document.getElementById("product-name").textContent = product.name;
document.getElementById("product-category").textContent = product.category;
document.getElementById("product-rating").textContent = product.rating;
document.getElementById("product-price").textContent = "$" + product.price;
document.getElementById("product-description").textContent = product.description;

let quantity = 1;

const qty = document.getElementById("quantity");

document.getElementById("plus").onclick = () => {

quantity++;

qty.value = quantity;

};

document.getElementById("minus").onclick = () => {

if(quantity > 1){

quantity--;

qty.value = quantity;

}

};

let cart = JSON.parse(localStorage.getItem("cart")) || [];

function updateCartCount(){

const count = document.getElementById("cart-count");

if(!count) return;

let total = 0;

cart.forEach(item => {

total += item.quantity;

});

count.textContent = total;

}

updateCartCount();
document.getElementById("add-cart").addEventListener("click", () => {

    const existing = cart.find(item => item.id === product.id);

    if(existing){

        existing.quantity += quantity;

    }else{

        cart.push({
            ...product,
            quantity: quantity
        });

    }

    localStorage.setItem("cart", JSON.stringify(cart));

    updateCartCount();

    alert("Product added to cart!");

});

document.getElementById("buy-now").addEventListener("click", () => {

    const existing = cart.find(item => item.id === product.id);

    if(existing){

        existing.quantity += quantity;

    }else{

        cart.push({
            ...product,
            quantity: quantity
        });

    }

    localStorage.setItem("cart", JSON.stringify(cart));

    window.location.href = "cart.html";

});

const relatedGrid = document.getElementById("related-grid");

const relatedProducts = products.filter(item =>
    item.category === product.category && item.id !== product.id
);

relatedProducts.slice(0,4).forEach(item => {

    relatedGrid.innerHTML += `

    <div class="related-card">

        <img src="${item.image}" alt="${item.name}">

        <h3>${item.name}</h3>

        <p>$${item.price}</p>

        <button onclick="openProduct(${item.id})">
            View Product
        </button>

    </div>

    `;

});

function openProduct(id){

    localStorage.setItem("selectedProduct", id);

    location.reload();

}