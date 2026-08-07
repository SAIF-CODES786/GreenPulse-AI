const token = localStorage.getItem("token");

async function loadSavedPredictions() {

    try {

        const response = await fetch(
            "http://localhost:8080/api/saved",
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

        const tbody = document.getElementById("savedTableBody");

        tbody.innerHTML = "";

        data.predictions.forEach((prediction) => {

            tbody.innerHTML += `

            <tr>

                <td>${new Date(prediction.createdAt).toLocaleDateString()}</td>

                <td>${prediction.type}</td>

                <td>${prediction.result}</td>

                <td>${prediction.category || "--"}</td>

                <td>
                    <button
                        onclick="removeSaved('${prediction._id}')">
                        Remove
                    </button>
                </td>

            </tr>

            `;

        });

    }

    catch(err) {

        console.log(err);

    }

}

async function removeSaved(id) {

    try {

        const response = await fetch(

            `http://localhost:8080/api/saved/${id}`,

            {

                method: "PUT",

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

        loadSavedPredictions();

    }

    catch (err) {

        console.log(err);

    }

}

loadSavedPredictions();