const express = require("express");
const { authCheck } = require("../controllers/auth.controller");
const authMiddleware = require("../middlewares/auth.middleware");
const { getNotifications } = require("../controllers/notification.controller");
const router= express.Router();

router.get("/", authMiddleware, authCheck, getNotifications);

module.exports = router;