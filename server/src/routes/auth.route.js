const express = require("express");
const { userRegister, userLogin, userLogout, authCheck } = require("../controllers/auth.controller");
const authMiddleware = require("../middlewares/auth.middleware");
const ownerMiddleware = require("../middlewares/owner.middleware");
const router = express.Router();

router.post("/register", userRegister);
router.post("/login", userLogin);
router.post("/logout", userLogout);
router.get("/auth/me", authMiddleware, authCheck);
router.get("/owner", authMiddleware, ownerMiddleware );

module.exports = router;