const Prediction = require("../models/prediction");
const axios = require("axios");


module.exports.predictVisibility = async (req, res) => {

    try {

        const { city, fogDensity } = req.body;
        const API_KEY = process.env.WEATHER_API_KEY;

        const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`;

        const weather = await axios.get(url);

  

const flask = await axios.post("http://127.0.0.1:5001/predict", {
    temperature: weather.data.main.temp,
    humidity: weather.data.main.humidity,
    windSpeed: weather.data.wind.speed,
    pressure: weather.data.main.pressure,
    fogDensity: fogDensity
});

const visibility = flask.data.prediction.result;
const category = flask.data.prediction.category;
const recommendation = flask.data.prediction.recommendation;

const prediction = await Prediction.create({

    user: req.user.id,

    type: "Visibility",

    city,

    result: visibility,

    category,

    recommendation

});

       return res.status(200).json({

       success: true,

       prediction

});

    } catch (err) {

        return res.status(500).json({
            success: false,
            message: err.message
        });

    }

};