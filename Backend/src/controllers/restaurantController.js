const { getAllRestaurants } = require("../services/restaurantService");

// Get all active restaurants
async function getRestaurants(req, res) {
  try {