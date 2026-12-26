const { generateCombinations } = require("../services/recommendationService");

const menuItems = [
  { name: "Chicken Burger", price: 700, calories: 720, category: "main" },
  { name: "Beef Steak", price: 800, calories: 650, category: "main" },
  { name: "French Fries", price: 300, calories: 350, category: "side" },
  { name: "Green Salad", price: 200, calories: 180, category: "side" },
];

const results = generateCombinations(menuItems, 1000, 785);

console.log("Main + Side combinations:");

results.forEach((combination, index) => {
  console.log(
    `${index + 1}. ${combination.items.map((item) => item.name).join(" + ")}`,
  );
  console.log(`   Price: ${combination.total_price} ETB`);
  console.log(`   Calories: ${combination.total_calories} kcal`);
  console.log(`   Score: ${combination.suitability_score.toFixed(2)}`);
});
