const axios = require("axios");
const Prediction = require("../models/prediction");

module.exports.predictAQI = async (req, res) => {

    try {

        const { date } = req.body;

        // Demo Prediction
    const currentDate = new Date()
    .toISOString()
    .slice(0, 19)
    .replace("T", " ");

const flaskResponse = await axios.post(
    "http://127.0.0.1:5000/predict",
    {
        date
    }
);


const aqi = Math.round(flaskResponse.data.aqi);

        let category = "";
        let recommendation = "";

        if (aqi <= 50) {
            category = "Good";
            recommendation = "Air quality is good.";
        }

        else if (aqi <= 100) {
            category = "Moderate";
            recommendation = "Safe for most people.";
        }

        else if (aqi <= 200) {
            category = "Poor";
            recommendation = "Wear a mask outdoors.";
        }

        else {
            category = "Very Poor";
            recommendation = "Avoid outdoor activities.";
        }
        console.log("Prediction User ID:", req.user.id);
        const prediction = await Prediction.create({

            user: req.user.id,

            type: "AQI",

            predictionDate: date,

            result: aqi,

            category,

             recommendation

        });

        return res.status(200).json({

            success: true,
            prediction

        });

    }

    catch (err) {

        return res.status(500).json({

            success: false,
            message: err.message

        });

    }

};




module.exports.getAQIHistory = async (req, res) => {

    try {

        const history = await Prediction.find({

            user: req.user.id,
            type: "AQI"

        }).sort({ createdAt: -1 });

        return res.status(200).json({

            success: true,
            history

        });

    } catch (err) {

        return res.status(500).json({

            success: false,
            message: err.message

        });

    }

};