const express = require("express");
const router = express.Router();

const { getWeather } = require("../controllers/weatherController");
const { isLoggedIn } = require("../middleware/authMiddleware");

router.get("/", isLoggedIn, getWeather);

module.exports = router;