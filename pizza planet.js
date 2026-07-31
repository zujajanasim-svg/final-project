const size = document.getElementById("size");
const toppings = document.querySelectorAll(".toppings input");
const price = document.getElementById("price");

function updatePrice() {

    let total = Number(size.value);

    toppings.forEach(item => {

        if(item.checked){

            total += Number(item.value);

        }

    });

    price.innerHTML = total;

}

size.addEventListener("change", updatePrice);

toppings.forEach(item => {

    item.addEventListener("change", updatePrice);

});

document.getElementById("buildBtn").addEventListener("click", function(){

    alert("Your custom pizza has been added!");

});
let cartCount = 0;

const cart = document.getElementById("cart-count");

const cartButtons = document.querySelectorAll(".card button");

cartButtons.forEach(button => {

    button.addEventListener("click", function(){

        cartCount++;

        cart.innerHTML = cartCount;

        alert("Pizza added to cart!");

    });

});