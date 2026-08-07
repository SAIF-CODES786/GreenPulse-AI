const express = require("express");
const router = express.Router();

const {
    predictAQI,
    getAQIHistory
} = require("../controllers/aqiController");

const { isLoggedIn } = require("../middleware/authMiddleware");

router.post("/predict", isLoggedIn, predictAQI);

router.get("/history", isLoggedIn, getAQIHistory);

module.exports = router;