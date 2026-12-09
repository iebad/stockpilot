const express = require("express");
const { addProduct, getAllProducts, getRecentProducts, updateProduct, removeProduct } = require("../controllers/product.controller");
const { authCheck } = require("../controllers/auth.controller");
const authMiddleware = require("../middlewares/auth.middleware");
const checkPermission = require("../middlewares/permission.middleware");
const router= express.Router();

router.post("/product", authMiddleware, authCheck, checkPermission("products"), addProduct);
router.patch("/update-product/:id", authMiddleware, checkPermission("products"), authCheck, updateProduct);
router.delete("/delete-product/:id", authMiddleware, authCheck, checkPermission("products"), removeProduct);
router.get("/get-product", authMiddleware, authCheck, checkPermission("products"), getAllProducts);
router.get("/get-recent-product", authMiddleware, authCheck, checkPermission("products"), getRecentProducts);

module.exports = router;