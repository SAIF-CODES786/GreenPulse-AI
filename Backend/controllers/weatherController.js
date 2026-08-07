const axios = require("axios");

module.exports.getWeather = async (req, res) => {

    try {

        const city = req.query.city || "Ghaziabad";

        const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${process.env.WEATHER_API_KEY}&units=metric`;

        const response = await axios.get(url);

        const weather = response.data;

        return res.status(200).json({
            success: true,
            weather: {
                city: weather.name,
                country: weather.sys.country,
                temperature: weather.main.temp,
                feelsLike: weather.main.feels_like,
                humidity: weather.main.humidity,
                windSpeed: weather.wind.speed,
                condition: weather.weather[0].main,
                description: weather.weather[0].description,
                icon: weather.weather[0].icon
            }
        });

    } catch (err) {

    if (err.response?.status === 404) {
        return res.status(404).json({
            success: false,
            message: "City not found"
        });
    }

    return res.status(500).json({
        success: false,
        message: err.message
    });

}
};