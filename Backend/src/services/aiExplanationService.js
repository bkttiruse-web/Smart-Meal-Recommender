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