async function loadProfile() {

    const token = localStorage.getItem("token");

    if (!token) return;

    try {

        const response = await fetch("http://localhost:8080/api/profile", {

            method: "GET",

            headers: {
                Authorization: `Bearer ${token}`
            }

        });

        const data = await response.json();

        if (!data.success) return;

        const profile = data.profile;

        document.getElementById("profileName").innerText =
            profile.name;
        
        document.getElementById("userName").innerText =
           profile.name;

        document.getElementById("profileEmail").innerText =
            profile.email;

        document.getElementById("profilePhone").innerText =
            profile.phone || "--";

        document.getElementById("profileLocation").innerText =
            profile.location || "--";

        document.getElementById("profileImage").src =
            profile.profileImage ||
            "https://cdn-icons-png.flaticon.com/512/149/149071.png";

        document.getElementById("memberSince").innerText =
            new Date(profile.createdAt).toLocaleDateString();

    } catch (err) {

        console.log(err);

    }

}

if (window.location.pathname.includes("profile.html")) {

    loadProfile();
    loadProfileStats()

}

async function loadProfileStats() {

    const token = localStorage.getItem("token");

    if (!token) return;

    try {

        const response = await fetch("http://localhost:8080/api/dashboard", {
            

            method: "GET",

            headers: {
                Authorization: `Bearer ${token}`
            }

        });
        console.log(response.status);

        const data = await response.json();
        console.log(data);

        if (!data.success) return;

        const dashboard = data.dashboard;

        const activityTable = document.getElementById("recentActivityTable");

if (activityTable) {

    activityTable.innerHTML = "";

    dashboard.recentActivities.forEach((activity) => {

        activityTable.innerHTML += `
        <tr>
            <td>${new Date(activity.createdAt).toLocaleDateString()}</td>
            <td>${activity.type} Prediction</td>
            <td>Completed</td>
        </tr>
        `;

    });

}


const total = dashboard.totalPredictions;

if (total >= 1) {
    document.getElementById("ecoCard").classList.add("active-achievement");
}

if (total >= 50) {
    document.getElementById("explorerCard").classList.add("active-achievement");
}

if (total >= 100) {
    document.getElementById("heroCard").classList.add("active-achievement");
}

        document.getElementById("aqiCount").innerText =
            dashboard.aqiCount;

        document.getElementById("visibilityCount").innerText =
            dashboard.visibilityCount;

        document.getElementById("wasteCount").innerText =
            dashboard.wasteCount;

    } catch (err) {

        console.log(err);

    }

}


const editBtn = document.getElementById("editProfileBtn");
const modal = document.getElementById("editProfileModal");
const closeBtn = document.getElementById("closeModal");

if (editBtn) {

    editBtn.addEventListener("click", () => {

        document.getElementById("editName").value =
            document.getElementById("profileName").innerText;

        document.getElementById("editPhone").value =
            document.getElementById("profilePhone").innerText;

        document.getElementById("editLocation").value =
            document.getElementById("profileLocation").innerText;

        modal.style.display = "flex";

    });

}

if (closeBtn) {

    closeBtn.addEventListener("click", () => {

        modal.style.display = "none";

    });

}

window.addEventListener("click", (e) => {

    if (e.target === modal) {

        modal.style.display = "none";

    }

});



const saveBtn = document.getElementById("saveProfile");

if (saveBtn) {

    saveBtn.addEventListener("click", async () => {

        const token = localStorage.getItem("token");

        const name = document.getElementById("editName").value;
        const phone = document.getElementById("editPhone").value;
        const location = document.getElementById("editLocation").value;

        try {

            const response = await fetch("http://localhost:8080/api/profile", {

                method: "PUT",

                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${token}`
                },

                body: JSON.stringify({
                    name,
                    phone,
                    location
                })

            });

            const data = await response.json();

            if (data.success) {

                alert("Profile Updated Successfully");

                modal.style.display = "none";

                loadProfile();

            } else {

                alert(data.message);

            }

        } catch (err) {

            console.log(err);

        }

    });

}


const uploadBtn = document.getElementById("uploadImageBtn");

if (uploadBtn) {

    uploadBtn.addEventListener("click", async () => {

        const fileInput = document.getElementById("profileImageInput");

        if (!fileInput.files[0]) {

            fileInput.click();
            return;

        }

        const token = localStorage.getItem("token");

        const formData = new FormData();

        formData.append(
            "profileImage",
            fileInput.files[0]
        );

        try {

            const response = await fetch(
                "http://localhost:8080/api/profile/upload-image",
                {

                    method: "PUT",

                    headers: {
                        Authorization: `Bearer ${token}`
                    },

                    body: formData

                }
            );

            const data = await response.json();
if (data.success) {

    alert("Profile Image Updated Successfully");

    localStorage.setItem("profileImage", data.image);

    loadProfile();

}
            

             else {

                alert(data.message);

            }

        } catch (err) {

            console.log(err);

        }

    });

}

const profileImageInput =
document.getElementById("profileImageInput");

if (profileImageInput) {

    profileImageInput.addEventListener("change", () => {

        document.getElementById("uploadImageBtn").click();

    });

}


const changePasswordBtn = document.getElementById("changePasswordBtn");
const changePasswordModal = document.getElementById("changePasswordModal");
const closePasswordModal = document.getElementById("closePasswordModal");

if (changePasswordBtn) {

    changePasswordBtn.addEventListener("click", () => {

        changePasswordModal.style.display = "block";

    });

}

if (closePasswordModal) {

    closePasswordModal.addEventListener("click", () => {

        changePasswordModal.style.display = "none";

    });

}


const updatePasswordBtn = document.getElementById("updatePasswordBtn");

if (updatePasswordBtn) {

    updatePasswordBtn.addEventListener("click", async () => {

        const oldPassword = document.getElementById("oldPassword").value.trim();
        const newPassword = document.getElementById("newPassword").value.trim();
        const confirmPassword = document.getElementById("confirmPassword").value.trim();

        if (!oldPassword || !newPassword || !confirmPassword) {
            return alert("Please fill all fields");
        }

        if (newPassword !== confirmPassword) {
            return alert("Passwords do not match");
        }

        const token = localStorage.getItem("token");

        try {

            const response = await fetch(
                "http://localhost:8080/api/profile/change-password",
                {
                    method: "PUT",
                    headers: {
                        "Content-Type": "application/json",
                        "Authorization": `Bearer ${token}`
                    },
                    body: JSON.stringify({
                        oldPassword,
                        newPassword
                    })
                }
            );

            const data = await response.json();

            if (data.success) {

                alert(data.message);

                changePasswordModal.style.display = "none";

                document.getElementById("oldPassword").value = "";
                document.getElementById("newPassword").value = "";
                document.getElementById("confirmPassword").value = "";

            } else {

                alert(data.message);

            }

        } catch (err) {

            console.error(err);
            alert("Something went wrong");

        }

    });

}