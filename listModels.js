import dotenv from "dotenv";
import fetch from "node-fetch";

// 👇 Force dotenv to load .env.local instead of default .env
dotenv.config({ path: ".env.local" });

if (!process.env.GEMINI_API_KEY) {
  console.error("❌ No API key found. Please set GEMINI_API_KEY in your .env.local file.");
  process.exit(1);
} else {
  console.log("✅ Loaded API key:", process.env.GEMINI_API_KEY.slice(0, 10) + "..."); // shows first 10 chars only
}

const URL = "https://generativelanguage.googleapis.com/v1beta/models";

async function listModels() {
  try {
    const response = await fetch(`${URL}?key=${process.env.GEMINI_API_KEY}`);
    const data = await response.json();
    console.log("✅ Available models:\n", data);
  } catch (error) {
    console.error("❌ Error fetching models:", error);
  }
}

listModels();
