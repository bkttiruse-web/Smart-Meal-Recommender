const supabaseAuth = require("../config/supabaseAuth");

// Register a new user
async function registerUser(email, password) {
  const { data, error } = await supabaseAuth.auth.signUp({
    email,
    password,
  });

  if (error) {
    throw error;
  }

  return data;
}

// Log in an existing user
async function loginUser(email, password) {
  const { data, error } = await supabaseAuth.auth.signInWithPassword({
    email,
    password,
  });

  if (error) {
    throw error;
  }

  return data;
}

module.exports = {
  registerUser,
  loginUser,
};
