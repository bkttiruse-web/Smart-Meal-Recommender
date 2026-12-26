const { generateCombinations } = require("../services/recommendationService");
const menuItems = [
  { name: "Chicken Salad", price: 500, calories: 580 },
  { name: "Chicken Burger", price: 700, calories: 720 },
  { name: "French Fries", price: 300, calories: 350 },
  { name: "Beef Steak", price: 1200, calories: 650 },
];
const budget = 1000;
const targetCalories = 785;

const results = generateCombinations(menuItems, budget, targetCalories);
