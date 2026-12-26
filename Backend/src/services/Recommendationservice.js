const { calculateMealCalories } = require("./nutritionService");

// Filter menu items based on the user's budget
function filterByBudget(menuItems, budget) {
  return menuItems.filter((item) => item.price <= budget);
}

// Calculate how closely an item's calories match the target
function calculateCalorieScore(itemCalories, targetCalories) {
  const difference = Math.abs(itemCalories - targetCalories);
  const percentageDifference = difference / targetCalories;

  return Math.max(0, 100 - percentageDifference * 100);
}

// Recommend individual menu items
function recommendMenuItems(menuItems, profile, budget) {
  if (!Array.isArray(menuItems)) {
    throw new Error("Menu items must be an array");
  }

  if (!Number.isFinite(budget) || budget <= 0) {
    throw new Error("Budget must be a positive number");
  }

  const targetCalories = calculateMealCalories(profile);

  const affordableItems = filterByBudget(menuItems, budget);

  const recommendations = affordableItems.map((item) => ({
    ...item,
    calorie_difference: Math.abs(item.calories - targetCalories),
    suitability_score: calculateCalorieScore(item.calories, targetCalories),
  }));

  return recommendations.sort(
    (a, b) => b.suitability_score - a.suitability_score,
  );
}

// Generate main + side combinations
function generateCombinations(menuItems, budget, targetCalories) {
  const combinations = [];

  const mainItems = menuItems.filter((item) => item.category === "main");

  const sideItems = menuItems.filter((item) => item.category === "side");

  for (const main of mainItems) {
    for (const side of sideItems) {
      const totalPrice = main.price + side.price;
      const totalCalories = main.calories + side.calories;

      if (totalPrice > budget) {
        continue;
      }

      combinations.push({
        items: [main, side],
        total_price: totalPrice,
        total_calories: totalCalories,
        suitability_score: calculateCalorieScore(totalCalories, targetCalories),
      });
    }
  }

  return combinations.sort((a, b) => b.suitability_score - a.suitability_score);
}

// Combine individual dishes and combinations into one ranked list

function getAllRecommendations(menuItems, profile, budget) {
  if (!Array.isArray(menuItems)) {
    throw new Error("Menu items must be an array");
  }

  if (!Number.isFinite(budget) || budget <= 0) {
    throw new Error("Budget must be a positive number");
  }

  const targetCalories = calculateMealCalories(profile);

  const individualRecommendations = recommendMenuItems(
    menuItems,
    profile,
    budget,
  ).map((item) => ({
    type: "individual",
    items: [item],
    total_price: item.price,
    total_calories: item.calories,
    calorie_difference: Math.abs(item.calories - targetCalories),
    suitability_score: calculateCalorieScore(item.calories, targetCalories),
  }));

  const combinationRecommendations = generateCombinations(
    menuItems,
    budget,
    targetCalories,
  ).map((combination) => ({
    ...combination,
    type: "combination",
    calorie_difference: Math.abs(combination.total_calories - targetCalories),
  }));

  return [...individualRecommendations, ...combinationRecommendations].sort(
    (a, b) => b.suitability_score - a.suitability_score,
  );
}
// Export recommendation functions
module.exports = {
  filterByBudget,
  calculateCalorieScore,
  recommendMenuItems,
  generateCombinations,
  getAllRecommendations,
};
