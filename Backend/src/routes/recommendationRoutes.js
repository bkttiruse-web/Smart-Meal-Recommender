const express = require("express");
const router = express.Router();

const authenticateUser = require("../middleware/authMiddleware");
const {
  getRecommendations,
} = require("../controllers/recommendationController");

router.post("/", authenticateUser, getRecommendations);

module.exports = router;
