import dotenv from 'dotenv';
import { GoogleGenerativeAI } from '@google/generative-ai';
dotenv.config();

async function test() {
    try {
        console.log('Testing Gemini API Key...');
        if (!process.env.GEMINI_API_KEY) {
            console.error('❌ GEMINI_API_KEY is missing in .env');
            return;
        }
        const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
        const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
        const result = await model.generateContent("Hello, are you working?");
        const response = await result.response;
        console.log('✅ Success! AI Response:', response.text());
    } catch (error) {
        console.error('❌ AI Test Failed:', error.message);
    }
}

test();
