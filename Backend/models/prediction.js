const mongoose = require("mongoose");

const predictionSchema = new mongoose.Schema({

    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    },

    type: {
        type: String,
        enum: ["AQI", "Visibility", "Waste"],
        required: true
    },

    city: {
        type: String,
        required: true
    },

    predictionDate: {
    type: Date
},

    result: {
        type: mongoose.Schema.Types.Mixed,
        required: true
    },

    category: {
        type: String
    },

    recommendation: {
        type: String
    },

    confidence: {
        type: Number,
        default: null
    },

    image: {
        type: String,
        default: null
    },

    isSaved: {
        type: Boolean,
        default: false
    }

}, {
    timestamps: true
});

module.exports = mongoose.model("Prediction", predictionSchema);