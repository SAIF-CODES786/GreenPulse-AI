const User = require("../models/user");

module.exports.getProfile = async (req, res) => {

    try {

        const user = await User.findById(req.user.id).select("-password");

        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User not found"
            });
        }

        return res.status(200).json({
            success: true,
            profile: user
        });

    } catch (err) {

        return res.status(500).json({
            success: false,
            message: err.message
        });

    }

};


module.exports.updateProfile = async (req, res) => {

    try {

        const { name, phone, location } = req.body;

        const user = await User.findByIdAndUpdate(

            req.user.id,

            {
                name,
                phone,
                location
            },

            {
                new: true,
                runValidators: true
            }

        ).select("-password");

        return res.status(200).json({

            success: true,
            message: "Profile Updated Successfully",

            profile: user

        });

    } catch (err) {

        return res.status(500).json({

            success: false,
            message: err.message

        });

    }

};

const bcrypt = require("bcryptjs");

module.exports.changePassword = async (req, res) => {
    try {

        const { oldPassword, newPassword } = req.body;

        if (!oldPassword || !newPassword) {
            return res.status(400).json({
                success: false,
                message: "All fields are required"
            });
        }

        const user = await User.findById(req.user.id);

        const isMatch = await bcrypt.compare(oldPassword, user.password);

        if (!isMatch) {
            return res.status(400).json({
                success: false,
                message: "old Password is incorrect"
            });
        }

        const hashedPassword = await bcrypt.hash(newPassword, 10);

        user.password = hashedPassword;

        await user.save();

        return res.status(200).json({
            success: true,
            message: "Password Changed Successfully"
        });

    } catch (err) {

        return res.status(500).json({
            success: false,
            message: err.message
        });

    }
};