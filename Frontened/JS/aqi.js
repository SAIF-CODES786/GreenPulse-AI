const aqiForm = document.getElementById("aqiForm");

if (aqiForm) {

    aqiForm.addEventListener("submit", async (e) => {

        e.preventDefault();

        const token = localStorage.getItem("token");

        const date = document.getElementById("predictionDate").value;

if (!date) {
    alert("Please select Date & Time");
    return;
}

        try {

            const response = await fetch(
                "http://localhost:8080/api/aqi/predict",
                {
                    method: "POST",

                    headers: {
                        "Content-Type": "application/json",
                        Authorization: `Bearer ${token}`
                    },

                    body: JSON.stringify({
                        date
                    })
                }
            );

            const data = await response.json();
            console.log(data);
            console.log( data.prediction);
            

            if (!data.success) {
                alert(data.message);
                return;
            }

            document.getElementById("aqiResult").innerText =
                data.prediction.result;

            document.getElementById("aqiCategory").innerText =
                data.prediction.category;


            const predictionId = data.prediction._id;
            console.log(predictionId);

const btn = document.getElementById("savePredictionBtn");

btn.innerText = "Save Prediction";

btn.onclick = async () => {

    const response = await fetch(

        `http://localhost:8080/api/saved/${predictionId}`,

        {
            method: "PUT",

            headers: {
                Authorization: `Bearer ${token}`
            }
        }

    );

    const result = await response.json();

    if (result.isSaved) {
        btn.innerText = "Saved ✓";
    } else {
        btn.innerText = "Save Prediction";
    }

};


            // AQI Status
document.getElementById("aqiStatus").innerHTML =
`<i class="fa-solid fa-circle"></i> ${data.prediction.category}`;

// Prediction Time
document.getElementById("predictionTime").innerText =
new Date(date).toLocaleString();

// Health Risk
let risk = "--";

if (data.prediction.result <= 50)
    risk = "Low";
else if (data.prediction.result <= 100)
    risk = "Moderate";
else if (data.prediction.result <= 200)
    risk = "High";
else
    risk = "Very High";

document.getElementById("healthRisk").innerText = risk;

// Recommendation
document.getElementById("recommendationList").innerHTML =
`<li><i class="fa-solid fa-circle-check"></i> ${data.prediction.recommendation}</li>`;

            alert("AQI Prediction Successful");
            loadAQIHistory();

        } catch (err) {

            console.log(err);

            alert("Server Error");

        }

    });

}


async function loadAQIHistory() {

    const token = localStorage.getItem("token");

    try {

        const response = await fetch(
            "http://localhost:8080/api/aqi/history",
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

        data.history.forEach((item) => {

            table.innerHTML += `
                <tr>
                    <td>${new Date(item.predictionDate).toLocaleDateString()}</td>
                    <td>${item.city}</td>
                    <td>${item.result}</td>
                    <td>${item.category}</td>
                </tr>
            `;

        });

    } catch (err) {

        console.log(err);

    }

}


loadAQIHistory();