import dotenv from 'dotenv';
import { GoogleGenerativeAI } from '@google/generative-ai';
import fs from 'fs';
dotenv.config();

async function listModels() {
    try {
        const key = process.env.GEMINI_API_KEY;
        const genAI = new GoogleGenerativeAI(key);
        // listModels is not a direct method on genAI in some versions, 
        // but we can try to find a list method or just try common names.

        // Let's try gemini-1.5-flash and gemini-1.5-pro and gemini-pro
        const modelsToTry = ['gemini-1.5-flash', 'gemini-1.5-pro', 'gemini-pro'];
        let results = '';

        for (const modelName of modelsToTry) {
            try {
                const model = genAI.getGenerativeModel({ model: modelName });
                await model.generateContent("hi");
                results += `✅ ${modelName}: AVAILABLE\n`;
            } catch (err) {
                results += `❌ ${modelName}: FAILED - ${err.message}\n`;
            }
        }

        fs.writeFileSync('model_test_log.txt', results);
        console.log('Done testing models.');
    } catch (error) {
        fs.writeFileSync('model_test_log.txt', 'CRITICAL ERROR: ' + error.message);
    }
}

listModels();
