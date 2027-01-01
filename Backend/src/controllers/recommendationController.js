const {
  getUserProfile,
  getRestaurantMenu,
} = require("../services/recommendationDataService");

const { getAllRecommendations } = require("../services/recommendationService");

const { calculateMealCalories } = require("../services/nutritionService");

const {
  generateRecommendationExplanation,
} = require("../services/aiExplanationService");

async function getRecommendations(req, res) {
  try {
    const { restaurantId, budget } = req.body;
    const parsedBudget = Number(budget);

    const isValidRestaurantId =
      typeof restaurantId === "string" &&
      /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(
        restaurantId,
      );
    const isValidBudget =
      budget !== undefined &&
      budget !== null &&
      budget !== "" &&
      Number.isFinite(parsedBudget) &&
      parsedBudget > 0;
    if (!isValidRestaurantId || !isValidBudget) {
      return res.status(400).json({
        success: false,
        message: "A valid restaurant ID and positive budget are required",
      });
    }
    {
      return res.status(400).json({
        success: false,
        message: "A restaurant ID and valid positive budget are required",
      });
    }

    // Retrieve user profile and restaurant menu
    const profile = await getUserProfile(req.user.id);
    const menuItems = await getRestaurantMenu(restaurantId);
    const isValidProfile =
      Number.isFinite(profile.age) &&
      profile.age > 0 &&
      ["male", "female"].includes(profile.sex) &&
      Number.isFinite(profile.height_cm) &&
      profile.height_cm > 0 &&
      Number.isFinite(profile.weight_kg) &&
      profile.weight_kg > 0 &&
      ["bulking", "cutting", "maintenance"].includes(profile.fitness_goal) &&
      ["sedentary", "light", "moderate", "very_active"].includes(
        profile.activity_level,
      );
    if (!isValidProfile) {
      return res
        .status(400)
        .json({
          success: false,
          message:
            "Please complete your profile with valid age, sex, height, weight, fitness goal, and activity level.",
        });
    }

    // Generate recommendations using the existing engine
    const recommendations = getAllRecommendations(
      menuItems,
      profile,
      parsedBudget,
    );

    const targetCalories = calculateMealCalories(profile);

    // Generate AI explanation
    let explanation = "AI explanation is temporarily unavailable.";
    let aiExplanationAvailable = false;

    try {
      explanation = await generateRecommendationExplanation(
        recommendations,
        profile,
        targetCalories,
      );

      aiExplanationAvailable = true;
    } catch (aiError) {
      console.error("AI explanation error:", aiError.message);
    }

    res.status(200).json({
      success: true,
      restaurant_id: restaurantId,
      budget: parsedBudget,
      target_calories: targetCalories,
      count: recommendations.length,
      recommendations,
      explanation,
      ai_explanation_available: aiExplanationAvailable,
    });
  } catch (error) {
    console.error("Recommendation error:", error.message);

    res.status(500).json({
      success: false,
      message: "Failed to generate recommendations",
    });
  }
}

module.exports = {
  getRecommendations,
};
