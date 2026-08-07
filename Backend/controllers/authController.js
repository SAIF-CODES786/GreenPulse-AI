const User = require("../models/User");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const cloudinary = require("../config/cloudinary");
const streamifier = require("streamifier");

module.exports.register = async (req, res) => {

    try {

        const { name, email, password, phone } = req.body;

        // Check Existing User
        const existingUser = await User.findOne({ email });

        if (existingUser) {
            return res.status(400).json({
                success: false,
                message: "Email already registered"
            });
        }

        // Hash Password
        const hashedPassword = await bcrypt.hash(password, 10);

        // Create User
        const user = new User({
            name,
            email,
            password: hashedPassword,
            phone
        });

        await user.save();

        const token = jwt.sign(
       {
        id: user._id,
        email: user.email
       },
       process.env.JWT_SECRET,
       {
        expiresIn: "7d"
      }
  );

        return res.status(201).json({
    success: true,
    message: "User Registered Successfully",
    token
});

    } catch (err) {

        return res.status(500).json({
            success: false,
            message: err.message
        });

    }

};

module.exports.login = async (req, res) => {

    try {

        const { email, password } = req.body;

        // Check User
        const user = await User.findOne({ email });

        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User not found"
            });
        }

        // Compare Password
    const isMatch = await bcrypt.compare(password, user.password);

if (!isMatch) {
    return res.status(401).json({
        success: false,
        message: "Invalid Password"
    });
}

const token = jwt.sign(
    {
        id: user._id,
        email: user.email
    },
    process.env.JWT_SECRET,
    {
        expiresIn: "7d"
    }
);

        return res.status(200).json({
            success: true,
            message: "Login Successful",
            token 
        });

    } catch (err) {

        return res.status(500).json({
            success: false,
            message: err.message
        });

    }

};


module.exports.profile = async (req, res) => {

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
            user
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

        const updatedUser = await User.findByIdAndUpdate(
            req.user.id,
            {
                name,
                phone,
                location
            },
            {
                new: true
            }
        ).select("-password");

        return res.status(200).json({
            success: true,
            message: "Profile Updated Successfully",
            user: updatedUser
        });

    } catch (err) {

        return res.status(500).json({
            success: false,
            message: err.message
        });

    }

};


module.exports.changePassword = async (req, res) => {

    try {

        const { oldPassword, newPassword } = req.body;
        if (newPassword.length < 6) {
    return res.status(400).json({
        success: false,
        message: "Password must be at least 6 characters"
    });
}

        const user = await User.findById(req.user.id);

        const isMatch = await bcrypt.compare(
            oldPassword,
            user.password
        );

        if (!isMatch) {
            return res.status(401).json({
                success: false,
                message: "Old Password Incorrect"
            });
        }

        const hashedPassword = await bcrypt.hash(
            newPassword,
            10
        );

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


module.exports.logout = async (req, res) => {

    try {

        return res.status(200).json({
            success: true,
            message: "Logout Successful"
        });

    } catch (err) {

        return res.status(500).json({
            success: false,
            message: err.message
        });

    }

};


module.exports.uploadProfileImage = async (req, res) => {

    try {

        if (!req.file) {
            return res.status(400).json({
                success: false,
                message: "Please upload an image"
            });
        }

        const result = await new Promise((resolve, reject) => {

            const stream = cloudinary.uploader.upload_stream(
                {
                    folder: "GreenPulse/ProfileImages"
                },
                (error, result) => {

                    if (error) return reject(error);

                    resolve(result);
                }
            );

            streamifier.createReadStream(req.file.buffer).pipe(stream);

        });

        const updatedUser = await User.findByIdAndUpdate(
            req.user.id,
            {
                profileImage: result.secure_url
            },
            {
                new: true
            }
        ).select("-password");

        return res.status(200).json({
            success: true,
            message: "Profile Image Uploaded Successfully",
            image: result.secure_url,
            user: updatedUser
        });

    } catch (err) {
        console.log(err.response);
        console.log(err);
        return res.status(500).json({
            success: false,
            message: err.message
        });

    }

};