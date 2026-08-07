const express = require("express");
const router = express.Router();

const authController = require("../controllers/authController");
const ExpressError = require("../utils/ExpressError");
const { registerSchema, loginSchema, updateProfileSchema, changePasswordSchema} = require("../validation/authSchema");
const {isLoggedIn} = require("../middleware/authMiddleware");
const upload = require("../middleware/upload");

// Register Validation Middleware
const validateRegister = (req, res, next) => {

    const { error } = registerSchema.validate(req.body);

    if (error) {
        return next(new ExpressError(error.details[0].message, 400));
    }

    next();
};

const validateLogin = (req, res, next) => {

    const { error } = loginSchema.validate(req.body);

    if (error) {
        return next(new ExpressError(error.details[0].message, 400));
    }

    next();
};


const validateUpdateProfile = (req, res, next) => {

    const { error } = updateProfileSchema.validate(req.body);

    if (error) {
        return next(new ExpressError(error.details[0].message, 400));
    }

    next();
};

const validateChangePassword = (req, res, next) => {

    const { error } = changePasswordSchema.validate(req.body);

    if (error) {
        return next(
            new ExpressError(error.details[0].message, 400)
        );
    }

    next();

};

// Register Route
router.post(
    "/register",
    validateRegister,
    authController.register
);

router.post(
    "/login",
    validateLogin,
    authController.login
);


router.get(
    "/profile",
    isLoggedIn,
    authController.profile
);

router.put(
    "/profile",
    isLoggedIn,
    validateUpdateProfile,
    authController.updateProfile
);

router.put(
    "/change-password",
    isLoggedIn,
    validateChangePassword,
    authController.changePassword
);

router.post(
    "/logout",
    isLoggedIn,
    authController.logout
);


router.put(
    "/profile-image",
    isLoggedIn,
    upload.single("profileImage"),
    authController.uploadProfileImage
);

module.exports = router;