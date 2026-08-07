const express = require("express");
const router = express.Router();

const upload = require("../middleware/upload");
const { isLoggedIn } = require("../middleware/authMiddleware");
const { predictWaste } = require("../controllers/wasteController");

router.post("/predict", isLoggedIn, upload.single("image"), predictWaste);

module.exports = router;