document.addEventListener("DOMContentLoaded", () => {
            let products = JSON.parse(localStorage.getItem("products"));
            let productId = localStorage.getItem("productId")
            console.log("products")
            console.log("productId")
            let productDetails = document.getElementById("productDetails")

            if (products && productId) {
                let selectedProduct = products.find((v) => {
                    return v.id == productId;
                })
                console.log(selectedProduct)
                if (selectedProduct) {
                    productDetails.innerHTML = `
            <div id="d1">
           <img src = "${selectedProduct.images[0]}"/>
           </div>
         <div id="d2">
          



           <h1>${selectedProduct.title}</h1>
                          <strong>Brand:</strong><span>${selectedProduct.brand}</span><br>
                          <strong>Category:</strong><span>${selectedProduct.category}</span><br>
                          <strong>Description:</strong><span>${selectedProduct.description}</span><br>
                         <strong>Price:</strong><span>₹${selectedProduct.price}</span><br>
                         <div id="twobtns"><button id=btn1>Add to Cart</button>
                         <button id=btn2>Back to Home</button></div>
           </div>
           
           <div id="d3">
           <h1>Customer Review</h1>

           <hr>
           ${selectedProduct.reviews.map((review)=>`
           <div id="ratings">${"❤️".repeat(review.rating)}${"🖤".repeat(5-review.rating)}</div>
           <p id ="comment">${review.comment}</p>
           <p id="nam">By <strong></strong>
           ${review.reviewerName}</strong> on ${new Date(review.date)}</p>
           <hr>
           
           
           `)}
           </div>
            `
            document.getElementById("btn2").addEventListener("click",()=>{
                window.location.href="./home.html"
            })
            document.getElementById("btn1").addEventListener("click",()=>{
                AddToCart(selectedProduct)
            })
        } else {
            productDetails.innerHTML = `<p>Product Not Found.</p>`
        }

    } else {
        productDetails.innerHTML = "<p>No product selected</p>"
    }
});


function  AddToCart(product){
    let cart=JSON.parse(localStorage.getItem("cart"))||[];
    cart.push(product)
    localStorage.setItem("cart",JSON.stringify(cart))
    alert("product Added Successfully")
    window.location.href="./cart.html"
}