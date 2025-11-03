document.addEventListener("DOMContentLoaded", () => {
    displayCart();
})

function displayCart() {
    let cartContent = document.getElementById("cartContent");
    let totalPrice = document.getElementById("totalPrice");
    let cart = JSON.parse(localStorage.getItem("cart")) || []


    cartContent.innerHTML = "";
    let totalBill = 0;
    if (cart.length === 0) {
        cartContent.innerHTML = `<p>Your Cart is Empty.Start Shopping</p>`;
        totalPrice.innerHTML = "";
    }

    cart.map((product, i) => {
        totalBill += product.price;

        let Elem = document.createElement("div");
        Elem.setAttribute("class", "product-info");
        Elem.innerHTML = `
        <div id="d1">
        <img src = "${product.images[0]}"/>
        </div>
        <div id ="d2">
        <h1>${product.title}</h1>
         <strong>Brand:</strong><span>${product.brand}</span><br>
        <strong>Category:</strong><span>${product.category}</span><br>
         <strong>Return Policy:</strong><span>${product.returnPolicy}</span><br>
         <strong>In Stock:</strong><span>${product.stock}</span><br>
         <strong>Warranty:</strong><span>${product.warrantyInformation}</span><br>
                         <strong>Price:</strong><span>₹${product.price}</span><br>
        </div>
        <div id="d3" onClick="RemoveFromCart(${i})"><button>Remove</button></div>
    
    `;
        cartContent.append(Elem);
    });
    totalPrice.innerHTML = `<h2>${totalBill}</h2>`

}


function RemoveFromCart(index) {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    cart.splice(index, 1)
    localStorage.setItem("cart", JSON.stringify(cart));
    displayCart()
}