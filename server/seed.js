import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Recipe from './models/Recipe.js';

dotenv.config();

const initialRecipes = [
    {
        title: 'Classic Avocado Toast',
        image: 'https://images.unsplash.com/photo-1525351484163-7529414344d8?q=80&w=1760&auto=format&fit=crop',
        category: 'Healthy',
        time: '15 mins',
        difficulty: 'Easy',
        author: 'Chef Maria',
        authorId: 'default',
        servings: 2,
        rating: 4.8,
        reviews: 24,
        ingredients: ['2 slices Sourdough bread', '1 ripe Avocado', 'Red pepper flakes', 'Lemon juice', 'Sea salt'],
        steps: ['Toast the bread until golden brown.', 'Mash avocado in a bowl with lemon juice and salt.', 'Spread generously on toast.', 'Sprinkle with red pepper flakes.'],
        nutrition: { calories: 250, protein: '5g', fat: '15g' }
    },
    {
        title: 'Creamy Mushroom Pasta',
        image: 'https://images.unsplash.com/photo-1473093226795-af9932fe5856?q=80&w=1988&auto=format&fit=crop',
        category: 'Main Course',
        time: '30 mins',
        difficulty: 'Medium',
        author: 'Chef Julian',
        authorId: 'default',
        servings: 4,
        rating: 4.5,
        reviews: 18,
        ingredients: ['400g Fettuccine', '250g Mushrooms', '2 cloves Garlic', '200ml Heavy cream', 'Parmesan cheese'],
        steps: ['Boil pasta in salted water.', 'Sauté garlic and mushrooms in butter.', 'Add cream and simmer until thickened.', 'Toss pasta with sauce and cheese.'],
        nutrition: { calories: 600, protein: '12g', fat: '35g' }
    },
    {
        title: 'Berry Blast Smoothie',
        image: 'https://images.unsplash.com/photo-1553530666-ba11a7da3888?q=80&w=1854&auto=format&fit=crop',
        category: 'Healthy',
        time: '10 mins',
        difficulty: 'Easy',
        author: 'Healthy Habits',
        authorId: 'default',
        servings: 1,
        rating: 4.9,
        reviews: 42,
        ingredients: ['1 cup Mixed berries', '1 Banana', '1 cup Almond milk', '1 tbsp Honey'],
        steps: ['Place all ingredients in a blender.', 'Blend until smooth.', 'Pour into a glass and enjoy.'],
        nutrition: { calories: 180, protein: '3g', fat: '2g' }
    },
    {
        title: 'Spicy Thai Green Curry',
        image: 'https://images.unsplash.com/photo-1455619452474-d2be8b1e70cd?q=80&w=2070&auto=format&fit=crop',
        category: 'Main Course',
        time: '45 mins',
        difficulty: 'Hard',
        author: 'Suda Kitchen',
        authorId: 'default',
        servings: 3,
        rating: 4.7,
        reviews: 31,
        ingredients: ['2 tbsp Green curry paste', '400ml Coconut milk', '300g Chicken breast', 'Bamboo shoots', 'Basil leaves'],
        steps: ['Fry curry paste in coconut cream.', 'Add chicken and cook until white.', 'Stir in remaining coconut milk and veggies.', 'Simmer for 15 mins then add basil.'],
        nutrition: { calories: 450, protein: '25g', fat: '30g' }
    }
];

async function seedDatabase() {
    try {
        // Connect to MongoDB
        await mongoose.connect(process.env.MONGODB_URI);
        console.log('✅ Connected to MongoDB');

        // Clear existing recipes
        await Recipe.deleteMany({});
        console.log('🗑️  Cleared existing recipes');

        // Insert initial recipes
        const recipes = await Recipe.insertMany(initialRecipes);
        console.log(`✅ Seeded ${recipes.length} recipes`);

        console.log('\n📚 Seeded recipes:');
        recipes.forEach(recipe => {
            console.log(`  - ${recipe.title} (${recipe.category})`);
        });

        process.exit(0);
    } catch (error) {
        console.error('❌ Error seeding database:', error);
        process.exit(1);
    }
}

seedDatabase();
