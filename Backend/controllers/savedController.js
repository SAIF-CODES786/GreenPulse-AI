const Prediction = require("../models/prediction");

module.exports.getSavedPredictions = async (req, res) => {

    try {

        const predictions = await Prediction.find({
            user: req.user.id,
            isSaved: true
        }).sort({ createdAt: -1 });

        res.status(200).json({
            success: true,
            predictions
        });

    } catch (err) {

        res.status(500).json({
            success: false,
            message: err.message
        });

    }

};



module.exports.toggleSavePrediction = async (req, res) => {

    try {

        const prediction = await Prediction.findById(req.params.id);

        if (!prediction) {

            return res.status(404).json({
                success: false,
                message: "Prediction not found"
            });

        }

        prediction.isSaved = !prediction.isSaved;

        await prediction.save();

        res.status(200).json({

            success: true,

            isSaved: prediction.isSaved

        });

    }

    catch(err){

        res.status(500).json({

            success:false,

            message:err.message

        });

    }

};