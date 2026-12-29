const express = require("express");
const router = express.Router();

const authenticateUser = require("../middleware/authMiddleware");
const { getProfile } = require("../controllers/profileController");

// Protected profile route

router.get("/", authenticateUser, getProfile);

module.exports = router;
