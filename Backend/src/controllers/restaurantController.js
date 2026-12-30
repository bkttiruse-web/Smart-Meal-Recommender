const { getAllRestaurants } = require("../services/restaurantService");

// Get all active restaurants
async function getRestaurants(req, res) {
  try {
    const restaurants = await getAllRestaurants();

    res.status(200).json({
      success: true,
      count: restaurants.length,
      restaurants,
    });
  } catch (error) {
    console.error("Restaurant retrieval error:", error.message);
    res.status(500).json({
      success: false,
      message: "Failed to retrieve restaurants",
    });
  }
}
module.exports = {
  getRestaurants,
};
