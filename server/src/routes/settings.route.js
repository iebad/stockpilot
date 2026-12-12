const express = require("express");
const authMiddleware = require("../middlewares/auth.middleware");
const { authCheck } = require("../controllers/auth.controller");
const checkPermission = require("../middlewares/permission.middleware");
const { getInventorySettings, updateInventorySettings, getBusiness, updateBusiness, updateTheme } = require("../controllers/settings.controller");
const router = express.Router();

router.get("/inventory", authMiddleware, authCheck, getInventorySettings);
router.patch("/inventory", authMiddleware, authCheck, updateInventorySettings);

router.get("/business", authMiddleware, authCheck, getBusiness);
router.patch("/business", authMiddleware, authCheck, updateBusiness);
router.patch("/theme", authMiddleware, authCheck, updateTheme);

module.exports = router;