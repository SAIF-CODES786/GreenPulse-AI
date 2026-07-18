// ===============================
// Login Password Show / Hide
// ===============================

const password = document.getElementById("password");
const togglePassword = document.getElementById("togglePassword");

if (password && togglePassword) {
    togglePassword.addEventListener("click", () => {

        if (password.type === "password") {
            password.type = "text";
            togglePassword.textContent = "🙈";
        } else {
            password.type = "password";
            togglePassword.textContent = "👁️";
        }

    });
}


// ===============================
// Signup Password Show / Hide
// ===============================

const signupPassword = document.getElementById("signupPassword");
const toggleSignupPassword = document.getElementById("toggleSignupPassword");

if (signupPassword && toggleSignupPassword) {

    toggleSignupPassword.addEventListener("click", () => {

        if (signupPassword.type === "password") {
            signupPassword.type = "text";
            toggleSignupPassword.textContent = "🙈";
        } else {
            signupPassword.type = "password";
            toggleSignupPassword.textContent = "👁️";
        }

    });

}


// ===============================
// Confirm Password Show / Hide
// ===============================

const confirmPassword = document.getElementById("confirmPassword");
const toggleConfirmPassword = document.getElementById("toggleConfirmPassword");

if (confirmPassword && toggleConfirmPassword) {

    toggleConfirmPassword.addEventListener("click", () => {

        if (confirmPassword.type === "password") {
            confirmPassword.type = "text";
            toggleConfirmPassword.textContent = "🙈";
        } else {
            confirmPassword.type = "password";
            toggleConfirmPassword.textContent = "👁️";
        }

    });

}


// ===============================
// Login Form
// ===============================

const loginForm = document.getElementById("loginForm");

if (loginForm) {

    loginForm.addEventListener("submit", function (e) {

        e.preventDefault();

        window.location.href = "dashboard.html";

    });

}


// ===============================
// Signup Form
// ===============================

const signupForm = document.getElementById("signupForm");

if (signupForm) {

    signupForm.addEventListener("submit", function (e) {

        e.preventDefault();

        alert("Account Created Successfully!");

        window.location.href = "dashboard.html";

    });

}


document.getElementById("aqiBtn").addEventListener("click", () => {
    window.location.href = "aqi.html";
});