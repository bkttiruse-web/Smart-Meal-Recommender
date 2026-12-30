const {
  getMenuItemsByRestaurant,
} = require("../services/menuService");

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