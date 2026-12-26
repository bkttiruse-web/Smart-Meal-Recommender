const GOAL_ADJUSTMENTS = {
  bulking: 250,
  cutting: -300,
  maintenance: 0,
};

const ACTIVITY_MULTIPLIERS = {
  sedentary: 1.2,
  light: 1.375,
  moderate: 1.55,
  very_active: 1.725,
};

function calculateBMR({ weight_kg, height_cm, age, sex }) {
  if (sex === "male") {
    return 10 * weight_kg + 6.25 * height_cm - 5 * age + 5;
  }

  if (sex === "female") {
    return 10 * weight_kg + 6.25 * height_cm - 5 * age - 161;
  }

  throw new Error("Invalid sex value");
}

function calculateDailyCalories(profile) {
  const bmr = calculateBMR(profile);

  const activityMultiplier = ACTIVITY_MULTIPLIERS[profile.activity_level];

  if (activityMultiplier === undefined) {
    throw new Error("Invalid activity level");
  }

  const estimatedMaintenanceCalories = bmr * activityMultiplier;

  const adjustment = GOAL_ADJUSTMENTS[profile.fitness_goal];

  if (adjustment === undefined) {
    throw new Error("Invalid fitness goal");
  }

  return Math.round(estimatedMaintenanceCalories + adjustment);
}

function calculateMealCalories(profile) {
  const dailyCalories = calculateDailyCalories(profile);

  return Math.round(dailyCalories * 0.3);
}

module.exports = {
  calculateBMR,
  calculateDailyCalories,
  calculateMealCalories,
};
