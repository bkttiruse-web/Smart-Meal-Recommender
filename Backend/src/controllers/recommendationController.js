const {
  getUserProfile,
  getRestaurantMenu,
} = require("../services/recommendationDataService");

const { getAllRecommendations } = require("../services/recommendationService");

async function getRecommendations(req, res) {
  try {
    const { restaurantId, budget } = req.body;
