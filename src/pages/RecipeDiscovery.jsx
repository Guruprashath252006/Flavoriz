import React, { useState, useEffect } from 'react';
import { Search, Filter } from 'lucide-react';
import RecipeCard from '../components/RecipeCard';
import { recipeAPI } from '../services/api';

const CATEGORIES = ["All", "Breakfast", "Lunch", "Dinner", "Dessert", "Healthy", "Indian"];

const RecipeDiscovery = () => {
    const [activeCategory, setActiveCategory] = useState("All");
    const [recipes, setRecipes] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchRecipes();
    }, []);

    const fetchRecipes = async () => {
        try {
            setLoading(true);
            const { data } = await recipeAPI.getAll();
            setRecipes(data);
        } catch (error) {
            console.error("Failed to fetch recipes", error);
            // Fallback for demo if backend is not running
            setRecipes([
                { _id: '1', title: 'Avocado Toast Deluxe', category: 'Breakfast', time: '15m', difficulty: 'Easy', image: 'https://images.unsplash.com/photo-1541519227354-08fa5d50c44d?w=800&q=80' },
                { _id: '2', title: 'Grilled Salmon Bowl', category: 'Healthy', time: '45m', difficulty: 'Medium', image: 'https://images.unsplash.com/photo-1467003909585-2f8a7270028d?w=800&q=80' },
                { _id: '3', title: 'Truffle Mushroom Risotto', category: 'Dinner', time: '60m', difficulty: 'Hard', image: 'https://images.unsplash.com/photo-1476124369491-e7addf5db371?w=800&q=80' },
                // Indian Recipes
                { _id: 'ind-1', title: 'Butter Chicken (Murgh Makhani)', category: 'Indian', time: '50m', difficulty: 'Medium', image: 'https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=800&q=80' },
                { _id: 'ind-2', title: 'Paneer Tikka Masala', category: 'Indian', time: '40m', difficulty: 'Medium', image: 'https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=800&q=80' },
                { _id: 'ind-3', title: 'Hyderabadi Chicken Biryani', category: 'Indian', time: '1h 20m', difficulty: 'Hard', image: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=800&q=80' },
                { _id: 'ind-4', title: 'Masala Dosa', category: 'Indian', time: '30m', difficulty: 'Medium', image: 'https://images.unsplash.com/photo-1589301760014-d929645e3b6c?w=800&q=80' },
                { _id: 'ind-5', title: 'Chole Bhature', category: 'Indian', time: '45m', difficulty: 'Medium', image: 'https://images.unsplash.com/photo-1626074353765-517a681e40be?w=800&q=80' },
                // South Indian Specials
                { _id: 'si-1', title: 'Chicken Chettinad', category: 'Indian', time: '55m', difficulty: 'Hard', image: 'https://images.unsplash.com/photo-1588166524941-3bf61a9c41db?w=800&q=80' },
                { _id: 'si-2', title: 'Fluffy Idli Sambar', category: 'Indian', time: '20m', difficulty: 'Easy', image: 'https://images.unsplash.com/photo-1589301760014-d929645e3b6c?w=800&q=80' }, // Reusing dosa image as fallback or finding better unique one
                { _id: 'si-3', title: 'Kerala Fish Curry', category: 'Indian', time: '40m', difficulty: 'Medium', image: 'https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?w=800&q=80' },
                { _id: 'si-4', title: 'Crispy Medu Vada', category: 'Indian', time: '30m', difficulty: 'Medium', image: 'https://images.unsplash.com/photo-1630384060421-439264f40178?w=800&q=80' },
                { _id: 'si-5', title: 'Ven Pongal', category: 'Indian', time: '25m', difficulty: 'Easy', image: 'https://images.unsplash.com/photo-1514326640560-7d063ef2aed5?w=800&q=80' },
            ]);
        } finally {
            setLoading(false);
        }
    };

    const filteredRecipes = activeCategory === "All"
        ? recipes
        : recipes.filter(r => r.category === activeCategory);

    return (
        <div style={{ maxWidth: '1400px', margin: '0 auto', padding: '100px 20px 40px' }}>

            <div style={{ textAlign: 'center', marginBottom: '60px' }}>
                <h1 style={{ fontSize: '48px', marginBottom: '16px' }}>Discover <span className="text-gradient">Flavor</span></h1>
                <p style={{ fontSize: '18px', color: 'var(--text-muted)' }}>Explore thousands of recipes curated for your taste.</p>
            </div>

            {/* Search & Filter Bar */}
            <div className="glass-panel" style={{
                padding: '20px',
                marginBottom: '40px',
                display: 'flex',
                alignItems: 'center',
                gap: '20px',
                flexWrap: 'wrap'
            }}>
                <div style={{ flex: 1, position: 'relative', minWidth: '300px' }}>
                    <Search size={20} style={{ position: 'absolute', left: '16px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
                    <input
                        type="text"
                        placeholder="Search for recipes..."
                        style={{
                            width: '100%',
                            padding: '12px 12px 12px 48px',
                            background: 'rgba(255,255,255,0.05)',
                            border: '1px solid rgba(255,255,255,0.1)',
                            borderRadius: '12px',
                            color: 'white',
                            fontSize: '16px'
                        }}
                    />
                </div>

                <div style={{ display: 'flex', gap: '10px', overflowX: 'auto', paddingBottom: '4px' }}>
                    {CATEGORIES.map(cat => (
                        <button
                            key={cat}
                            onClick={() => setActiveCategory(cat)}
                            style={{
                                padding: '10px 20px',
                                borderRadius: '100px',
                                border: '1px solid',
                                borderColor: activeCategory === cat ? 'var(--primary)' : 'rgba(255,255,255,0.1)',
                                background: activeCategory === cat ? 'var(--primary)' : 'transparent',
                                color: activeCategory === cat ? 'white' : 'var(--text-muted)',
                                cursor: 'pointer',
                                transition: 'all 0.3s ease',
                                whiteSpace: 'nowrap'
                            }}
                        >
                            {cat}
                        </button>
                    ))}
                </div>
            </div>

            {/* Grid */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '30px' }}>
                {filteredRecipes.map((recipe, idx) => (
                    <RecipeCard key={idx} recipe={recipe} />
                ))}
            </div>
        </div>
    );
};

export default RecipeDiscovery;
