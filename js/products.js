const products = [
{
id:1,
name:"Wireless Headphones",
category:"Electronics",
price:99,
rating:4.8,
image:"https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500",
description:"Premium wireless headphones."
},
{
id:2,
name:"Smart Watch",
category:"Electronics",
price:149,
rating:4.7,
image:"https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500",
description:"Fitness tracking smartwatch."
},
{
id:3,
name:"Running Shoes",
category:"Shoes",
price:89,
rating:4.6,
image:"https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500",
description:"Comfortable sports shoes."
},
{
id:4,
name:"Leather Jacket",
category:"Fashion",
price:129,
rating:4.8,
image:"https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500",
description:"Premium leather jacket."
},
{
id:5,
name:"Backpack",
category:"Accessories",
price:59,
rating:4.5,
image:"https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500",
description:"Travel backpack."
},
{
id:6,
name:"Bluetooth Speaker",
category:"Electronics",
price:79,
rating:4.7,
image:"https://images.unsplash.com/photo-1589003077984-894e133dabab?w=500",
description:"Portable Bluetooth speaker."
},
{
id:7,
name:"Laptop",
category:"Electronics",
price:899,
rating:4.9,
image:"https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=500",
description:"High performance laptop."
},
{
id:8,
name:"Gaming Mouse",
category:"Electronics",
price:49,
rating:4.5,
image:"https://images.unsplash.com/photo-1527814050087-3793815479db?w=500",
description:"RGB gaming mouse."
},
{
id:9,
name:"Sneakers",
category:"Shoes",
price:110,
rating:4.8,
image:"https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?w=500",
description:"Stylish sneakers."
},
{
id:10,
name:"Handbag",
category:"Fashion",
price:95,
rating:4.6,
image:"https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=500",
description:"Women's handbag."
},
{
id:11,
name:"Coffee Mug",
category:"Accessories",
price:19,
rating:4.4,
image:"https://images.unsplash.com/photo-1514228742587-6b1558fcf93a?w=500",
description:"Ceramic coffee mug."
},
{
id:12,
name:"Smartphone",
category:"Electronics",
price:699,
rating:4.9,
image:"https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=500",
description:"Latest Android smartphone."
}
];

let filteredProducts = [...products];

const grid = document.getElementById("products-grid");

function displayProducts(list){

grid.innerHTML="";

list.forEach(product=>{

grid.innerHTML+=`

<div class="product-card">

<img src="${product.image}" alt="${product.name}">

<div class="product-info">

<div class="product-category">
${product.category}
</div>

<h3>${product.name}</h3>

<p>${product.description}</p>

<div class="rating">
⭐ ${product.rating}
</div>

<div class="price-box">

<div class="price">
$${product.price}
</div>

<div class="old-price">
$${product.price+30}
</div>

</div>

<div class="product-buttons">

<button
class="cart-btn"
onclick="addToCart(${product.id})">

Add To Cart

</button>

<button
class="view-btn"
onclick="viewProduct(${product.id})">

View

</button>

</div>

</div>

</div>

`;

});

}

displayProducts(filteredProducts);

let cart = JSON.parse(localStorage.getItem("cart")) || [];

function addToCart(id){

const product = products.find(p=>p.id===id);

const existing = cart.find(p=>p.id===id);

if(existing){

existing.quantity++;

}else{

cart.push({
...product,
quantity:1
});

}

localStorage.setItem("cart",JSON.stringify(cart));

updateCartCount();

alert(product.name+" added to cart.");

}

function updateCartCount(){

const count=document.getElementById("cart-count");

if(!count) return;

let total=0;

cart.forEach(item=>{

total+=item.quantity;

});

count.textContent=total;

}

updateCartCount();

function viewProduct(id){

localStorage.setItem("selectedProduct",id);

window.location.href="product.html";

}
const searchInput = document.getElementById("search");
const categorySelect = document.getElementById("category");
const sortSelect = document.getElementById("sort");

function filterProducts() {

    let result = [...products];

    const searchValue = searchInput.value.toLowerCase().trim();
    const categoryValue = categorySelect.value;
    const sortValue = sortSelect.value;

    // Search
    if (searchValue !== "") {

        result = result.filter(product =>
            product.name.toLowerCase().includes(searchValue)
        );

    }

    // Category Filter
    if (categoryValue !== "all") {

        result = result.filter(product =>
            product.category === categoryValue
        );

    }

    // Price Sort
    if (sortValue === "low") {

        result.sort((a, b) => a.price - b.price);

    }

    if (sortValue === "high") {

        result.sort((a, b) => b.price - a.price);

    }

    if (result.length === 0) {

        grid.innerHTML = `
            <div class="empty-message">
                <h2>No Products Found</h2>
                <p>Try searching with another keyword.</p>
            </div>
        `;

        return;

    }

    displayProducts(result);

}

searchInput.addEventListener("keyup", filterProducts);

categorySelect.addEventListener("change", filterProducts);

sortSelect.addEventListener("change", filterProducts);

// Initial Display
filterProducts();