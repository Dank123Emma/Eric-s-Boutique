// homepage.js

// Wait for the DOM to fully load
document.addEventListener("DOMContentLoaded", () => {
    console.log("Homepage JS loaded!");

    // --------- Product Carousel ---------
    const carousel = document.querySelector(".carousel");
    const prevBtn = document.querySelector(".carousel-prev");
    const nextBtn = document.querySelector(".carousel-next");

    let currentIndex = 0;

    function updateCarousel() {
        const items = document.querySelectorAll(".carousel-item");
        items.forEach((item, index) => {
            item.style.display = index === currentIndex ? "block" : "none";
        });
    }

    if (carousel) {
        updateCarousel();

        nextBtn.addEventListener("click", () => {
            const items = document.querySelectorAll(".carousel-item");
            currentIndex = (currentIndex + 1) % items.length;
            updateCarousel();
        });

        prevBtn.addEventListener("click", () => {
            const items = document.querySelectorAll(".carousel-item");
            currentIndex = (currentIndex - 1 + items.length) % items.length;
            updateCarousel();
        });
    }

    // --------- Add to Cart ---------
    const addToCartButtons = document.querySelectorAll(".add-to-cart");

    addToCartButtons.forEach(button => {
        button.addEventListener("click", (e) => {
            const productId = e.target.dataset.productId;
            alert(`Product ${productId} added to cart!`);
            // TODO: Integrate with cart system or API
        });
    });

    // --------- Sign In / Sign Up Modal ---------
    const signInBtn = document.querySelector(".sign-in-btn");
    const signUpBtn = document.querySelector(".sign-up-btn");
    const modal = document.querySelector(".auth-modal");
    const closeModal = document.querySelector(".modal-close");

    function openModal(type) {
        if (!modal) return;
        modal.style.display = "block";
        modal.dataset.type = type; // 'sign-in' or 'sign-up'
    }

    function closeModalFunc() {
        if (!modal) return;
        modal.style.display = "none";
        modal.dataset.type = "";
    }

    if (signInBtn) signInBtn.addEventListener("click", () => openModal("sign-in"));
    if (signUpBtn) signUpBtn.addEventListener("click", () => openModal("sign-up"));
    if (closeModal) closeModal.addEventListener("click", closeModalFunc);

    // Close modal when clicking outside content
    window.addEventListener("click", (e) => {
        if (e.target === modal) closeModalFunc();
    });
});

// End of homepage.js
