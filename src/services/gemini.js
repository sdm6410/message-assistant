import { GoogleGenerativeAI } from "@google/generative-ai";

const API_KEY = import.meta.env.VITE_GEMINI_API_KEY;

console.log('API Key loaded:', API_KEY ? 'Yes (length: ' + API_KEY.length + ')' : 'No');

let genAI = null;
let model = null;

if (API_KEY) {
    genAI = new GoogleGenerativeAI(API_KEY);
    model = genAI.getGenerativeModel({ model: "gemini-2.0-flash" });
    console.log('Gemini model initialized:', model ? 'Yes' : 'No');
}

// Helper function to wait
const wait = (ms) => new Promise(resolve => setTimeout(resolve, ms));

export async function generateResponse(text, retries = 3) {
    if (!model) {
        return {
            summary: "API 키가 설정되지 않았습니다.",
            reply: "API 키를 확인해주세요."
        };
    }

    const prompt = `
    You are a helpful assistant. 
    Analyze the following text provided by the user.
    
    1. **Summarize**: Provide a concise summary of the key points in Korean.
    2. **Reply**: Draft a polite and appropriate reply in Korean. If the text is a question, answer it. If it's a request, acknowledge it.

    Input Text:
    "${text}"

    Output Format (JSON):
    {
        "summary": "...",
        "reply": "..."
    }
    `;

    for (let attempt = 0; attempt < retries; attempt++) {
        try {
            const result = await model.generateContent(prompt);
            const response = await result.response;
            const text = response.text();

            // Clean up code blocks if Gemini returns them
            const jsonStr = text.replace(/```json/g, '').replace(/```/g, '').trim();
            return JSON.parse(jsonStr);
        } catch (error) {
            console.error(`Gemini Error (attempt ${attempt + 1}/${retries}):`, error);

            // Check if it's a rate limit error (429)
            if (error.message && error.message.includes('429')) {
                if (attempt < retries - 1) {
                    const waitTime = Math.pow(2, attempt) * 1000; // Exponential backoff: 1s, 2s, 4s
                    console.log(`Rate limit hit. Waiting ${waitTime}ms before retry...`);
                    await wait(waitTime);
                    continue;
                }
            }

            // If it's not a rate limit error or we're out of retries
            return {
                summary: error.message && error.message.includes('429')
                    ? "API 할당량이 초과되었습니다. 잠시 후 다시 시도해주세요."
                    : "오류가 발생했습니다.",
                reply: "다시 시도해주세요."
            };
        }
    }
}
