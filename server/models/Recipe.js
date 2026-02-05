import mongoose from 'mongoose';

const recipeSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true,
        trim: true
    },
    image: {
        type: String,
        required: true
    },
    category: {
        type: String,
        required: true,
        enum: ['Healthy', 'Main Course', 'Dessert', 'Appetizer', 'Breakfast', 'Snack']
    },
    time: {
        type: String,
        required: true
    },
    difficulty: {
        type: String,
        required: true,
        enum: ['Easy', 'Medium', 'Hard']
    },
    author: {
        type: String,
        required: true
    },
    authorId: {
        type: String,
        required: true,
        index: true
    },
    servings: {
        type: Number,
        required: true,
        min: 1
    },
    rating: {
        type: Number,
        default: 0,
        min: 0,
        max: 5
    },
    reviews: {
        type: Number,
        default: 0,
        min: 0
    },
    ingredients: [{
        type: String,
        required: true
    }],
    steps: [{
        type: String,
        required: true
    }],
    nutrition: {
        calories: { type: Number, required: true },
        protein: { type: String, required: true },
        fat: { type: String, required: true }
    }
}, {
    timestamps: true
});

// Index for searching and filtering
recipeSchema.index({ title: 'text', category: 1 });

const Recipe = mongoose.model('Recipe', recipeSchema);

export default Recipe;
