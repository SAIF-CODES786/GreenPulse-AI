const cityInput = document.getElementById("cityInput");
const searchBtn = document.getElementById("searchBtn");

const weatherCard = document.getElementById("weatherCard");

const weatherIcon = document.getElementById("weatherIcon");
const cityName = document.getElementById("cityName");
const country = document.getElementById("country");
const temperature = document.getElementById("temperature");
const feelsLike = document.getElementById("feelsLike");
const humidity = document.getElementById("humidity");
const windSpeed = document.getElementById("windSpeed");
const condition = document.getElementById("condition");
const description = document.getElementById("description");

searchBtn.addEventListener("click", getWeather);

cityInput.addEventListener("keypress", (e) => {
    if (e.key === "Enter") {
        getWeather();
    }
});

async function getWeather() {

    const city = cityInput.value.trim();

    if (!city) {
        alert("Please enter a city name.");
        return;
    }

    try {

        searchBtn.disabled = true;
        searchBtn.innerHTML = "Loading...";

        const token = localStorage.getItem("token");

        const response = await fetch(
            `http://localhost:8080/api/weather?city=${city}`,
            {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            }
        );

        const data = await response.json();

        if (!response.ok) {
            alert(data.message);
            return;
        }

        const weather = data.weather;

        weatherCard.style.display = "block";

        cityName.textContent = weather.city;
        country.textContent = weather.country;

        temperature.textContent = `${weather.temperature} °C`;
        feelsLike.textContent = `${weather.feelsLike} °C`;
        humidity.textContent = `${weather.humidity}%`;
        windSpeed.textContent = `${weather.windSpeed} m/s`;
        condition.textContent = weather.condition;
        description.textContent = weather.description;

        weatherIcon.src =
        `https://openweathermap.org/img/wn/${weather.icon}@2x.png`;

    } catch (err) {

        alert("Something went wrong.");

        console.error(err.message);

    } finally {

        searchBtn.disabled = false;
        searchBtn.innerHTML =
        `<i class="fa-solid fa-magnifying-glass"></i> Search`;

    }

}