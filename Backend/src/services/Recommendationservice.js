const { calculateMealCalories } = require("./nutritionService");

function filterByBudget(menuItems, budget) {
  return menuItems.filter((item) => item.price <= budget);
}
function calculateCalorieScore(itemCalories, targetCalories) {
  const difference = Math.abs(itemCalories - targetCalories);
  const percentageDifference = difference / targetCalories;

  return Math.max(0, 100 - percentageDifference * 100);
}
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

module.exports = {
  filterByBudget,
  calculateCalorieScore,
  recommendMenuItems,
};
