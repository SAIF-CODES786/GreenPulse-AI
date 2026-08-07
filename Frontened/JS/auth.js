function checkAuth() {

    const token = localStorage.getItem("token");

    if (!token) {

        alert("Please Login First");

        window.location.href = "login.html";

    }

}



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

// ===============================
// Login Form
// ===============================

const loginForm = document.getElementById("loginForm");

if (loginForm) {

    loginForm.addEventListener("submit", async (e) => {

        e.preventDefault();

        const email = document.getElementById("email").value;
        const password = document.getElementById("password").value;

        try {

            const response = await fetch("http://localhost:8080/api/auth/login", {

                method: "POST",

                headers: {
                    "Content-Type": "application/json"
                },

                body: JSON.stringify({
                    email,
                    password
                })

            });

            const data = await response.json();

            if (data.success) {

                localStorage.setItem("token", data.token);

                alert("Login Successful");

                window.location.href = "dashboard.html";

            } else {

                alert(data.message);

            }

        } catch (err) {

            console.error(err);

            alert("Server Error");

        }

    });

}

// ===============================
// Signup Form
// ===============================

const signupForm = document.getElementById("signupForm");

if (signupForm) {

    signupForm.addEventListener("submit", async (e) => {

        e.preventDefault();

        const name = document.getElementById("name").value;
        const email = document.getElementById("signupEmail").value;
        const password = document.getElementById("signupPassword").value;
        const confirmPassword = document.getElementById("confirmPassword").value;

        if (password !== confirmPassword) {
            alert("Passwords do not match");
            return;
        }

        try {

            const response = await fetch("http://localhost:8080/api/auth/register", {

                method: "POST",

                headers: {
                    "Content-Type": "application/json"
                },

                body: JSON.stringify({
                    name,
                    email,
                    password
                })

            });

            const data = await response.json();
if (data.success) {

    localStorage.setItem("token", data.token);

    alert("Account Created Successfully");

    window.location.href = "dashboard.html";

} else {

                alert(data.message);

            }

        } catch (err) {

            console.error(err);

            alert("Server Error");

        }

    });

}


const logoutBtn = document.getElementById("logoutBtn");

if (logoutBtn) {
    logoutBtn.addEventListener("click", () => {

        localStorage.removeItem("token");

        alert("Logged Out Successfully");

        window.location.href = "login.html";

    });
}






