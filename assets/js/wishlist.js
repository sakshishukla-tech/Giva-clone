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
// ================================
// WISHLIST PAGE
// ================================

// =======================================
// WISHLIST PAGE
// =======================================

document.addEventListener("DOMContentLoaded", function () {

    // Tabs
    const myWishlist = document.getElementById("myWishlist");
    const recentView = document.getElementById("recentView");

    const wishlistContent = document.querySelector(".wishlist-content");
    const recentContent = document.querySelector(".recent-content");

    if (myWishlist && recentView) {

        wishlistContent.style.display = "block";
        recentContent.style.display = "none";

        myWishlist.addEventListener("click", function () {

            wishlistContent.style.display = "block";
            recentContent.style.display = "none";

            myWishlist.classList.add("active");
            recentView.classList.remove("active");

        });

        recentView.addEventListener("click", function () {

            wishlistContent.style.display = "none";
            recentContent.style.display = "block";

            recentView.classList.add("active");
            myWishlist.classList.remove("active");

        });

    }

    loadWishlist();

});


// =======================================
// LOAD WISHLIST
// =======================================

function loadWishlist() {

    const container = document.getElementById("wishlist-container");

    if (!container) return;

    let wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];

    container.innerHTML = "";

    if (wishlist.length === 0) {

        container.innerHTML = `
            <div class="empty-wishlist">

                <img src="assets/image/logo/empt-heart.webp" alt="Wishlist">

                <h2>It feels so empty in here</h2>

                <p>Make a wish!</p>

                <a href="gold-jewellery.html" class="shopping-btn">
                    Start Shopping
                </a>

            </div>
        `;

        return;

    }

    wishlist.forEach((product, index) => {

        container.innerHTML += `

        <div class="product-card">

            <div class="product-image">

                <img src="${product.image}" alt="${product.name}">

            </div>

            <div class="product-info">

                <h3>${product.name}</h3>

                <p class="price">

                    ${product.price}

                    ${product.oldPrice ? `<span class="old-price">${product.oldPrice}</span>` : ""}

                </p>

                <button class="btn" onclick="removeWishlist(${index})">
                    Remove
                </button>

            </div>

        </div>

        `;

    });

}


// =======================================
// REMOVE PRODUCT
// =======================================

function removeWishlist(index) {

    let wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];

    wishlist.splice(index, 1);

    localStorage.setItem("wishlist", JSON.stringify(wishlist));

    loadWishlist();

}