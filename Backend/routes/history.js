const express = require("express");
const router = express.Router();

const { getHistory } = require("../controllers/historyController");
const { isLoggedIn } = require("../middleware/authMiddleware");

router.get("/", isLoggedIn, getHistory);

module.exports = router;