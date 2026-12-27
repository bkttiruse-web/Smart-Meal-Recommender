const supabase = require("../config/supabase");

// Get the authenticated user's profile
async function getProfile(req, res) {
     try {
    const { data, error } = await supabase
      .from("profiles")
      .select("*")
      .eq("id", req.user.id)
      .single();