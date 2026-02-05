import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Clock, ChefHat, Users, ArrowLeft, Heart, Sparkles } from 'lucide-react';
// import { recipeAPI } from '../services/api';

// Extracted Mock Database for cleaner code
const MOCK_DB = {
    'ind-1': {
        _id: 'ind-1',
        title: 'Butter Chicken (Murgh Makhani)',
        description: 'A rich and creamy tomato-based curry cooked with tender chicken pieces and aromatic spices. A classic North Indian delicacy.',
        image: 'https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=1200&q=80',
        time: '50 mins',
        difficulty: 'Medium',
        servings: 4,
        ingredients: ['500g Chicken thighs', '1 cup Tomato puree', '1/2 cup Heavy cream', '2 tbsp Butter', '1 tbsp Ginger-garlic paste', '1 tbsp Kasuri Methi'],
        instructions: ['Marinate chicken.', 'Grill chicken.', 'Make tomato gravy.', 'Combine and simmer.']
    },
    'ind-2': {
        _id: 'ind-2',
        title: 'Paneer Tikka Masala',
        description: 'Grilled paneer cubes simmered in a spicy, flavorful, and creamy tomato gravy.',
        image: 'https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=1200&q=80',
        time: '40 mins',
        difficulty: 'Medium',
        servings: 3,
        ingredients: ['250g Paneer', '1 cup Yogurt', '2 Onions', '2 Tomatoes', 'Spices'],
        instructions: ['Marinate paneer.', 'Grill paneer.', 'Cook gravy.', 'Mix and serve.']
    },
    'ind-3': {
        _id: 'ind-3',
        title: 'Hyderabadi Chicken Biryani',
        description: 'A world-famous aromatic rice dish made with basmati rice, tender chicken, and a blend of rich spices.',
        image: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=1200&q=80',
        time: '1h 20m',
        difficulty: 'Hard',
        servings: 6,
        ingredients: ['500g Basmati Rice', '1kg Chicken', 'Fried Onions', 'Saffron', 'Whole Spices'],
        instructions: ['Marinate chicken.', 'Par-boil rice.', 'Layer chicken and rice.', 'Dum cook for 40 mins.']
    },
    'ind-4': {
        _id: 'ind-4',
        title: 'Masala Dosa',
        description: 'A crispy South Indian fermented crepe filled with spiced potato stuffing.',
        image: 'https://images.unsplash.com/photo-1589301760014-d929645e3b6c?w=1200&q=80',
        time: '30 mins',
        difficulty: 'Medium',
        servings: 4,
        ingredients: ['Dosa Batter', '4 Potatoes', 'Onions', 'Mustard seeds', 'Curry leaves'],
        instructions: ['Make potato masala.', 'Spread batter on tawa.', 'Add filling and fold.']
    },
    'ind-5': {
        _id: 'ind-5',
        title: 'Chole Bhature',
        description: 'Spicy chickpea curry served with puffy deep-fried bread.',
        image: 'https://images.unsplash.com/photo-1626074353765-517a681e40be?w=1200&q=80',
        time: '45 mins',
        difficulty: 'Medium',
        servings: 4,
        ingredients: ['2 cups Chickpeas', 'Maida flour', 'Onions/Tomatoes', 'Chole Masala'],
        instructions: ['Cook chickpeas.', 'Make dough.', 'Fry breads.', 'Serve hot.']
    },
    // NEW SOUTH INDIAN RECIPES
    'si-1': {
        _id: 'si-1',
        title: 'Chicken Chettinad',
        description: 'A fiery and aromatic curry from the Chettinad region of Tamil Nadu, made with fresh ground spices and coconut.',
        image: 'https://images.unsplash.com/photo-1588166524941-3bf61a9c41db?w=1200&q=80',
        time: '55 mins',
        difficulty: 'Hard',
        servings: 4,
        ingredients: [
            '1kg Chicken',
            'Fresh Coconut, grated',
            'Dry Red Chilies (use Guntur for heat)',
            'Poppy seeds & Fennel seeds',
            'Curry leaves',
            'Small Onions (Shallots)'
        ],
        instructions: [
            'Roast spices and coconut until golden, then grind to a paste.',
            'Sauté shallots and curry leaves in oil.',
            'Add chicken and sear until white.',
            'Add the ground paste and water. Simmer until chicken is tender.',
            'Garnish with fresh coriander.'
        ]
    },
    'si-2': {
        _id: 'si-2',
        title: 'Fluffy Idli Sambar',
        description: 'Soft, pillowy steamed rice cakes served with a flavorful lentil stew loaded with vegetables.',
        image: 'https://images.unsplash.com/photo-1589301760014-d929645e3b6c?w=1200&q=80', // Placeholder
        time: '20 mins',
        difficulty: 'Easy',
        servings: 4,
        ingredients: [
            'Idli Batter (Fermented)',
            '1 cup Toor Dal',
            'Mixed Vegetables (Carrot, Drumstick)',
            'Sambar Powder',
            'Tamarind juice'
        ],
        instructions: [
            'Steam the idli batter in molds for 10-12 minutes.',
            'Cook toor dal with turmeric until soft.',
            'Boil vegetables in tamarind water and sambar powder.',
            'Add cooked dal and temper with mustard seeds and curry leaves.'
        ]
    },
    'si-3': {
        _id: 'si-3',
        title: 'Kerala Fish Curry',
        description: 'A tangy and spicy fish curry made with Kokum (fish tamarind) and coconut milk, a staple of Kerala cuisine.',
        image: 'https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?w=1200&q=80',
        time: '40 mins',
        difficulty: 'Medium',
        servings: 3,
        ingredients: [
            '500g King Fish or Seer Fish',
            '3 pieces Kokum (Kudampuli) soaked',
            '1 cup Coconut Milk',
            'Ginger and Garlic, julienned',
            'Green Chilies, slit',
            'Curry leaves (essential)'
        ],
        instructions: [
            'Heat coconut oil in an earthern pot (chatti).',
            'Sauté ginger, garlic, and curry leaves.',
            'Add spice powders (chili, turmeric, coriander).',
            'Add water and soaked kokum. Bring to boil.',
            'Add fish pieces and cook covered.',
            'Finish with thick coconut milk.'
        ]
    },
    'si-4': {
        _id: 'si-4',
        title: 'Crispy Medu Vada',
        description: 'Savory, doughnut-shaped fritters made from urad dal, crispy on the outside and soft on the inside.',
        image: 'https://images.unsplash.com/photo-1630384060421-439264f40178?w=1200&q=80',
        time: '30 mins',
        difficulty: 'Medium',
        servings: 4,
        ingredients: [
            '1 cup Urad Dal (soaked 4 hours)',
            'Black Peppercorns, crushed',
            'Green Chilies, chopped',
            'Ginger, chopped',
            'Cumin seeds'
        ],
        instructions: [
            'Grind dal with very little water to a fluffy batter.',
            'Mix in spices and herbs.',
            'Wet hands, shape batter into rounds with a hole.',
            'Deep fry in medium hot oil until golden brown.'
        ]
    },
    'si-5': {
        _id: 'si-5',
        title: 'Ven Pongal',
        description: 'A comforting savory rice and lentil porridge tempered with black pepper, cumin, and ghee-fried cashews.',
        image: 'https://images.unsplash.com/photo-1514326640560-7d063ef2aed5?w=1200&q=80',
        time: '25 mins',
        difficulty: 'Easy',
        servings: 3,
        ingredients: [
            '1 cup Raw Rice',
            '1/2 cup Moong Dal',
            '1 tsp Black Peppercorns',
            '1 tsp Cumin seeds',
            '2 tbsp Ghee',
            'Cashew nuts'
        ],
        instructions: [
            'Dry roast dal until fragrant. Wash with rice.',
            'Pressure cook with 4 cups water until soft/mushy.',
            'Heat ghee, fry cashews, pepper, and cumin.',
            'Pour tempering over the cooked pongal and mix well.'
        ]
    }
};

