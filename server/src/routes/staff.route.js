const express = require("express");
const authMiddleware = require("../middlewares/auth.middleware");
const { createStaff, getStaff, updateStaff, deleteStaff } = require("../controllers/staff.controller");
const { authCheck } = require("../controllers/auth.controller");
const router = express.Router();

router.post("/create", authMiddleware, authCheck, createStaff);
router.get("/", authMiddleware, authCheck, getStaff);
router.patch("/:id", authMiddleware, authCheck, updateStaff);
router.delete("/:id", authMiddleware, authCheck, deleteStaff);

module.exports = router;