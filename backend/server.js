const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const dotenv = require("dotenv");

const requestLogger = require("./middleware/requestLogger");
const authGuard = require("./middleware/authGuard");

const authRoutes = require("./routes/authRoutes");
const restaurantRoutes = require("./routes/restaurantRoutes");
const orderRoutes = require("./routes/orderRoutes");

dotenv.config();

const app = express();


// GLOBAL MIDDLEWARE
app.use(cors());
app.use(express.json());
app.use(requestLogger);


// ROUTES
app.use("/api/v1/auth", authRoutes);

app.use(
    "/api/v1/restaurants",
    restaurantRoutes
);

app.use(
    "/api/v1/orders",
    authGuard,
    orderRoutes
);


// GLOBAL ERROR HANDLER
app.use((err, req, res, next) => {
    console.error(err);

    res.status(500).json({
        success: false,
        message: "Internal server error"
    });
});


// START SERVER
const startServer = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);

        console.log("MongoDB connected");

        app.listen(process.env.PORT, () => {
            console.log(
                `Server running on http://localhost:${process.env.PORT}`
            );
        });

    } catch (error) {
        console.error(
            "MongoDB connection failed:",
            error.message
        );
    }
};

startServer();