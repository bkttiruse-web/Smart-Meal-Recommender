const { calculateMealCalories } = require("./nutritionService");

function filterByBudget(menuItems, budget) {
  return menuItems.filter((item) => item.price <= budget);
}
