const express = require("express");
const { userRegister, userLogin, userLogout, authCheck, getCurrentUser, uploadProfilePicture } = require("../controllers/auth.controller");
const authMiddleware = require("../middlewares/auth.middleware");
const upload = require("../middlewares/upload.middle");
const router = express.Router();

router.post("/register", userRegister);
router.post("/login", userLogin);
router.post("/logout", userLogout);
router.get("/auth/me", authMiddleware, authCheck, getCurrentUser);
router.put("/profile-picture", authMiddleware, upload.single("ProfilePicture") , uploadProfilePicture)

module.exports = router;