const supabaseAuth = require("../config/supabaseAuth");

async function authenticateUser(req, res, next) {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return res.status(401).json({
        success: false,
        message: "Authentication token is required",
      });
    }

    const token = authHeader.split(" ")[1];

    console.log("Checking token with Supabase...");

    const { data, error } = await supabaseAuth.auth.getUser(token);

    console.log("Supabase token check completed");

    if (error || !data.user) {
      return res.status(401).json({
        success: false,
        message: "Invalid or expired authentication token",
      });
    }

    req.user = data.user;

    next();
  } catch (error) {
    console.error("Authentication error:", error.message);

    res.status(500).json({
      success: false,
      message: "Authentication failed",
    });
  }
}

module.exports = authenticateUser;
