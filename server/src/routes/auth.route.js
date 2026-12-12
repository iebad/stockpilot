const express = require("express");
const { userRegister, userLogin, userLogout, authCheck, getCurrentUser, uploadProfilePicture, forgotPassword, verifyResetOTP, resetPassword, updateProfile, changePassword } = require("../controllers/auth.controller");
const authMiddleware = require("../middlewares/auth.middleware");
const upload = require("../middlewares/upload.middle");
const router = express.Router();

router.post("/register", userRegister);
router.post("/login", userLogin);
router.post("/logout", userLogout);
router.get("/auth/me", authMiddleware, authCheck, getCurrentUser);
router.post("/forgot-password",forgotPassword);
router.post("/verify-reset-otp", verifyResetOTP);
router.post("/reset-password", resetPassword);

router.put("/profile-picture", authMiddleware, upload.single("ProfilePicture") , uploadProfilePicture)
router.patch("/profile/update-info", authMiddleware, authCheck, updateProfile);
router.patch("/profile/change-password", authMiddleware, authCheck, changePassword);

module.exports = router;