const supabase = require("../config/supabase");

// Retrieve all active restaurants
async function getAllRestaurants() {
  const { data, error } = await supabase
    .from("restaurants")
    .select("*")
    .eq("is_active", true)
    .order("name", { ascending: true });

  if (error) throw error;

  return data;
}
module.exports = {
  getAllRestaurants,
};
