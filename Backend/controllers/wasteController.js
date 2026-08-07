const Prediction = require("../models/prediction");
const cloudinary = require("../config/cloudinary");
const streamifier = require("streamifier");

module.exports.predictWaste = async (req, res) => {

    try {

        if (!req.file) {
            return res.status(400).json({
                success: false,
                message: "Please upload an image"
            });
        }
        
        const {city} = req.body;
        const result = await new Promise((resolve, reject) => {

        const stream = cloudinary.uploader.upload_stream(

        {
            folder: "GreenPulse/WasteImages"
        },

        (error, result) => {

            if (error) return reject(error);

            resolve(result);

        }

    );

    streamifier.createReadStream(req.file.buffer).pipe(stream);

});
    const wasteTypes = [
    "Plastic",
    "Paper",
    "Metal",
    "Glass",
    "Organic"
];

const wasteType = wasteTypes[Math.floor(Math.random() * wasteTypes.length)];

const confidence = (90 + Math.random() * 10).toFixed(2);

const prediction = await Prediction.create({

    user: req.user.id,

    type: "Waste",

    city,

    result: wasteType,

    confidence,

    image: result.secure_url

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