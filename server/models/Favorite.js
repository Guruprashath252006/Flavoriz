import mongoose from 'mongoose';

const favoriteSchema = new mongoose.Schema({
    userId: {
        type: String,
        required: true,
        index: true
    },
    recipeId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Recipe',
        required: true
    }
}, {
    timestamps: true
});

// Compound index to ensure a user can't favorite the same recipe twice
favoriteSchema.index({ userId: 1, recipeId: 1 }, { unique: true });

const Favorite = mongoose.model('Favorite', favoriteSchema);

export default Favorite;
