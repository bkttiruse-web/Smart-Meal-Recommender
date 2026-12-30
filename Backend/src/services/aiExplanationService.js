const gemini = require("../config/gemini");

const MODEL = "gemini-3.5-flash-lite";

async function generateRecommendationExplanation(
  recommendations,
  profile,
  targetCalories,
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
RECOMMENDATIONS:
${JSON.stringify(topRecommendations, null, 2)}

INSTRUCTIONS:
- Explain each recommendation briefly.
- Compare its calories with the user's meal target.
- Mention its price and relevant nutritional information.
- Use only the supplied information.
- Never invent ingredients, health benefits, or nutritional values.
- Nutrition values are estimates, not exact measurements.
- Do not claim that a meal guarantees a fitness result.
- Use friendly, simple language.
`;
  const response = await gemini.models.generateContent({
    model: MODEL,
    contents: prompt,
  });
  const explanation = response.text;

  if (!explanation) {
    throw new Error("Gemini returned an empty explanation");
  }

  return explanation.trim();
}

module.exports = {
  generateRecommendationExplanation,
};
