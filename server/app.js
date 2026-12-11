const express = require('express');
const cors = require ("cors");
const authRouter = require('./src/routes/auth.route');
const productRouter = require("./src/routes/product.route");
const salesRouter = require("./src/routes/sales.route");
const contactRouter = require("./src/routes/contact.route");
const staffRouter = require("./src/routes/staff.route");
const analyticsRouter = require("./src/routes/analytics.route");
const notificationRouter = require("./src/routes/notification.route");
const settingsRouter = require("./src/routes/settings.route");
const app = express();
const cookieParser = require("cookie-parser");

app.use("/uploads", express.static("uploads"));
app.use(cookieParser());
app.use(express.json());
app.get("/health", (req, res) => {
    res.status(200).json({
        status: "OK"
    });
});
app.use(express.urlencoded({ extended : false}));
app.use(cors({
    origin : [
    "http://localhost:5173",
    "https://stockpilot-inv.vercel.app"
    ],
    credentials : true,
}))

app.use("/api", authRouter, productRouter, salesRouter, contactRouter, analyticsRouter);
app.use("/api/staff", staffRouter);
app.use("/api/notifications", notificationRouter);
app.use("/api/settings", settingsRouter);

module.exports = app
