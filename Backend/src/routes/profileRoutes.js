const express = require("express");
const router = express.Router();
const authenticateUser = require("../middleware/authMiddleware");
const {
  getProfile,
  createProfile,
} = require("../controllers/profileController");

// Get the authenticated user's profile
