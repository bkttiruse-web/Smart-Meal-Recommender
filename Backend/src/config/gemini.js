const { GoogleGenAI } = require("@google/genai");

require("dotenv").config();

if (!process.env.GEMINI_API_KEY) {
  throw new Error("Missing Gemini API key");
}

const gemini = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});

module.exports = gemini;
