// account.js
document.addEventListener("DOMContentLoaded", () => {
    const accountInfo = document.getElementById("accountInfo");
    const loggedIn = localStorage.getItem("loggedIn");
    const user = JSON.parse(localStorage.getItem("user"));

    if (!loggedIn || !user) {
        // Not logged in view
        accountInfo.innerHTML = `
            <h2>Welcome to Your Account</h2>
            <p>You are not signed in yet.</p>
            <button class="btn" onclick="window.location.href='signin.html'">Sign In</button>
            <button class="btn" onclick="window.location.href='signup.html'">Create Account</button>
        `;
        return;
    }

    // Logged in view
    accountInfo.innerHTML = `
        <h2>Hello, ${user.name} 👋</h2>
        <p>Email: <strong>${user.email}</strong></p>
        <button class="btn" id="logoutBtn">Sign Out</button>
    `;

    document.getElementById("logoutBtn").addEventListener("click", () => {
        logoutUser();
    });
});
