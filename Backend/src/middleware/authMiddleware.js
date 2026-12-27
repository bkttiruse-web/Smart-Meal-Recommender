const supabaseAuth = require("../config/supabaseAuth");

async function authenticateUser(req, res, next) {
    try {
    const authHeader = req.headers.authorization;
