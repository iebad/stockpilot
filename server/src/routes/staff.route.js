const express = require("express");
const authMiddleware = require("../middlewares/auth.middleware");
const { createStaff } = require("../controllers/staff.controller");
const router = express.Router();

router.post("/create", authMiddleware, createStaff);

module.exports = router;