let products = [];

function fetchdata() {
    fetch("https://dummyjson.com/products")
        .then((res) => res.json())
        .then((val) => {
            products = val.products;
            console.log(products);
            localStorage.setItem("products", JSON.stringify(products));
            fetchProduct(products);
        });
}

fetchdata();

function fetchProduct(product) {
    let output = "";
    product.map((v) => {
        let price = Math.ceil(v.price * 80);
        let rate = Math.round(v.rating);

        output += `
      <div class="containerbox">
        <div class="prodImage">
          <img src="${v.images[0]}" />
        </div>
        <div class="title">${v.title}</div>
        <div class="rateing">
          <span class="rating-box">Rating: ${"★".repeat(rate)}</span>
        </div>
        <div class="pricebox">
          <div class="price">
            <strong>Price:</strong>
            <span class="cost"><i class="fa-solid fa-indian-rupee-sign"></i> ${price}</span>
          </div>
          <div>
            <button class="view" id="viewmorebtn"  onclick="viewMore(${v.id})">Viewmore</button> 
          </div>
        </div>
      </div>
    `;
    });

    document.getElementById("products-container").innerHTML = output;
}


document.getElementById("searchProduct").addEventListener("input", function searchItem(event) {
    let searchTerm = event.target.value.toLowerCase();

    let filterProduct = products.filter((val) => {
        return (
            val.title.toLowerCase().includes(searchTerm) ||
            val.category.toLowerCase().includes(searchTerm)
        );
    });

    fetchProduct(filterProduct);
});




function viewMore(productId) {
    console.log(productId);
    localStorage.setItem("productId", productId);
    window.location.href = "./ViewMore.html"
}




























// let products = [];

// function FetchData() {
//     fetch('https:dummyjson.com/products').then((res) => {

//         return res.json();
//     }).then((val) => {
//         products = val.products;
//         console.log(products);
//         localStorage.setItem("products", JSON.stringify(products))
//     })

// }

// FetchData();

// function fetchProduct(product) {
//     console.log(product);
//     let output = "";
//     product.map((v) => {
//         output += `<h1>${v.title}</h1>`;
//     });
//     document.getElementById("containerBox").innerHTML = output;
// }