const express = require("express");
const { createSales, getAllSales, cancelSales } = require("../controllers/sales.controller");
const authMiddleware = require("../middlewares/auth.middleware");
const { authCheck } = require("../controllers/auth.controller");
const checkPermission = require("../middlewares/permission.middleware");
const router = express.Router();

router.post("/sales", authMiddleware, authCheck, checkPermission("sales"), createSales);
router.get("/get-sales", authMiddleware, authCheck, checkPermission("sales"), getAllSales);
router.patch("/cancel-sales/:saleId", authMiddleware, authCheck, checkPermission("sales"), cancelSales);

module.exports = router;