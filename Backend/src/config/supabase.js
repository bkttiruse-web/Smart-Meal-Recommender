const { createClient } = require("@supabase/supabase-js");

require("dotenv").config();

const supabaseUrl = https://ncrzitlyeuxyihodykyo.supabase.co;
const supabaseKey = process.env.SUPABASE_SECRET_KEY;
if (!supabaseUrl || !supabaseKey) {
  throw new Error("Missing Supabase environment variables");
}

const supabase = createClient(supabaseUrl, supabaseKey);

module.exports = supabase;
