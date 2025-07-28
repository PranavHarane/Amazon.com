let searchProduct = document.querySelector("#search-box");
let searchButton = document.querySelector("#search");

searchButton.addEventListener("click" , (e) => {
    let value = searchProduct.value;
    let url = `http://localhost:3000/product/searchProduct?searchValue=${value}`;
    window.location.href = url;
});
