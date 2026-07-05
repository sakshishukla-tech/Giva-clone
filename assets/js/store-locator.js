//announcement-bar
        const messages = document.querySelectorAll(".message");
let current = 0;

setInterval(() => {

    messages[current].classList.remove("active");

    current++;

    if (current >= messages.length) {
        current = 0;
    }

    messages[current].classList.add("active");

}, 3000);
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
//store hero
const input = document.querySelector(".store-search input");
const searchBtn = document.querySelector(".store-search button");
const checkBtn = document.querySelector(".check-btn");

// Search Function
function searchStore() {

    const value = input.value.trim();

    if (value === "") {
        alert("Please enter a pincode.");
        input.focus();
        return;
    }

    // 6 digit pincode validation
    if (!/^\d{6}$/.test(value)) {
        alert("Please enter a valid 6-digit pincode.");
        input.focus();
        return;
    }

    // Success
    alert("Searching stores near " + value);

    // Future:
    // filterStores(value);
    // or
    // window.location.href = "store-locator.html?pincode=" + value;
}

// Search Icon Click
searchBtn.addEventListener("click", searchStore);

// Check Button Click
checkBtn.addEventListener("click", searchStore);

// Enter Key
input.addEventListener("keydown", function (e) {

    if (e.key === "Enter") {
        searchStore();
    }

});
//store
// Total Store Count
const totalStores = document.querySelectorAll(".store-card").length;

document.querySelector(".store-title span").textContent = totalStores;


// Card Hover Animation
document.querySelectorAll(".store-card").forEach(card=>{

    card.addEventListener("mouseenter",()=>{

        card.style.transition=".35s";

    });

});


// Navigate Button

document.querySelectorAll(".navigate-btn").forEach(btn=>{

    btn.addEventListener("click",function(e){

        e.preventDefault();

        alert("Redirecting to Google Maps...");

        // window.open("https://maps.google.com","_blank");

    });

});


// See Designs Button

document.querySelectorAll(".design-btn").forEach(btn=>{

    btn.addEventListener("click",function(e){

        e.preventDefault();

        alert("Opening Store Collection");

    });

});
const scrollTopBtn = document.getElementById("scrollTopBtn");

window.addEventListener("scroll", () => {

    if(window.scrollY > 400){

        scrollTopBtn.classList.add("active");

    }else{

        scrollTopBtn.classList.remove("active");

    }

});

scrollTopBtn.addEventListener("click", () => {

    window.scrollTo({

        top:0,

        behavior:"smooth"

    });

});

