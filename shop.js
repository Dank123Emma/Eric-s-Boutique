document.addEventListener("DOMContentLoaded", () => {
    const addToCartButtons = document.querySelectorAll(".add-to-cart");
    const cartCountElem = document.createElement("span");
    cartCountElem.id = "cart-count";
    cartCountElem.style.marginLeft = "5px";
    const cartLink = document.querySelector('nav ul li a[href="cart.html"]');
    if (cartLink) cartLink.appendChild(cartCountElem);

    // Load existing cart or initialize
    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    function saveCart() {
        localStorage.setItem("cart", JSON.stringify(cart));
        updateCartCount();
    }

    function updateCartCount() {
        const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
        if (cartCountElem) cartCountElem.textContent = `(${totalItems})`;
    }

    updateCartCount();

    addToCartButtons.forEach(button => {
        button.addEventListener("click", () => {
            const loggedInUser = JSON.parse(localStorage.getItem("loggedInUser"));
            if (!loggedInUser) {
                alert("Please sign in to add items to your cart.");
                window.location.href = "signin.html";
                return;
            }

            const productCard = button.closest(".product-card");
            const productId = button.dataset.productId;
            const productName = productCard.querySelector("h4").textContent;
            const productPrice = parseFloat(productCard.querySelector(".price").textContent.replace("$", ""));
            const productImage = productCard.querySelector("img").getAttribute("src"); 

            if (!productId || !productName || isNaN(productPrice) || !productImage) {
                alert("Error: Product details not found.");
                return;
            }

            const existingItem = cart.find(item => item.id === productId);
            if (existingItem) {
                existingItem.quantity += 1;
            } else {
                cart.push({
                    id: productId,
                    name: productName,
                    price: productPrice,
                    image: productImage, 
                    quantity: 1
                });
            }

            saveCart();
            alert(`"${productName}" added to cart!`);
        });
    });
});
