import dotenv from 'dotenv';
import { GoogleGenerativeAI } from '@google/generative-ai';
dotenv.config();

async function test() {
    try {
        const key = process.env.GEMINI_API_KEY;
        console.log('Testing Key (starts with):', key ? key.substring(0, 7) : 'NONE');
        const genAI = new GoogleGenerativeAI(key);
        const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
        const result = await model.generateContent("test");
        const response = await result.response;
        console.log('✅ Success:', response.text());
    } catch (error) {
        console.log('❌ ERROR TYPE:', error.constructor.name);
        console.log('❌ ERROR MESSAGE:', error.message);
        if (error.stack) console.log('❌ STACK:', error.stack);
    }
}

test();
