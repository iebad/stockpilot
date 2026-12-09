const express = require("express");
const authMiddleware = require("../middlewares/auth.middleware");
const { authCheck } = require("../controllers/auth.controller");
const { getRevenueAnalytics } = require("../controllers/sales.controller");
const checkPermission = require("../middlewares/permission.middleware");
const router = express.Router();

router.get("/analytics/revenue", authMiddleware, authCheck, checkPermission("analytics", "products"), getRevenueAnalytics);

module.exports = router;