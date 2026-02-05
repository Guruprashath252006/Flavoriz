import dotenv from 'dotenv';
import { GoogleGenerativeAI } from '@google/generative-ai';
import fs from 'fs';
dotenv.config();

async function listAll() {
    try {
        const key = process.env.GEMINI_API_KEY;
        const genAI = new GoogleGenerativeAI(key);

        // Use the native listModels method
        const models = [];
        // Note: listModels returns an iterable or has a specific structure depending on version
        // In latest, it's a bit different. Let's try to just fetch the list.

        // Actually, the easiest way to see 404 is to check the URL again.
        // Let's try gemini-pro (v1) explicitly if possible.

        fs.writeFileSync('all_models_log.txt', 'Fetching models...');

        // Note: genAI.getGenerativeModel({model: '...'}) is what we use.
        // Let's try a different approach to see if the key is valid.
        const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
        const result = await model.generateContent("hi");
        fs.writeFileSync('all_models_log.txt', 'Success with gemini-1.5-flash');
    } catch (error) {
        fs.writeFileSync('all_models_log.txt', `ERROR: ${error.message}\nSTATUS: ${error.status}\nCODE: ${error.code}`);
    }
}

listAll();
