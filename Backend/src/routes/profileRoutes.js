const express = require("express");
const router = express.Router();

const authenticateUser = require("../middleware/authMiddleware");
const { getProfile } = require("../controllers/profileController");
