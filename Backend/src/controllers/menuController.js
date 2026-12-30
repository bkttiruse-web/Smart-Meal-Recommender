const { getMenuItemsByRestaurant } = require("../services/menuService");

// Get menu items for a specific restaurant
async function getMenuItems(req, res) {
  try {
    const { restaurantId } = req.params;

    const menuItems = await getMenuItemsByRestaurant(restaurantId);

    res.status(200).json({
      success: true,
      count: menuItems.length,
      menu_items: menuItems,
    });
  } catch (error) {
    console.error("Menu retrieval error:", error.message);

    res.status(500).json({
      success: false,
      message: "Failed to retrieve menu items",
    });
  }
}
module.exports = {
  getMenuItems,
};
