// ===============================
// Dashboard Integration
// ===============================

function loadProfileImage() {

    const savedImage = localStorage.getItem("profileImage");

    if (!savedImage) return;

    const profileImage = document.getElementById("profileImage");

    if (profileImage) {
        profileImage.src = savedImage;
    }

}

async function loadDashboard() {

    const token = localStorage.getItem("token");

    if (!token) return;

    try {

        const response = await fetch("http://localhost:8080/api/dashboard", {

            method: "GET",

            headers: {
                Authorization: `Bearer ${token}`
            }

        });

        const data = await response.json();

        console.log(data);

        const dashboard = data.dashboard;

document.getElementById("userName").innerText =
    dashboard.userName;

const profileImage = document.getElementById("profileImage");

if (profileImage) {

    profileImage.src =
        dashboard.profileImage ||
        localStorage.getItem("profileImage") ||
        "https://cdn-icons-png.flaticon.com/512/149/149071.png";

}

document.getElementById("historyCount").innerText =
    dashboard.totalPredictions;

document.getElementById("aqiCount").innerText =
    dashboard.aqiCount;

document.getElementById("savedCount").innerText =
    dashboard.savedPredictions;
    
document.getElementById("aqiValue").innerText =
    dashboard.latestAQI?.result || "--";

document.getElementById("aqiStatus").innerText =
    dashboard.latestAQI?.category || "--";

document.getElementById("visibilityValue").innerText =
    dashboard.latestVisibility
        ? dashboard.latestVisibility.result + " km"
        : "--";

document.getElementById("visibilityStatus").innerText =
    dashboard.latestVisibility?.category || "--";

document.getElementById("wasteType").innerText =
    dashboard.latestWaste?.result || "--";

document.getElementById("wasteConfidence").innerText =
    dashboard.latestWaste
        ? dashboard.latestWaste.confidence + "% Confidence"
        : "--";


document.getElementById("recentDate").innerText =
    new Date().toLocaleDateString();

document.getElementById("recentAqi").innerText =
    dashboard.latestAQI?.result || "--";

document.getElementById("recentVisibility").innerText =
    dashboard.latestVisibility
        ? dashboard.latestVisibility.result + " km"
        : "--";

document.getElementById("recentWaste").innerText =
    dashboard.latestWaste?.result || "--";

document.getElementById("recentStatus").innerText = "Completed";

    }



    catch (err) {

        console.log(err);

    }

}

if (window.location.pathname.includes("dashboard.html")) {

    loadDashboard();
    loadProfileImage();


}


