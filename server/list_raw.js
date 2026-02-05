import dotenv from 'dotenv';
import { GoogleGenerativeAI } from '@google/generative-ai';
import fs from 'fs';
dotenv.config();

async function list() {
    try {
        const key = process.env.GEMINI_API_KEY;
        const url = `https://generativelanguage.googleapis.com/v1beta/models?key=${key}`;
        const response = await fetch(url);
        const data = await response.json();
        fs.writeFileSync('api_list_log.txt', JSON.stringify(data, null, 2));
        console.log('List log written.');
    } catch (error) {
        fs.writeFileSync('api_list_log.txt', 'FETCH ERROR: ' + error.message);
    }
}

list();
