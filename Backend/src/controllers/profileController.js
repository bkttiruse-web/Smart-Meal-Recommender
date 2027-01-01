const supabase = require("../config/supabase");

// Get the authenticated user's profile
async function getProfile(req, res) {
  try {
    const { data, error } = await supabase
      .from("profiles")
      .select("*")
      .eq("id", req.user.id)
      .single();
    if (error) {
      if (error.code === "PGRST116") {
        return res.status(404).json({
          success: false,
          message: "Profile not found",
        });
      }
      throw error;
    }

    res.status(200).json({
      success: true,
      profile: data,
    });
  } catch (error) {
    console.error("Profile retrieval error:", error.message);

    res.status(500).json({
      success: false,
      message: "Failed to retrieve profile",
    });
  }
}
async function updateProfile(req, res) {
  try {
    const { age, sex, height_cm, weight_kg, fitness_goal, activity_level } =
      req.body;
    const isValidProfile =
      Number.isInteger(age) &&
      age > 0 &&
      ["male", "female"].includes(sex) &&
      Number.isFinite(height_cm) &&
      height_cm > 0 &&
      Number.isFinite(weight_kg) &&
      weight_kg > 0 &&
      ["bulking", "cutting", "maintenance"].includes(fitness_goal) &&
      ["sedentary", "light", "moderate", "very_active"].includes(
        activity_level,
      );
    if (!isValidProfile) {
      return res.status(400).json({
        success: false,
        message: "Please provide valid values for all profile fields.",
      });
    }
    const { data, error } = await supabase
      .from("profiles")
      .update({
        age,
        sex,
        height_cm,
        weight_kg,
        fitness_goal,
        activity_level,
        updated_at: new Date().toISOString(),
      })
      .eq("id", req.user.id)
      .select()
      .single();

    if (error) throw error;
    res.status(200).json({
      success: true,
      message: "Profile updated successfully",
      profile: data,
    });
  } catch (error) {
    console.error("Profile update error:", error.message);
    res.status(500).json({
      success: false,
      message: "Failed to update profile",
    });
  }
}
module.exports = {
  getProfile,
  updateProfile,
};
