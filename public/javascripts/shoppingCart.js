let products = document.querySelectorAll(".product");

products.forEach((product , index) => {

    let increase = document.querySelector(`#increase${index}`);
    let decrease = document.querySelector(`#decrease${index}`);
    let quantity = document.querySelector(`#quantity${index}`);
    
    increase.addEventListener("click" , (e) => {    
        let count = parseInt(quantity.innerHTML);
        if(count !== 20){
            quantity.innerHTML = count+1;
        }
    });
    
    decrease.addEventListener("click" , (e) => {
        let count = parseInt(quantity.innerHTML);
        if(count !== 1){
            quantity.innerHTML = count-1;
        }
    });   
});