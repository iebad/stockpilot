const express = require("express");
const router = express.Router();
const authMiddleware = require("../middlewares/auth.middleware");
const { authCheck } = require("../controllers/auth.controller");
const createContact = require("../controllers/contact.controller");

router.post("/contact", createContact);

module.exports = router;