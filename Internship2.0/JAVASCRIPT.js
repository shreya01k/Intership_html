// LOGIN 

const loginForm = document.getElementById("loginForm");

if (loginForm) {

    window.addEventListener("load", () => {

        const savedEmail = localStorage.getItem("rememberEmail");

        if (savedEmail) {
            document.getElementById("loginEmail").value = savedEmail;
            document.getElementById("remember").checked = true;
        }

    });

    loginForm.addEventListener("submit", function (e) {

        e.preventDefault();

        const email = document.getElementById("loginEmail").value.trim();
        const password = document.getElementById("loginPassword").value;

        if (email === "" || password === "") {
            alert("Please fill all fields.");
            return;
        }

        const users = JSON.parse(localStorage.getItem("users")) || {};

        if (!users[email]) {
            alert("Account not found!");
            return;
        }

        if (users[email].password !== password) {
            alert("Incorrect password!");
            return;
        }

        if (document.getElementById("remember").checked) {
            localStorage.setItem("rememberEmail", email);
        } else {
            localStorage.removeItem("rememberEmail");
        }

        localStorage.setItem("loggedInUser", email);
        localStorage.setItem("isLoggedIn", "true");

        alert("Login Successful!");

        window.location.href = "overview_page.html";

    });

}


//  SIGNUP 

const signupForm = document.getElementById("signupForm");

if (signupForm) {

    signupForm.addEventListener("submit", function (e) {

        e.preventDefault();

        const firstName = document.getElementById("firstName").value.trim();
        const lastName = document.getElementById("lastName").value.trim();
        const email = document.getElementById("signupEmail").value.trim();
        const password = document.getElementById("signupPassword").value;
        const confirmPassword = document.getElementById("confirmPassword").value;
        const terms = document.getElementById("terms");

        if (
            firstName === "" ||
            lastName === "" ||
            email === "" ||
            password === "" ||
            confirmPassword === ""
        ) {
            alert("Please fill all fields.");
            return;
        }

        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailPattern.test(email)) {
            alert("Enter a valid email.");
            return;
        }

        if (password.length < 8) {
            alert("Password must contain at least 8 characters.");
            return;
        }

        if (password !== confirmPassword) {
            alert("Passwords do not match.");
            return;
        }

        if (!terms.checked) {
            alert("Please accept Terms & Conditions.");
            return;
        }

        let users = JSON.parse(localStorage.getItem("users")) || {};

        if (users[email]) {
            alert("Email already registered.");
            return;
        }

        users[email] = {
            firstName,
            lastName,
            password
        };

        localStorage.setItem("users", JSON.stringify(users));

        alert("Account Created Successfully!");

        window.location.href = "Login.html";

    });

}


//  DASHBOARD 
const userName = document.getElementById("userName");

if (userName) {

    const email = localStorage.getItem("loggedInUser");

    const users = JSON.parse(localStorage.getItem("users")) || {};

    if (!email || !users[email]) {

        window.location.href = "Login.html";

    } else {

        userName.innerText =
            users[email].firstName + " " + users[email].lastName;

    }

}


// LOGOUT

const logoutBtn = document.getElementById("logoutBtn");

if (logoutBtn) {

    logoutBtn.addEventListener("click", function () {

        localStorage.removeItem("loggedInUser");
        localStorage.removeItem("isLoggedIn");

        alert("Logged Out Successfully.");

        window.location.href = "Login.html";

    });

}