
// MOBILE MENU
const menuBtn = document.getElementById("menuBtn");
const navMenu = document.getElementById("navMenu");

menuBtn.addEventListener("click", function () {
    navMenu.classList.toggle("active");

    if (navMenu.classList.contains("active")) {
        menuBtn.innerHTML = "✕";
    } else {
        menuBtn.innerHTML = "☰";
    }
});

// CLOSE MENU AFTER CLICKING
document.querySelectorAll("#navMenu a").forEach(function (link) {
    link.addEventListener("click", function () {
        navMenu.classList.remove("active");
        menuBtn.innerHTML = "☰";
    });
});

// AUTOMATIC COPYRIGHT YEAR
document.getElementById("year").textContent =
    new Date().getFullYear();

// CONTACT FORM - WHATSAPP
document.getElementById("contactForm").addEventListener(
    "submit",
    function (event) {

        event.preventDefault();

        const name = document.getElementById("name").value;
        const phone = document.getElementById("phone").value;
        const message = document.getElementById("message").value;

        // CHANGE THIS TO YOUR WHATSAPP NUMBER
        const whatsappNumber = "919009572703";
        const text =
            "Hello Plywood Corner!" +
            "\nName: " + name +
            "\nPhone: " + phone +
            "\nMessage: " + message;

        const url =
            "https://wa.me/" + whatsappNumber +
            "?text=" + encodeURIComponent(text);

        window.open(url, "_blank");
    }
);
