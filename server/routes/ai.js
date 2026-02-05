import express from 'express';
import { GoogleGenerativeAI } from '@google/generative-ai';
import Recipe from '../models/Recipe.js';
import { requireAuth } from '../middleware/auth.js';

const router = express.Router();

// Initialize Gemini
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
const model = genAI.getGenerativeModel({ model: "gemini-2.0-flash" });

// POST /api/ai/search-by-ingredients
// Find recipes based on user-provided ingredients
router.post('/search-by-ingredients', requireAuth, async (req, res) => {
    try {
        const { ingredients } = req.body;

        if (!ingredients || ingredients.length === 0) {
            return res.status(400).json({ message: 'Please provide ingredients to search with.' });
        }

        // 1. Get all recipe titles and ingredients from DB for context
        const allRecipes = await Recipe.find({}, 'title ingredients');

        const prompt = `
            A user has these ingredients: ${ingredients.join(', ')}.
            Based on the following list of available recipes in our database, which ones match best?
            
            Database Recipes:
            ${allRecipes.map(r => `- ${r.title} (Ingredients: ${r.ingredients.join(', ')})`).join('\n')}
            
            Return ONLY a JSON array of exact recipe titles from the list above that are highly relevant. If none are a good match, return an empty array [].
            Limit the results to the top 5 matches.
        `;

        const result = await model.generateContent(prompt);
        const response = await result.response;
        const text = response.text();
        console.log('[AI Search] Raw Output:', text);

        // Clean the response text (sometimes AI adds markdown blocks)
        let suggestedTitles = [];
        try {
            const jsonMatch = text.match(/\[.*\]/s);
            if (jsonMatch) {
                suggestedTitles = JSON.parse(jsonMatch[0]);
            } else {
                // If no array found, try to extract lines if it's a list
                suggestedTitles = text.split('\n').map(line => line.replace(/^-\s*/, '').trim()).filter(line => line.length > 0);
            }
        } catch (e) {
            console.error('[AI Search] Parse Error:', e);
        }

        console.log('[AI Search] Suggested Titles:', suggestedTitles);

        // 2. Fetch the full recipe objects from DB based on titles
        const matchingRecipes = await Recipe.find({
            title: { $in: suggestedTitles }
        });

        res.json(matchingRecipes);
    } catch (error) {
        console.error('AI Search Error:', error);
        res.status(500).json({ message: 'AI search failed', error: error.message });
    }
});

// POST /api/ai/assistant
// General AI cooking/ingredient assistant
router.post('/assistant', requireAuth, async (req, res) => {
    try {
        const { message, recipeContext } = req.body;

        let prompt = `You are a helpful kitchen assistant for the "Flavouriz" app. Answer the user's question concisely. 
        If they ask about ingredients, focus on culinary advice.\n\n`;

        if (recipeContext) {
            prompt += `Context: The user is currently looking at the recipe "${recipeContext.title}" which contains: ${recipeContext.ingredients.join(', ')}.\n\n`;
        }

        prompt += `User Question: ${message}`;

        const result = await model.generateContent(prompt);
        const response = await result.response;
        res.json({ answer: response.text() });
    } catch (error) {
        console.error('AI Assistant Error:', error);
        res.status(500).json({ message: 'AI assistant failed', error: error.message });
    }
});

export default router;
