import express from 'express';
import Recipe from '../models/Recipe.js';
import { requireAuth } from '../middleware/auth.js';

const router = express.Router();

// GET /api/recipes - Get all recipes (public)
router.get('/', async (req, res) => {
    try {
        const { category, search } = req.query;
        let query = {};

        if (category && category !== 'All') {
            query.category = category;
        }

        if (search) {
            query.$or = [
                { title: { $regex: search, $options: 'i' } },
                { ingredients: { $regex: search, $options: 'i' } }
            ];
        }

        const recipes = await Recipe.find(query).sort({ createdAt: -1 });
        res.json(recipes);
    } catch (error) {
        console.error('Error fetching recipes:', error);
        res.status(500).json({ error: 'Failed to fetch recipes' });
    }
});

// GET /api/recipes/:id - Get single recipe (public)
router.get('/:id', async (req, res) => {
    try {
        const recipe = await Recipe.findById(req.params.id);

        if (!recipe) {
            return res.status(404).json({ error: 'Recipe not found' });
        }

        res.json(recipe);
    } catch (error) {
        console.error('Error fetching recipe:', error);
        res.status(500).json({ error: 'Failed to fetch recipe' });
    }
});

// GET /api/recipes/user/:userId - Get recipes by user (public)
router.get('/user/:userId', async (req, res) => {
    try {
        const recipes = await Recipe.find({ authorId: req.params.userId }).sort({ createdAt: -1 });
        res.json(recipes);
    } catch (error) {
        console.error('Error fetching user recipes:', error);
        res.status(500).json({ error: 'Failed to fetch user recipes' });
    }
});

// POST /api/recipes - Create new recipe (protected)
router.post('/', requireAuth, async (req, res) => {
    try {
        const recipeData = {
            ...req.body,
            author: req.user.name,
            authorId: req.user.id
        };

        const recipe = new Recipe(recipeData);
        await recipe.save();

        res.status(201).json(recipe);
    } catch (error) {
        console.error('Error creating recipe:', error);
        res.status(500).json({ error: 'Failed to create recipe' });
    }
});

// PUT /api/recipes/:id - Update recipe (protected, author only)
router.put('/:id', requireAuth, async (req, res) => {
    try {
        const recipe = await Recipe.findById(req.params.id);

        if (!recipe) {
            return res.status(404).json({ error: 'Recipe not found' });
        }

        // Check if user is the author
        if (recipe.authorId !== req.user.id) {
            return res.status(403).json({ error: 'Not authorized to update this recipe' });
        }

        // Update recipe fields (excluding author info and ratings)
        const allowedUpdates = ['title', 'image', 'category', 'time', 'difficulty', 'servings', 'ingredients', 'steps', 'nutrition'];
        allowedUpdates.forEach(field => {
            if (req.body[field] !== undefined) {
                recipe[field] = req.body[field];
            }
        });

        await recipe.save();
        res.json(recipe);
    } catch (error) {
        console.error('Error updating recipe:', error);
        res.status(500).json({ error: 'Failed to update recipe' });
    }
});

// DELETE /api/recipes/:id - Delete recipe (protected, author only)
router.delete('/:id', requireAuth, async (req, res) => {
    try {
        const recipe = await Recipe.findById(req.params.id);

        if (!recipe) {
            return res.status(404).json({ error: 'Recipe not found' });
        }

        // Check if user is the author
        if (recipe.authorId !== req.user.id) {
            return res.status(403).json({ error: 'Not authorized to delete this recipe' });
        }

        await Recipe.findByIdAndDelete(req.params.id);
        res.json({ message: 'Recipe deleted successfully' });
    } catch (error) {
        console.error('Error deleting recipe:', error);
        res.status(500).json({ error: 'Failed to delete recipe' });
    }
});

// POST /api/recipes/:id/rate - Add rating to recipe (protected)
router.post('/:id/rate', requireAuth, async (req, res) => {
    try {
        const { rating } = req.body;

        if (!rating || rating < 1 || rating > 5) {
            return res.status(400).json({ error: 'Rating must be between 1 and 5' });
        }

        const recipe = await Recipe.findById(req.params.id);

        if (!recipe) {
            return res.status(404).json({ error: 'Recipe not found' });
        }

        // Calculate new average rating
        const currentTotal = recipe.rating * recipe.reviews;
        const newReviews = recipe.reviews + 1;
        const newRating = (currentTotal + rating) / newReviews;

        recipe.rating = parseFloat(newRating.toFixed(1));
        recipe.reviews = newReviews;

        await recipe.save();
        res.json(recipe);
    } catch (error) {
        console.error('Error rating recipe:', error);
        res.status(500).json({ error: 'Failed to rate recipe' });
    }
});

export default router;
