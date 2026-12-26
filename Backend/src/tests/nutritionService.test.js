const test = require("node:test");
const assert = require("node:assert/strict");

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

test("should calculate BMR correctly", () => {
  assert.equal(calculateBMR(testProfile), 1688.75);
});

test("should calculate daily calories correctly", () => {
  assert.equal(calculateDailyCalories(testProfile), 2618);
});

test("should calculate meal calories correctly", () => {
  assert.equal(calculateMealCalories(testProfile), 785);
});
