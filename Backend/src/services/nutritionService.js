const GOAL_ADJUSTMENTS = {
  bulking: 250,
  cutting: -300,
  maintenance: 0,
};

function calculateBMR({ weight_kg, height_cm, age, sex }) {
  if (sex === "male") {
    return 10 * weight_kg + 6.25 * height_cm - 5 * age + 5;
  }

  if (sex === "female") {
    return 10 * weight_kg + 6.25 * height_cm - 5 * age - 161;
  }