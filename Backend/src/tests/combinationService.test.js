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

const results = getAllRecommendations(menuItems, profile, 1000);

console.log("\nAll Recommendations:\n");
console.log("Total:", results.length);
console.log(
  "Individual:",
  results.filter((r) => r.type === "individual").length,
);
console.log(
  "Combinations:",
  results.filter((r) => r.type === "combination").length,
);

results.forEach((result, index) => {
  console.log(`\n${index + 1}. ${result.type.toUpperCase()}`);
  console.log(result.items.map((item) => item.name).join(" + "));
  console.log(`Price: ${result.total_price} ETB`);
  console.log(`Calories: ${result.total_calories} kcal`);
  console.log(`Score: ${result.suitability_score.toFixed(2)}`);
});
