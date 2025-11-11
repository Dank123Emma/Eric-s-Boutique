// contact.js

document.addEventListener("DOMContentLoaded", () => {
    const contactForm = document.getElementById("contactForm");

    if (contactForm) {
        contactForm.addEventListener("submit", (e) => {
            e.preventDefault(); // Prevent actual form submission

            const name = document.getElementById("name").value.trim();
            const email = document.getElementById("email").value.trim();
            const subject = document.getElementById("subject").value.trim();
            const message = document.getElementById("message").value.trim();

            if (name === "" || email === "" || message === "") {
                alert("Please fill in all required fields.");
                return;
            }

            // Placeholder for actual submission logic
            alert(`Thank you, ${name}! Your message has been sent.`);

            // Reset form after submission
            contactForm.reset();
        });
    }
});
