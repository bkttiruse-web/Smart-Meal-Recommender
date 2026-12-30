const express = require("express");
const cors = require("cors");
require("dotenv").config();

const supabase = require("./config/supabase");
const authRoutes = require("./routes/authRoutes");
const profileRoutes = require("./routes/profileRoutes");
const restaurantRoutes = require("./routes/restaurantRoutes");
const menuRoutes = require("./routes/menuRoutes");
const recommendationRoutes = require("./routes/recommendationRoutes");

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Authentication routes
app.use("/api/auth", authRoutes);
app.use("/api/profile", profileRoutes);
app.use("/api/restaurants", restaurantRoutes);
app.use("/api/restaurants", menuRoutes);
app.use("/api/recommendations", recommendationRoutes);

// Health check endpoint
app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Smart Meal Recommender API is running!",
  });
});

// Supabase connection test
app.get("/api/test-supabase", async (req, res) => {
  try {
    const { data, error } = await supabase
      .from("restaurants")
      .select("id, name");

    if (error) {
      throw error;
    }

    res.status(200).json({
      success: true,
      message: "Supabase connected successfully!",
      restaurants: data,
    });
  } catch (error) {
    console.error("Supabase connection error:", error.message);

    res.status(500).json({
      success: false,
      message: "Failed to connect to Supabase",
    });
  }
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
