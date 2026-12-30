const express = require("express");
const router = express.Router();

const { getRestaurants } = require("../controllers/restaurantController");

// Get all active restaurants
router.get("/", getRestaurants);

module.exports = router;
