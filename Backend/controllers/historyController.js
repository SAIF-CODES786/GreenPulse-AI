const Prediction = require("../models/prediction");

module.exports.getHistory = async (req, res) => {

    try {

       const history = await Prediction.find({
       user: req.user.id
       }).sort({ createdAt: -1 });

        return res.status(200).json({
            success: true,
            total: history.length,
            history
        });

    } catch (err) {

        return res.status(500).json({
            success: false,
            message: err.message
        });

    }

};