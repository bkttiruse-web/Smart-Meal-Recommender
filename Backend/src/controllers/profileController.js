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
async function createProfile(req, res) {
  try {
    const { age, sex, height_cm, weight_kg, fitness_goal, activity_level } =
      req.body;
    const { data, error } = await supabase
      .from("profiles")
      .insert({
        id: req.user.id,
        age,
        sex,
        height_cm,
        weight_kg,
        fitness_goal,
        activity_level,
      })
      .select()
      .single();
    if (error) throw error;

    res.status(201).json({
      success: true,
      message: "Profile created successfully",
      profile: data,
    });
  } catch (error) {
    console.error("Profile creation error:", error.message);

    res.status(500).json({
      success: false,
      message: "Failed to create profile",
    });
  }
}

module.exports = {
  getProfile,
  createProfile,
};
