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

function calculateBMR(profile) {
  if (!profile || typeof profile !== "object") {
    throw new Error("A valid profile is required");
  }

  const { weight_kg, height_cm, age, sex } = profile;

  if (
    !Number.isFinite(weight_kg) ||
    !Number.isFinite(height_cm) ||
    !Number.isFinite(age) ||
    weight_kg <= 0 ||
    height_cm <= 0 ||
    age <= 0
  ) {
    throw new Error("Age, height, and weight must be positive numbers");
  }

  if (!["male", "female"].includes(sex)) {
    throw new Error("Invalid sex value");
  }

  if (sex === "male") {
    return 10 * weight_kg + 6.25 * height_cm - 5 * age + 5;
  }

  return 10 * weight_kg + 6.25 * height_cm - 5 * age - 161;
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