const RecipeDetail = () => {
    const { id } = useParams();
    const [recipe, setRecipe] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchRecipe = async () => {
            try {
                // Mock Network Delay
                setTimeout(() => {
                    const foundRecipe = MOCK_DB[id] || {
                        _id: id,
                        title: 'Spicy Basil Chicken (Fallback)',
                        description: 'A classic Thai street food dish.',
                        image: 'https://images.unsplash.com/photo-1589302168068-964664d93dc0?w=1200&q=80',
                        time: '25 mins',
                        difficulty: 'Easy',
                        servings: 2,
                        ingredients: ['Chicken', 'Basil', 'Chilies', 'Sauces'],
                        instructions: ['Stir-fry ingredients.']
                    };
                    setRecipe(foundRecipe);
                    setLoading(false);
                }, 600);
            } catch (error) {
                console.error("Error fetching recipe", error);
                setLoading(false);
            }
        };
        fetchRecipe();
    }, [id]);

    if (loading) return (
        <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <div className="animate-spin" style={{ width: '40px', height: '40px', border: '3px solid rgba(255,255,255,0.1)', borderTopColor: 'var(--primary)', borderRadius: '50%' }}></div>
        </div>
    );

    if (!recipe) return <div style={{ padding: '100px', textAlign: 'center' }}>Recipe not found</div>;

    return (
        <div style={{ maxWidth: '1000px', margin: '0 auto', padding: '100px 20px 60px' }}>
            <Link to="/recipes" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', color: 'var(--text-muted)', textDecoration: 'none', marginBottom: '24px' }}>
                <ArrowLeft size={20} /> Back to recipes
            </Link>

            <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="glass-panel"
                style={{ overflow: 'hidden' }}
            >
                {/* Hero Image */}
                <div style={{ height: '400px', position: 'relative' }}>
                    <img src={recipe.image} alt={recipe.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                    <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: '150px', background: 'linear-gradient(to top, rgba(15,15,19,0.95), transparent)' }}></div>
                    <div style={{ position: 'absolute', top: '20px', right: '20px', padding: '8px 16px', background: 'rgba(0,0,0,0.6)', borderRadius: '100px', backdropFilter: 'blur(10px)', border: '1px solid rgba(255,255,255,0.1)', display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <Sparkles size={16} color="var(--accent)" />
                        <span style={{ fontSize: '12px', fontWeight: '500', color: '#fff' }}>AI Enhanced Image</span>
                    </div>
                    <h1 style={{ position: 'absolute', bottom: '30px', left: '40px', fontSize: '36px', width: '80%', fontWeight: '800', textShadow: '0 4px 20px rgba(0,0,0,0.5)' }}>{recipe.title}</h1>
                </div>

                {/* Meta Bar */}
                <div style={{
                    display: 'flex',
                    padding: '24px 40px',
                    borderBottom: '1px solid var(--border-glass)',
                    background: 'rgba(255,255,255,0.02)',
                    gap: '40px',
                    flexWrap: 'wrap'
                }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                        <Clock size={20} color="var(--accent)" />
                        <span style={{ fontWeight: '500' }}>{recipe.time}</span>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                        <ChefHat size={20} color="var(--accent)" />
                        <span style={{ fontWeight: '500' }}>{recipe.difficulty}</span>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                        <Users size={20} color="var(--accent)" />
                        <span style={{ fontWeight: '500' }}>{recipe.servings} Servings</span>
                    </div>
                    <div style={{ flex: 1 }}></div>
                    <button className="btn btn-primary" style={{ padding: '8px 24px', fontSize: '14px' }}>
                        <Heart size={18} fill="currentColor" /> Save Recipe
                    </button>
                    <button className="btn btn-glass" style={{ padding: '8px 12px' }}>
                        <Share2 size={18} />
                    </button>
                </div>

                {/* Content */}
                <div style={{ padding: '40px', display: 'flex', gap: '60px', flexWrap: 'wrap' }}>

                    {/* Ingredients Column */}
                    <div style={{ flex: 1, minWidth: '300px' }}>
                        <h3 style={{ fontSize: '24px', marginBottom: '24px', color: 'var(--accent)', fontWeight: '700' }}>Ingredients</h3>
                        <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '16px' }}>
                            {recipe.ingredients.map((ing, i) => (
                                <li key={i} style={{ display: 'flex', alignItems: 'center', gap: '16px', paddingBottom: '16px', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                                    <div style={{ width: '24px', height: '24px', borderRadius: '50%', background: 'rgba(108, 93, 211, 0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                                        <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: 'var(--primary)' }}></div>
                                    </div>
                                    <span style={{ fontSize: '16px', color: '#ddd' }}>{ing}</span>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Instructions Column */}
                    <div style={{ flex: 1.5, minWidth: '300px' }}>
                        <h3 style={{ fontSize: '24px', marginBottom: '24px', color: 'var(--accent)', fontWeight: '700' }}>Instructions</h3>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
                            {recipe.instructions.map((step, i) => (
                                <div key={i} style={{ display: 'flex', gap: '20px' }}>
                                    <div style={{
                                        width: '40px',
                                        height: '40px',
                                        borderRadius: '12px',
                                        background: 'linear-gradient(135deg, rgba(255,255,255,0.1) 0%, rgba(255,255,255,0.05) 100%)',
                                        border: '1px solid rgba(255,255,255,0.1)',
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        fontWeight: '700',
                                        flexShrink: 0,
                                        fontSize: '18px',
                                        color: 'var(--accent)'
                                    }}>
                                        {i + 1}
                                    </div>
                                    <div style={{ paddingTop: '8px' }}>
                                        <p style={{ lineHeight: '1.7', color: '#e0e0e0', fontSize: '16px' }}>{step}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                </div>
            </motion.div>
        </div>
    );
};

export default RecipeDetail;
