// auth.js — handles Sign Up, Sign In, and Logout

document.addEventListener("DOMContentLoaded", function () {
  // SIGN UP FORM HANDLING
  const signupForm = document.getElementById("signupForm");

  if (signupForm) {
    signupForm.addEventListener("submit", function (e) {
      e.preventDefault();

      const name = document.getElementById("name").value.trim();
      const email = document.getElementById("email").value.trim().toLowerCase();
      const username = document.getElementById("username").value.trim();
      const phone = document.getElementById("phone").value.trim();
      const address = document.getElementById("address").value.trim();
      const password = document.getElementById("password").value;
      const confirmPassword = document.getElementById("confirmPassword").value;

      if (!name || !email || !username || !phone || !address || !password || !confirmPassword) {
        alert("Please fill in all fields.");
        return;
      }

      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailPattern.test(email)) {
        alert("Please enter a valid email address.");
        return;
      }

      if (password !== confirmPassword) {
        alert("Passwords do not match.");
        return;
      }

      const existingUsers = JSON.parse(localStorage.getItem("users")) || [];
      const userExists = existingUsers.some(
        (user) => user.email === email || user.username === username
      );

      if (userExists) {
        alert("An account with this email or username already exists.");
        return;
      }

      const newUser = {
        id: Date.now(),
        name,
        email,
        username,
        phone,
        address,
        password,
      };

      existingUsers.push(newUser);
      localStorage.setItem("users", JSON.stringify(existingUsers));
      localStorage.setItem("loggedInUser", JSON.stringify(newUser));

      alert("Account created successfully!");
      window.location.href = "account.html";
    });
  }

  // SIGN IN FORM HANDLING
  const signinForm = document.getElementById("signinForm");

  if (signinForm) {
    signinForm.addEventListener("submit", function (e) {
      e.preventDefault();

      const emailOrUsername = document.getElementById("emailOrUsername").value.trim().toLowerCase();
      const password = document.getElementById("password").value;

      if (!emailOrUsername || !password) {
        alert("Please enter your email/username and password.");
        return;
      }

      const users = JSON.parse(localStorage.getItem("users")) || [];
      const user = users.find(
        (u) =>
          (u.email === emailOrUsername || u.username === emailOrUsername) &&
          u.password === password
      );

      if (!user) {
        alert("Invalid login credentials. Please try again.");
        return;
      }

      localStorage.setItem("loggedInUser", JSON.stringify(user));
      alert("Welcome back, " + user.name + "!");
      window.location.href = "account.html";
    });
  }

  // LOGOUT HANDLING (works on account page)
  const logoutBtn = document.getElementById("logoutBtn");
  if (logoutBtn) {
    logoutBtn.addEventListener("click", function () {
      localStorage.removeItem("loggedInUser");
      alert("You have been logged out.");
      window.location.href = "signin.html";
    });
  }

  // SHOW LOGGED-IN USER INFO (on account.html)
  const accountName = document.getElementById("accountName");
  const accountEmail = document.getElementById("accountEmail");
  const accountUsername = document.getElementById("accountUsername");

  const loggedInUser = JSON.parse(localStorage.getItem("loggedInUser"));

  if (accountName && loggedInUser) {
    accountName.textContent = loggedInUser.name;
    accountEmail.textContent = loggedInUser.email;
    accountUsername.textContent = loggedInUser.username;
  }

  // Redirect if not logged in (on protected pages)
  if (document.body.classList.contains("protected") && !loggedInUser) {
    alert("Please sign in to access your account.");
    window.location.href = "signin.html";
  }
});
