const cloudinary = require("cloudinary").v2;

cloudinary.config({
    cloud_name: process.env.CLOUD_NAME,
    api_key: process.env.CLOUD_API_KEY,
    api_secret: process.env.CLOUD_API_SECRET
});
console.log("Cloud Name:", process.env.CLOUD_NAME);
console.log("API Key:", process.env.CLOUD_API_KEY);
console.log("Secret Exists:", !!process.env.CLOUD_API_SECRET);
console.log("Secret Length:", process.env.CLOUD_API_SECRET?.length);

module.exports = cloudinary;