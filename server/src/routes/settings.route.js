const express = require("express");
const authMiddleware = require("../middlewares/auth.middleware");
const { authCheck } = require("../controllers/auth.controller");
const checkPermission = require("../middlewares/permission.middleware");
const { getInventorySettings, updateInventorySettings } = require("../controllers/settings.controller");
const router = express.Router();

router.get("/inventory", authMiddleware, authCheck, getInventorySettings);
router.patch("/inventory", authMiddleware, authCheck, updateInventorySettings);

module.exports = router;