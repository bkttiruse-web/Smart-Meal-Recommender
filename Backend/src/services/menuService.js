const supabase = require("../config/supabase");

// Retrieve available menu items for a restaurant
async function getMenuItemsByRestaurant(restaurantId) {
  const { data, error } = await supabase
    .from("menu_items")
    .select("*")
    .eq("restaurant_id", restaurantId)
    .eq("is_available", true)
    .order("category", { ascending: true })
    .order("name", { ascending: true });
  if (error) throw error;

  return data;
}

module.exports = {
  getMenuItemsByRestaurant,
};
