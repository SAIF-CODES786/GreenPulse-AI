const token = localStorage.getItem("token");

async function loadHistory() {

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

        if (!data.success) {
            alert(data.message);
            return;
        }

        let aqi = 0;
        let visibility = 0;
        let waste = 0;

        const table = document.getElementById("historyTableBody");
        table.innerHTML = "";

        data.history.forEach((item) => {

            if (item.type === "AQI") aqi++;
            else if (item.type === "Visibility") visibility++;
            else if (item.type === "Waste") waste++;

            table.innerHTML += `
                <tr>
                    <td>${new Date(item.createdAt).toLocaleDateString()}</td>
                    <td>${item.type}</td>
                    <td>${item.result}</td>
                    <td>Completed</td>

                    <td>
                        <button class="view-btn"
                        onclick="showDetails('${item._id}')">
                        <i class="fa-solid fa-eye"></i>
                        View
                        </button>
                    </td>

                </tr>
            `;
        });

        document.getElementById("aqiCount").innerText = aqi;
        document.getElementById("visibilityCount").innerText = visibility;
        document.getElementById("wasteCount").innerText = waste;

        window.historyData = data.history;

    }

    catch (err) {

        console.log(err);

    }

}

function showDetails(id) {

    const item = window.historyData.find(p => p._id === id);

    if (!item) return;

    document.getElementById("detailType").innerText =
        item.type;

    document.getElementById("detailResult").innerText =
        item.result;

    document.getElementById("detailDate").innerText =
        new Date(item.createdAt).toLocaleString();

    document.getElementById("detailStatus").innerText =
        "Completed";

}

loadHistory();