// This is a placeholder for Google Gemini API integration
// Requires: npm install @google/generative-ai
const { GoogleGenerativeAI } = require("@google/generative-ai");

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

exports.generateAISummary = async (text) => {
    try {
        if (!process.env.GEMINI_API_KEY) return text.substring(0, 50) + "...";
        
        const model = genAI.getGenerativeModel({ model: "gemini-pro" });
        const prompt = `Summarize this tweet sentiment in 5 words: ${text}`;
        const result = await model.generateContent(prompt);
        return result.response.text();
    } catch (error) {
        console.error("Gemini Error:", error);
        return text.substring(0, 50) + "..."; // Fallback
    }
};