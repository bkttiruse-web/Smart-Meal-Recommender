const supabase = require("../config/supabase");

// Retrieve the user's nutritional profile
async function getUserProfile(userId) {
  const { data, error } = await supabase
    .from("profiles")
    .select("*")
    .eq("id", userId)
    .single();

  if (error) throw error;

  return data;
}
// Retrieve available menu items for an active restaurant
async function getRestaurantMenu(restaurantId) {
  const { data: restaurant, error: restaurantError } = await supabase
    .from("restaurants")
    .select("id")
    .eq("id", restaurantId)
    .eq("is_active", true)
    .single();