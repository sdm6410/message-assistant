import { GoogleGenerativeAI } from "@google/generative-ai";
import dotenv from "dotenv";

dotenv.config();

const API_KEY = process.env.VITE_GEMINI_API_KEY;
const genAI = new GoogleGenerativeAI(API_KEY);

async function listModels() {
    try {
        const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
        console.log("Checking gemini-1.5-flash...");
        // Try a simple generation to see if it works or returns 404/429
        try {
            await model.generateContent("Hello");
            console.log("✅ gemini-1.5-flash is WORKING");
        } catch (e) {
            console.log(`❌ gemini-1.5-flash error: ${e.message}`);
        }

        const model2 = genAI.getGenerativeModel({ model: "gemini-pro" });
        console.log("Checking gemini-pro...");
        try {
            await model2.generateContent("Hello");
            console.log("✅ gemini-pro is WORKING");
        } catch (e) {
            console.log(`❌ gemini-pro error: ${e.message}`);
        }

        const model3 = genAI.getGenerativeModel({ model: "gemini-1.5-pro" });
        console.log("Checking gemini-1.5-pro...");
        try {
            await model3.generateContent("Hello");
            console.log("✅ gemini-1.5-pro is WORKING");
        } catch (e) {
            console.log(`❌ gemini-1.5-pro error: ${e.message}`);
        }

    } catch (error) {
        console.error("Error listing models:", error);
    }
}

listModels();
