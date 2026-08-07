const mongoose = require("mongoose");

const dbConnection = async () => {
    try {
        await mongoose.connect(process.env.ATLASDB_URL);

        console.log("✅ MongoDB Connected");

    } catch (err) {

        console.log("❌ MongoDB Connection Failed");

        console.log(err.message);

        process.exit(1);
    }
};

module.exports = dbConnection;