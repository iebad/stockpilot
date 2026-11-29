const express = require("express");
const { addProduct, getAllProducts, getRecentProducts } = require("../controllers/product.controller");
const { authCheck } = require("../controllers/auth.controller");
const authMiddleware = require("../middlewares/auth.middleware");
const router= express.Router();

router.post("/product", authMiddleware, addProduct);
router.get("/get-product", authMiddleware, authCheck, getAllProducts);
router.get("/get-recent-product", authMiddleware, authCheck, getRecentProducts);

module.exports = router;