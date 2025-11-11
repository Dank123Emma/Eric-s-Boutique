document.addEventListener("DOMContentLoaded", () => {
    const cartItems = document.getElementById("cartItems");
    const cartSubtotal = document.getElementById("cartSubtotal");
    const cartShipping = document.getElementById("cartShipping");
    const cartTotal = document.getElementById("cartTotal");
    const checkoutBtn = document.getElementById("checkoutBtn");

    const shippingCost = 10;

    // Load cart from localStorage
    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    // Render cart table
    function renderCart() {
        cartItems.innerHTML = "";

        if (cart.length === 0) {
            cartItems.innerHTML = `<tr><td colspan="5">Your cart is empty.</td></tr>`;
            updateTotals();
            return;
        }

        cart.forEach(item => {
            const row = document.createElement("tr");
            row.dataset.productId = item.id;
            row.innerHTML = `
                <td class="product-info">
                    <img src="${item.image}" alt="${item.name}" class="cart-img">
                    <span>${item.name}</span>
                </td>
                <td>$${item.price.toFixed(2)}</td>
                <td><input type="number" class="quantity" value="${item.quantity}" min="1"></td>
                <td class="subtotal">$${(item.price * item.quantity).toFixed(2)}</td>
                <td><button class="remove-btn">Remove</button></td>
            `;
            cartItems.appendChild(row);
        });

        updateTotals();
    }

    // Update subtotal, shipping, total
    function updateTotals() {
        let subtotal = 0;
        cart.forEach(item => subtotal += item.price * item.quantity);

        cartSubtotal.textContent = `$${subtotal.toFixed(2)}`;
        cartShipping.textContent = `$${shippingCost.toFixed(2)}`;
        cartTotal.textContent = `$${(subtotal + shippingCost).toFixed(2)}`;
    }

    // Handle quantity changes
    cartItems.addEventListener("input", e => {
        if (e.target.classList.contains("quantity")) {
            const row = e.target.closest("tr");
            const productId = row.dataset.productId;
            const item = cart.find(i => i.id === productId);
            if (item) {
                item.quantity = parseInt(e.target.value) || 1;
                localStorage.setItem("cart", JSON.stringify(cart));
                renderCart();
            }
        }
    });

    // Handle remove buttons
    cartItems.addEventListener("click", e => {
        if (e.target.classList.contains("remove-btn")) {
            const row = e.target.closest("tr");
            const productId = row.dataset.productId;
            cart = cart.filter(item => item.id !== productId);
            localStorage.setItem("cart", JSON.stringify(cart));
            renderCart();
        }
    });

    // Checkout button
    if (checkoutBtn) {
        checkoutBtn.addEventListener("click", () => {
            const loggedInUser = JSON.parse(localStorage.getItem("loggedInUser"));
            if (!loggedInUser) {
                alert("Please sign in before proceeding to checkout.");
                window.location.href = "signin.html";
                return;
            }

            if (cart.length === 0) {
                alert("Your cart is empty.");
                return;
            }

            window.location.href = "checkout.html";
        });
    }

    // Initial render
    renderCart();
});
