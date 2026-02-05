import dotenv from 'dotenv';
import { GoogleGenerativeAI } from '@google/generative-ai';
dotenv.config();

async function test() {
    try {
        const key = process.env.GEMINI_API_KEY;
        console.log('Testing with gemini-2.0-flash...');
        const genAI = new GoogleGenerativeAI(key);
        const model = genAI.getGenerativeModel({ model: "gemini-2.0-flash" });
        const result = await model.generateContent("Say hello from the AI!");
        const response = await result.response;
        console.log('✅ AI Response:', response.text());
    } catch (error) {
        console.error('❌ Failed:', error.message);
    }
}

test();
