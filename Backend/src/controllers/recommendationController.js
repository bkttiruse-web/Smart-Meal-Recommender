const {
  getUserProfile,
  getRestaurantMenu,
} = require("../services/recommendationDataService");

const { getAllRecommendations } = require("../services/recommendationService");

async function getRecommendations(req, res) {
  try {
    const { restaurantId, budget } = req.body;
  // Validate request
    const parsedBudget = Number(budget);

    if (!restaurantId || !Number.isFinite(parsedBudget) || parsedBudget <= 0) {
      return res.status(400).json({
        success: false,
        message: "A restaurant ID and valid positive budget are required",
      });
    } // Retrieve user profile and restaurant menu
    const profile = await getUserProfile(req.user.id);
    const menuItems = await getRestaurantMenu(restaurantId);

    // Generate recommendations
    const recommendations = getAllRecommendations(
      menuItems,
      profile,
      parsedBudget
    );