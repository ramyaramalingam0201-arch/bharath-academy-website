// Welcome Message
window.onload = function () {
    console.log("Welcome to Bharath Academy!");
};

// Smooth Scrolling
document.querySelectorAll('nav a, .hero a').forEach(link => {
    link.addEventListener('click', function (event) {
        const href = this.getAttribute('href');

        if (href && href.startsWith('#')) {
            const target = document.querySelector(href);

            if (target) {
                event.preventDefault();
                target.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        }
    });
});

// WhatsApp Enquiry Form
const contactForm = document.getElementById("contactForm");

if (contactForm) {
    contactForm.addEventListener("submit", function (event) {
        event.preventDefault();

        const name = document.getElementById("studentName").value.trim();
        const phone = document.getElementById("phone").value.trim();
        const email = document.getElementById("email").value.trim();
        const course = document.getElementById("course").value;
        const message = document.getElementById("message").value.trim();

        const academyNumber = "919952808156";

        const whatsappMessage =
            "New Student Enquiry - Bharath Academy\n\n" +
            "Name: " + name + "\n" +
            "Phone: " + phone + "\n" +
            "Email: " + email + "\n" +
            "Course: " + course + "\n" +
            "Message: " + (message || "No additional message");

        const whatsappURL =
            "https://wa.me/" + academyNumber +
            "?text=" + encodeURIComponent(whatsappMessage);

        window.open(whatsappURL, "_blank");
    });
}