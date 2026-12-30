const supabase = require("../config/supabase");

// Retrieve all active restaurants
async function getAllRestaurants() {
  const { data, error } = await supabase