const {
  calculateBMR,
  calculateDailyCalories,
  calculateMealCalories,
} = require("../services/nutritionService");

const testProfile = {
  age: 22,
  sex: "male",
  height_cm: 175,
  weight_kg: 70,
  fitness_goal: "maintenance",
  activity_level: "moderate",
};
console.log("BMR:", calculateBMR(testProfile));

console.log("Daily Calories:", calculateDailyCalories(testProfile));

console.log("Meal Calories:", calculateMealCalories(testProfile));
