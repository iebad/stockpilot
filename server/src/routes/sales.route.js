const express = require("express");
const { createSales, getAllSales, cancelSales } = require("../controllers/sales.controller");
const authMiddleware = require("../middlewares/auth.middleware");
const { authCheck } = require("../controllers/auth.controller");
const router = express.Router();

router.post("/sales", authMiddleware, authCheck, createSales);
router.get("/get-sales", authMiddleware, authCheck, getAllSales);
router.patch("/cancel-sales/:saleId", authMiddleware, authCheck, cancelSales);

module.exports = router;