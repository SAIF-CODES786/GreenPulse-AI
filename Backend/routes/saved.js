const express = require("express");
const router = express.Router();

const {
    getSavedPredictions,
    toggleSavePrediction
} = require("../controllers/savedController");

const { isLoggedIn } = require("../middleware/authMiddleware");

router.get("/", isLoggedIn, getSavedPredictions);

router.put("/:id", isLoggedIn, toggleSavePrediction);

module.exports = router;