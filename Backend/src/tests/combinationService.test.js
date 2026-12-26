const test = require("node:test");
const assert = require("node:assert/strict");

const { getAllRecommendations } = require("../services/recommendationService");

const profile = {
  age: 22,
  sex: "male",
  height_cm: 175,
  weight_kg: 70,
  fitness_goal: "maintenance",
  activity_level: "moderate",
};

const menuItems = [
  { name: "Chicken Salad", price: 500, calories: 580, category: "side" },
  { name: "Chicken Burger", price: 700, calories: 720, category: "main" },
  { name: "Fried Chicken", price: 900, calories: 900, category: "main" },
  { name: "Beef Steak", price: 1500, calories: 650, category: "main" },
  { name: "French Fries", price: 300, calories: 350, category: "side" },
];

// Test individual recommendations and combinations
test("should return both individual items and combinations", () => {
  const results = getAllRecommendations(menuItems, profile, 1000);

  assert.ok(results.some((r) => r.type === "individual"));
  assert.ok(results.some((r) => r.type === "combination"));
});

// Test combination structure
test("should generate combinations containing one main and one side", () => {
  const results = getAllRecommendations(menuItems, profile, 1000);

  const combinations = results.filter((r) => r.type === "combination");

  for (const combination of combinations) {
    assert.equal(combination.items.length, 2);

    assert.equal(
      combination.items.filter((item) => item.category === "main").length,
      1,
    );

    assert.equal(
      combination.items.filter((item) => item.category === "side").length,
      1,
    );
  }
});

// Test combined prices
test("should calculate combination prices correctly", () => {
  const results = getAllRecommendations(menuItems, profile, 1000);

  const combinations = results.filter((r) => r.type === "combination");

  for (const combination of combinations) {
    const expectedPrice = combination.items.reduce(
      (total, item) => total + item.price,
      0,
    );

    assert.equal(combination.total_price, expectedPrice);
  }
});

// Test combined calories
test("should calculate combination calories correctly", () => {
  const results = getAllRecommendations(menuItems, profile, 1000);

  const combinations = results.filter((r) => r.type === "combination");

  for (const combination of combinations) {
    const expectedCalories = combination.items.reduce(
      (total, item) => total + item.calories,
      0,
    );

    assert.equal(combination.total_calories, expectedCalories);
  }
});

// Test budget restrictions
test("should exclude all recommendations above the budget", () => {
  const results = getAllRecommendations(menuItems, profile, 1000);

  assert.ok(results.every((r) => r.total_price <= 1000));
});

// Test ranking
test("should rank all recommendations by suitability score", () => {
  const results = getAllRecommendations(menuItems, profile, 1000);

  for (let i = 0; i < results.length - 1; i++) {
    assert.ok(results[i].suitability_score >= results[i + 1].suitability_score);
  }
});

// Test invalid inputs
test("should reject invalid menu and budget inputs", () => {
  assert.throws(() => getAllRecommendations(null, profile, 1000));
  assert.throws(() => getAllRecommendations(menuItems, profile, 0));
  assert.throws(() => getAllRecommendations(menuItems, profile, -100));
});

// Test empty menu
test("should return an empty array for an empty menu", () => {
  const results = getAllRecommendations([], profile, 1000);

  assert.deepEqual(results, []);
});
