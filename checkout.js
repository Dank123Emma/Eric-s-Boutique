// checkout.js

document.addEventListener("DOMContentLoaded", () => {
    const paymentForm = document.getElementById("paymentForm");
    const paymentMethod = document.getElementById("paymentMethod");
    const cardFields = document.getElementById("cardFields");
    const mobileFields = document.getElementById("mobileFields");

    // Toggle fields based on method
    paymentMethod.addEventListener("change", () => {
        if (paymentMethod.value === "card") {
            cardFields.style.display = "block";
            mobileFields.style.display = "none";
        } else if (paymentMethod.value === "mobile") {
            cardFields.style.display = "none";
            mobileFields.style.display = "block";
        } else {
            cardFields.style.display = "none";
            mobileFields.style.display = "none";
        }
    });

    // Check login
    const loggedIn = localStorage.getItem("loggedIn");
    if (!loggedIn) {
        alert("Please sign in to proceed to checkout.");
        window.location.href = "signin.html";
        return;
    }

    paymentForm.addEventListener("submit", (e) => {
        e.preventDefault();

        const method = paymentMethod.value;
        if (!method) {
            alert("Please select a payment method.");
            return;
        }

        if (method === "card") {
            const name = document.getElementById("cardName").value.trim();
            const number = document.getElementById("cardNumber").value.trim();
            const expiry = document.getElementById("expiry").value.trim();
            const cvv = document.getElementById("cvv").value.trim();

            if (!name || !number || !expiry || !cvv) {
                alert("Please fill in all card details.");
                return;
            }

            if (!/^\d{16}$/.test(number.replace(/\s/g,''))) {
                alert("Card number must be 16 digits.");
                return;
            }

            if (!/^\d{3,4}$/.test(cvv)) {
                alert("CVV must be 3 or 4 digits.");
                return;
            }

            alert("Card payment successful! Thank you for your order.");

        } else if (method === "mobile") {
            const mobileNumber = document.getElementById("mobileNumber").value.trim();
            const provider = document.getElementById("provider").value;

            if (!mobileNumber || !provider) {
                alert("Please fill in all mobile money details.");
                return;
            }

            if (!/^\d{10}$/.test(mobileNumber)) {
                alert("Mobile number must be 10 digits.");
                return;
            }

            alert(`Mobile Money payment successful via ${provider.toUpperCase()}!`);
        }

        // Clear cart after payment
        localStorage.removeItem("cart");
        window.location.href = "thankyou.html";
    });
});
