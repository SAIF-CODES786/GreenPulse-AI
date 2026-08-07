const visibilityForm = document.getElementById("visibilityForm");

if (visibilityForm) {

    visibilityForm.addEventListener("submit", async (e) => {

        e.preventDefault();

        const token = localStorage.getItem("token");

        const city = document.getElementById("cityName").value;
const temperature = Number(document.getElementById("temperature").value);
const humidity = Number(document.getElementById("humidity").value);
const windSpeed = Number(document.getElementById("windSpeed").value);
const pressure = Number(document.getElementById("pressure").value);
const fogDensity = Number(document.getElementById("fogDensity").value);

        if (!city) {
            alert("Please enter city name");
            return;
        }

        try {

            const response = await fetch(
                "http://localhost:8080/api/visibility/predict",
                {
                    method: "POST",

                    headers: {
                        "Content-Type": "application/json",
                        Authorization: `Bearer ${token}`
                    },

                    body: JSON.stringify({
    city,
    temperature,
    humidity,
    windSpeed,
    pressure,
    fogDensity
})
                }
            );

            const data = await response.json();

            if (!data.success) {
                alert(data.message);
                return;
            }

            document.getElementById("visibilityResult").innerText =
                data.prediction.result + " km";

            document.getElementById("visibilityStatus").innerHTML =
                `<i class="fa-solid fa-circle"></i> ${data.prediction.category}`;


            const status = document.getElementById("visibilityStatus");

status.classList.remove(
    "excellent",
    "good",
    "moderate",
    "poor"
);

switch (data.prediction.category) {

    case "Excellent":
        status.classList.add("excellent");
        break;

    case "Good":
        status.classList.add("good");
        break;

    case "Moderate":
        status.classList.add("moderate");
        break;

    case "Poor":
        status.classList.add("poor");
        break;
}

            document.getElementById("visibilityLevel").innerText =
                data.prediction.category;

            let drivingCondition;

if (data.prediction.result >= 8) {
    drivingCondition = "Safe";
}
else if (data.prediction.result >= 5) {
    drivingCondition = "Drive Carefully";
}
else {
    drivingCondition = "Unsafe";
}

document.getElementById("drivingCondition").innerText = drivingCondition;

            document.getElementById("predictionTime").innerText =
                new Date().toLocaleString();

            document.getElementById("recommendationList").innerHTML =
                `<li><i class="fa-solid fa-circle-check"></i> ${data.prediction.recommendation}</li>`;

            alert("Visibility Prediction Successful");

            loadHistory();

        } catch (err) {

            console.log(err);

            alert("Server Error");

        }

    });

}

async function loadHistory() {

    const token = localStorage.getItem("token");

    try {

        const response = await fetch(
            "http://localhost:8080/api/history",
            {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            }
        );

        const data = await response.json();

        if (!data.success) return;

        const table = document.getElementById("historyTable");

        table.innerHTML = "";

        data.history
            .filter(item => item.type === "Visibility")
            .forEach(item => {

                table.innerHTML += `
                    <tr>
                        <td>${new Date(item.createdAt).toLocaleDateString()}</td>
                        <td>${item.city}</td>
                        <td>${item.result} km</td>
                        <td>${item.category}</td>
                        <td>Completed</td>
                    </tr>
                `;

            });

    } catch (err) {

        console.log(err);

    }

}

loadHistory();