const test = require("node:test");
const assert = require("node:assert/strict");

const {
  recommendMenuItems,
  calculateCalorieScore,
  filterByBudget,
} = require("../services/recommendationService");

const profile = {
  age: 22,
  sex: "male",
  height_cm: 175,
  weight_kg: 70,
  fitness_goal: "maintenance",
  activity_level: "moderate",
};

const menuItems = [
  { name: "Chicken Salad", price: 500, calories: 580 },
  { name: "Chicken Burger", price: 700, calories: 720 },
  { name: "Fried Chicken", price: 900, calories: 900 },
  { name: "Beef Steak", price: 1500, calories: 650 },
];

// Test budget filtering
test("should exclude menu items above the budget", () => {
  const results = filterByBudget(menuItems, 1000);

  assert.equal(results.length, 3);
  assert.ok(results.every((item) => item.price <= 1000));
});

// Test calorie scoring
test("should calculate calorie suitability score correctly", () => {
  assert.equal(calculateCalorieScore(785, 785), 100);
});

// Test individual recommendations
test("should return only affordable recommendations", () => {
  const results = recommendMenuItems(menuItems, profile, 1000);

  assert.equal(results.length, 3);
  assert.ok(results.every((item) => item.price <= 1000));
});

// Test recommendation ranking
test("should rank recommendations from highest to lowest score", () => {
  const results = recommendMenuItems(menuItems, profile, 1000);

  for (let i = 0; i < results.length - 1; i++) {
    assert.ok(results[i].suitability_score >= results[i + 1].suitability_score);
  }
});

// Test invalid budget
test("should reject a zero or negative budget", () => {
  assert.throws(() => recommendMenuItems(menuItems, profile, 0));
  assert.throws(() => recommendMenuItems(menuItems, profile, -100));
});

// Test empty menu
test("should return an empty array when the menu is empty", () => {
  const results = recommendMenuItems([], profile, 1000);

  assert.deepEqual(results, []);
});
