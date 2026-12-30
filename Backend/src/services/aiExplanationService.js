const gemini = require("../config/gemini");

const MODEL = "gemini-3.5-flash-lite";

async function generateRecommendationExplanation(
  recommendations,
  profile,
  targetCalories
) {
  if (!Array.isArray(recommendations) || recommendations.length === 0) {
    return "No suitable meals were found within your budget.";
  }
  const topRecommendations = recommendations.slice(0, 3).map((item) => ({
    type: item.type,
    items: item.items.map((menuItem) => ({
      name: menuItem.name,
      price: menuItem.price,
      calories: menuItem.calories,
      protein_g: menuItem.protein_g,
      carbohydrates_g: menuItem.carbohydrates_g,
      fat_g: menuItem.fat_g,
    })),
    total_price: item.total_price,
    total_calories: item.total_calories,
  }));

  const prompt = `
You are a meal recommendation assistant.

Explain why these meals may suit the user's nutritional target.

USER PROFILE:
Fitness goal: ${profile.fitness_goal}
Daily activity: ${profile.activity_level}
Target calories for this meal: ${targetCalories} kcal.
