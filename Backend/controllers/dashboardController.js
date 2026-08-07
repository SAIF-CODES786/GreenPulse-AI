const User = require("../models/User");
const Prediction = require("../models/prediction");
module.exports.dashboard = async (req, res) => {

    

    try {

        const user = await User.findById(req.user.id).select("-password");

        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User not found"
            });
        }
console.log("Logged in User ID:", req.user.id);





const aqiCount = await Prediction.countDocuments({
    user: req.user.id,
    type: "AQI"
});

const visibilityCount = await Prediction.countDocuments({
    user: req.user.id,
    type: "Visibility"
});

const wasteCount = await Prediction.countDocuments({
    user: req.user.id,
    type: "Waste"
});

        const totalPredictions = await Prediction.countDocuments({
    user: req.user.id
});

console.log("Total Predictions:", totalPredictions);
const savedPredictions = await Prediction.countDocuments({
    user: req.user.id,
    isSaved: true
});

const latestAQI = await Prediction.findOne({
    user: req.user.id,
    type: "AQI"
}).sort({ createdAt: -1 });

const latestVisibility = await Prediction.findOne({
    user: req.user.id,
    type: "Visibility"
}).sort({ createdAt: -1 });

const latestWaste = await Prediction.findOne({
    user: req.user.id,
    type: "Waste"
}).sort({ createdAt: -1 });


const recentActivities = await Prediction.find({
    user: req.user.id
})
.sort({ createdAt: -1 })
.limit(5)
.select("type createdAt");

        return res.status(200).json({
            success: true,

            dashboard: {
                userName: user.name,
                profileImage: user.profileImage,
                location: user.location,

                aqiCount,
                visibilityCount,
                wasteCount,

                totalPredictions,
                savedPredictions,

                latestAQI,
                latestVisibility,
                latestWaste,

                recentActivities

                
            }
        });

    } catch (err) {

        return res.status(500).json({
            success: false,
            message: err.message
        });

    }

};