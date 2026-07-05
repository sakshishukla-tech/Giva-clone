//Announcement-bar
const messages = document.querySelectorAll(".announcement-bar .message");

let current = 0;

function changeMessage() {

    messages[current].classList.remove("active");

    current++;

    if (current >= messages.length) {
        current = 0;
    }

    messages[current].classList.add("active");
}

setInterval(changeMessage, 3000);
// Open Pincode Box
function togglePincode() {
    document.getElementById("pincodeBox").style.display = "block";
}

// Close Pincode Box
function closePincode() {
    document.getElementById("pincodeBox").style.display = "none";
}
// Mega Menu Tabs

const categories = document.querySelectorAll(".category");
const tabContents = document.querySelectorAll(".tab-content");

categories.forEach(category => {

    category.addEventListener("mouseenter", () => {

        const target = category.getAttribute("data-target");

        // Remove Active Classes
        categories.forEach(item => item.classList.remove("active"));
        tabContents.forEach(content => content.classList.remove("active"));

        // Add Active Class
        category.classList.add("active");
        document.getElementById(target).classList.add("active");

    });

});


document.addEventListener("DOMContentLoaded", () => {

    const cart = JSON.parse(localStorage.getItem("cart")) || [];

    const cartItems = document.getElementById("cartItems");
    const emptyCart = document.getElementById("emptyCart");

    if (cart.length === 0) {
        emptyCart.style.display = "block";
        return;
    }

    emptyCart.style.display = "none";

    cartItems.innerHTML = "";

    cart.forEach((item, index) => {

        cartItems.innerHTML += `
        <div class="cart-product">

            <img src="${item.image}" class="cart-image">

            <div class="cart-details">

                <h3>${item.name}</h3>

                <h4>${item.price}</h4>

                <p>Quantity : ${item.quantity}</p>

                <button onclick="removeCartItem(${index})">
                    Remove
                </button>

            </div>

        </div>
        `;

    });

});


function removeCartItem(index){

    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    cart.splice(index,1);

    localStorage.setItem("cart",JSON.stringify(cart));

    location.reload();

}