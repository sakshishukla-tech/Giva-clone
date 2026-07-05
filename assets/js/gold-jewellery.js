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

//Latest Collections
document.addEventListener("DOMContentLoaded", () => {

    const wrapper = document.querySelector(".latest-jewelry-wrapper");
    const prevBtn = document.querySelector(".latest-prev");
    const nextBtn = document.querySelector(".latest-next");

    const scrollAmount = 820; // 1 card width

    nextBtn.addEventListener("click", () => {
        wrapper.scrollBy({
            left: scrollAmount,
            behavior: "smooth"
        });
    });

    prevBtn.addEventListener("click", () => {
        wrapper.scrollBy({
            left: -scrollAmount,
            behavior: "smooth"
        });
    });

});
//Moment by heer
document.addEventListener("DOMContentLoaded", () => {

    const slider = document.querySelector(".moments-slider");
    const prevBtn = document.querySelector(".moments-prev");
    const nextBtn = document.querySelector(".moments-next");

    const scrollAmount = 430;

    function slideNext() {

        const maxScroll = slider.scrollWidth - slider.clientWidth;

        if (slider.scrollLeft >= maxScroll - 10) {
            slider.scrollTo({
                left: 0,
                behavior: "smooth"
            });
        } else {
            slider.scrollBy({
                left: scrollAmount,
                behavior: "smooth"
            });
        }
    }

    // Auto Slide
    let autoSlide = setInterval(slideNext, 3000);

    // Next Button
    nextBtn.addEventListener("click", () => {
        slider.scrollBy({
            left: scrollAmount,
            behavior: "smooth"
        });
    });

    // Prev Button
    prevBtn.addEventListener("click", () => {
        slider.scrollBy({
            left: -scrollAmount,
            behavior: "smooth"
        });
    });

    // Pause on Hover
    slider.addEventListener("mouseenter", () => {
        clearInterval(autoSlide);
    });

    slider.addEventListener("mouseleave", () => {
        autoSlide = setInterval(slideNext, 3000);
    });

});
//A Curated Collection
const slider = document.querySelector(".curated-slider");

document.querySelector(".curated-next").addEventListener("click", () => {
    slider.scrollBy({
        left: 285,
        behavior: "smooth"
    });
});

document.querySelector(".curated-prev").addEventListener("click", () => {
    slider.scrollBy({
        left: -285,
        behavior: "smooth"
    });
});
//product card
/* ============================
   WISHLIST
============================ */

document.querySelectorAll(".wishlist").forEach(btn=>{

    btn.addEventListener("click",()=>{

        const icon=btn.querySelector("i");

        icon.classList.toggle("fa-regular");
        icon.classList.toggle("fa-solid");

        btn.classList.toggle("active");

    });

});

/* ============================
   VIDEO HOVER
============================ */

document.querySelectorAll(".product-video").forEach(video=>{

    video.pause();

    const card=video.closest(".product-card");

    card.addEventListener("mouseenter",()=>{

        document.querySelectorAll(".product-video").forEach(v=>{

            if(v!==video){

                v.pause();

                v.currentTime=0;

            }

        });

        video.play();

    });

    card.addEventListener("mouseleave",()=>{

        video.pause();

        video.currentTime=0;

    });

});

/* ============================
   ADD TO CART
============================ */

document.querySelectorAll(".cart-btn").forEach(btn=>{

    btn.addEventListener("click",()=>{

        btn.innerHTML="✓ Added";

        btn.style.background="#ccefd5";

        setTimeout(()=>{

            btn.innerHTML="Add to Cart";

            btn.style.background="#ffd7df";

        },1500);

    });

});

// =============================
// WISHLIST
// =============================

document.querySelectorAll(".wishlist").forEach((heart) => {

    heart.addEventListener("click", function () {

        const card = this.closest(".product-card");

        const product = {
            name: card.querySelector(".name").innerText,
            price: card.querySelector(".price").childNodes[0].textContent.trim(),
            oldPrice: card.querySelector(".old-price") ?
                card.querySelector(".old-price").innerText : "",
            image: card.querySelector(".main-img").src
        };

        let wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];

        const exists = wishlist.some(item => item.name === product.name);

        if (!exists) {

            wishlist.push(product);

            localStorage.setItem("wishlist", JSON.stringify(wishlist));

            this.innerHTML = "❤️";
            this.style.color = "red";

            alert("Added to Wishlist");

        } else {

            alert("Already in Wishlist");

        }

    });

});