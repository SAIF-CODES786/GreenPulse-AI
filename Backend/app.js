const express = require("express");
const path = require("path");
const methodOverride = require("method-override");
const cookieParser = require("cookie-parser");
require("dotenv").config();
const authRoutes = require("./routes/auth");
const ExpressError = require("./utils/ExpressError");
const dashboardRoutes = require("./routes/dashboard");
const weatherRoutes = require("./routes/weather");
const aqiRoutes = require("./routes/aqi");
const historyRoutes = require("./routes/history");
const savedRoutes = require("./routes/saved");
const visibilityRoutes = require("./routes/visibility");
const wasteRoutes = require("./routes/waste");
const profileRoutes = require("./routes/profile");
const cors = require("cors");

const dbConnection = require("./config/db");

const app = express();

// Database Connection
dbConnection();

// Middlewares
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(cors({
    origin: [
        "http://127.0.0.1:3000",
        "http://localhost:3000"
    ],
    methods: ["GET", "POST", "PUT", "DELETE"],
    allowedHeaders: ["Content-Type", "Authorization"]
}));
app.use(methodOverride("_method"));
app.use(cookieParser());
app.use("/api/auth", authRoutes);
app.use("/api/dashboard", dashboardRoutes);
app.use("/api/weather", weatherRoutes);
app.use("/api/aqi", aqiRoutes);
app.use("/api/history", historyRoutes);
app.use("/api/saved", savedRoutes);
app.use("/api/visibility", visibilityRoutes);
app.use("/api/waste", wasteRoutes);
app.use("/api/profile", profileRoutes);

// Static Files
app.use(express.static(path.join(__dirname, "../Frontend")));

// Home Route
app.get("/", (req, res) => {
    res.send("🚀 GreenPulse AI Backend Running...");
});



// Server
const PORT = process.env.PORT || 8080;

app.all("/{*any}", (req, res, next) => {
    next(new ExpressError("Page Not Found", 404));
});

app.use((err, req, res, next) => {

    const { statusCode = 500, message = "Something Went Wrong" } = err;

    res.status(statusCode).json({
        success: false,
        message
    });

});

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});