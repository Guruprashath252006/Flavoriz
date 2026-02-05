import dotenv from 'dotenv';
import { GoogleGenerativeAI } from '@google/generative-ai';
import fs from 'fs';
dotenv.config();

async function test() {
    try {
        const key = process.env.GEMINI_API_KEY;
        const genAI = new GoogleGenerativeAI(key);
        const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
        const result = await model.generateContent("test");
        const response = await result.response;
        fs.writeFileSync('ai_test_log.txt', '✅ Success: ' + response.text());
        console.log('✅ Success!');
    } catch (error) {
        const fullError = `ERROR TYPE: ${error.constructor.name}\nMESSAGE: ${error.message}\nSTACK: ${error.stack}`;
        fs.writeFileSync('ai_test_log.txt', fullError);
        console.log('❌ Failed. Check ai_test_log.txt');
    }
}

test();
