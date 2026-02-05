import express from 'express';
import Favorite from '../models/Favorite.js';
import Recipe from '../models/Recipe.js';
import { requireAuth } from '../middleware/auth.js';

const router = express.Router();

// All routes require authentication
router.use(requireAuth);

// GET /api/favorites - Get user's favorite recipe IDs
router.get('/', async (req, res) => {
    try {
        const favorites = await Favorite.find({ userId: req.user.id }).populate('recipeId');

        // Return full recipe objects
        const recipes = favorites.map(fav => fav.recipeId).filter(recipe => recipe !== null);
        console.log(`[Favorites] Found ${recipes.length} recipes for user ${req.user.id}`);
        res.json(recipes);
    } catch (error) {
        console.error('Error fetching favorites:', error);
        res.status(500).json({ error: 'Failed to fetch favorites' });
    }
});

// GET /api/favorites/ids - Get just the favorite recipe IDs
router.get('/ids', async (req, res) => {
    try {
        const favorites = await Favorite.find({ userId: req.user.id });
        const recipeIds = favorites.map(fav => fav.recipeId.toString());
        res.json(recipeIds);
    } catch (error) {
        console.error('Error fetching favorite IDs:', error);
        res.status(500).json({ error: 'Failed to fetch favorite IDs' });
    }
});

// POST /api/favorites/:recipeId - Add recipe to favorites
router.post('/:recipeId', async (req, res) => {
    try {
        const { recipeId } = req.params;

        // Check if recipe exists
        const recipe = await Recipe.findById(recipeId);
        if (!recipe) {
            return res.status(404).json({ error: 'Recipe not found' });
        }

        // Check if already favorited
        const existing = await Favorite.findOne({ userId: req.user.id, recipeId });
        if (existing) {
            return res.status(400).json({ error: 'Recipe already in favorites' });
        }

        const favorite = new Favorite({
            userId: req.user.id,
            recipeId
        });

        await favorite.save();
        console.log(`[Favorites] Added recipe ${recipeId} for user ${req.user.id}`);
        res.status(201).json({ message: 'Added to favorites', favorite });
    } catch (error) {
        console.error('Error adding favorite:', error);
        res.status(500).json({ error: 'Failed to add favorite' });
    }
});

// DELETE /api/favorites/:recipeId - Remove recipe from favorites
router.delete('/:recipeId', async (req, res) => {
    try {
        const { recipeId } = req.params;

        const result = await Favorite.findOneAndDelete({
            userId: req.user.id,
            recipeId
        });

        if (!result) {
            return res.status(404).json({ error: 'Favorite not found' });
        }

        res.json({ message: 'Removed from favorites' });
    } catch (error) {
        console.error('Error removing favorite:', error);
        res.status(500).json({ error: 'Failed to remove favorite' });
    }
});

export default router;
