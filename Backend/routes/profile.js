const express = require("express");
const router = express.Router();
const upload = require("../middleware/upload");
const authController = require("../controllers/authController");

const { isLoggedIn } = require("../middleware/authMiddleware");

const profileController = require("../controllers/profileController");

router.get("/", isLoggedIn, profileController.getProfile);

router.put("/", isLoggedIn, profileController.updateProfile);

router.put(
    "/change-password",
    isLoggedIn,
    profileController.changePassword
);


router.put(
    "/upload-image",
    isLoggedIn,
    upload.single("profileImage"),
    authController.uploadProfileImage
);

module.exports = router;