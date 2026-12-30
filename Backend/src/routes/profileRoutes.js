const express = require("express");
const router = express.Router();
const authenticateUser = require("../middleware/authMiddleware");
const {
  getProfile,
  updateProfile,
} = require("../controllers/profileController");

// Get the authenticated user's profile
router.get("/", authenticateUser, getProfile);

// Create the authenticated user's profile
router.put("/", authenticateUser, updateProfile);
module.exports = router;
