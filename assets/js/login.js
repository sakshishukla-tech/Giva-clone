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
/* ===========================
   LOGIN PAGE JS
=========================== */

const mobileInput = document.getElementById("mobile");
const otpBtn = document.querySelector(".otp-btn");

otpBtn.addEventListener("click", () => {

    const mobile = mobileInput.value.trim();

    // Empty
    if (mobile === "") {
        alert("Please enter your mobile number.");
        mobileInput.focus();
        return;
    }

    // Only digits
    if (!/^[0-9]+$/.test(mobile)) {
        alert("Only numbers are allowed.");
        mobileInput.focus();
        return;
    }

    // Must be 10 digits
    if (mobile.length !== 10) {
        alert("Please enter a valid 10-digit mobile number.");
        mobileInput.focus();
        return;
    }

    // Success
    alert("OTP sent successfully to +91 " + mobile);

    // Redirect (optional)
    // window.location.href = "otp.html";

});


/* ===========================
   ENTER KEY SUPPORT
=========================== */

mobileInput.addEventListener("keydown", function(e){

    if(e.key === "Enter"){
        otpBtn.click();
    }

});


/* ===========================
   ONLY ALLOW NUMBERS
=========================== */

mobileInput.addEventListener("input", function(){

    this.value = this.value.replace(/[^0-9]/g, "");

});