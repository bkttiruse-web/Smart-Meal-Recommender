const supabase = require("../config/supabase");

// Get the authenticated user's profile
async function getProfile(req, res) {