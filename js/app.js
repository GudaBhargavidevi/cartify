const products = [
{
id:1,
name:"Wireless Headphones",
price:99,
image:"https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500",
description:"Premium Noise Cancelling Headphones"
},
{
id:2,
name:"Smart Watch",
price:149,
image:"https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500",
description:"Fitness Tracking Smart Watch"
},
{
id:3,
name:"Running Shoes",
price:89,
image:"https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500",
description:"Comfortable Sports Shoes"
},
{
id:4,
name:"Laptop",
price:899,
image:"https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=500",
description:"Powerful Performance Laptop"
},
{
id:5,
name:"Backpack",
price:59,
image:"https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500",
description:"Travel Backpack"
},
{
id:6,
name:"Bluetooth Speaker",
price:79,
image:"https://images.unsplash.com/photo-1589003077984-894e133dabab?w=500",
description:"Portable Wireless Speaker"
}
];

const productContainer = document.getElementById("featured-products");

function displayProducts(){

if(!productContainer) return;

productContainer.innerHTML="";

products.forEach(product=>{

productContainer.innerHTML+=`

<div class="product-card">

<img src="${product.image}" alt="${product.name}">

<div class="product-info">

<h3>${product.name}</h3>

<p>${product.description}</p>

<div class="price">$${product.price}</div>

<button onclick="addToCart(${product.id})">

Add To Cart

</button>

</div>

</div>

`;

});

}

displayProducts();

let cart = JSON.parse(localStorage.getItem("cart")) || [];

function addToCart(id){

const product = products.find(item=>item.id===id);

const existing = cart.find(item=>item.id===id);

if(existing){

existing.quantity++;

}
else{

cart.push({
...product,
quantity:1
});

}

localStorage.setItem("cart",JSON.stringify(cart));

updateCartCount();

alert(product.name + " added to cart!");

}

function updateCartCount(){

const cartCount=document.getElementById("cart-count");

if(!cartCount) return;

let total=0;

cart.forEach(item=>{

total+=item.quantity;

});

cartCount.textContent=total;

}

updateCartCount();