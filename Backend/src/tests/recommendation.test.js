const { recommendMenuItems } = require("../services/recommendationService");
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
