const express = require("express");
const router = express.Router();

const { isLoggedIn } = require("../middleware/authMiddleware");
const { predictVisibility } = require("../controllers/visibilityController");

router.post("/predict", isLoggedIn, predictVisibility);

module.exports = router;