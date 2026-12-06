const express = require("express");
const { userRegister, userLogin, userLogout, authCheck, getCurrentUser, uploadProfilePicture, forgotPassword, verifyResetOTP, resetPassword } = require("../controllers/auth.controller");
const authMiddleware = require("../middlewares/auth.middleware");
const upload = require("../middlewares/upload.middle");
const router = express.Router();

router.post("/register", userRegister);
router.post("/login", userLogin);
router.post("/logout", userLogout);
router.get("/auth/me", authMiddleware, authCheck, getCurrentUser);
router.put("/profile-picture", authMiddleware, upload.single("ProfilePicture") , uploadProfilePicture)
router.post("/forgot-password", authMiddleware, authCheck, forgotPassword);
router.post("/verify-reset-otp", authMiddleware, authCheck, verifyResetOTP);
router.post("/reset-password", authMiddleware, authCheck, resetPassword);

module.exports = router;