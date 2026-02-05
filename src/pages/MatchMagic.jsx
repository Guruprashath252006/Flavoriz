import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Plus, X, ChefHat } from 'lucide-react';
import { aiAPI } from '../services/api';
import RecipeCard from '../components/RecipeCard';

const MatchMagic = () => {
    const [ingredient, setIngredient] = useState('');
    const [ingredients, setIngredients] = useState([]);
    const [recipes, setRecipes] = useState([]);
    const [loading, setLoading] = useState(false);
    const [searched, setSearched] = useState(false);

    const handleAddIngredient = (e) => {
        e.preventDefault();
        if (ingredient.trim() && !ingredients.includes(ingredient.trim())) {
            setIngredients([...ingredients, ingredient.trim()]);
            setIngredient('');
        }
    };

    const removeIngredient = (ing) => {
        setIngredients(ingredients.filter(i => i !== ing));
    };

    const handleMatch = async () => {
        if (ingredients.length === 0) return;
        setLoading(true);
        setSearched(true);
        setRecipes([]); // Clear previous results

        try {
            // Try Real AI API
            const { data } = await aiAPI.searchByIngredients(ingredients);
            if (data && data.length > 0) {
                setRecipes(data);
                setLoading(false);
            } else {
                console.log("No matches found in DB, using demo data.");
                throw new Error("No matches found"); // Trigger catch block to show demo
            }
        } catch (error) {
            console.log("Using fallback demo recipes.");

            // Mock response logic
            setTimeout(() => {
                setRecipes([
                    { _id: 'ai-1', title: 'Smart Pantry Pasta (Demo)', category: 'AI Generated', time: '20m', difficulty: 'Easy', image: 'https://images.unsplash.com/photo-1555949258-eb67b1ef0ceb?w=800&q=80' },
                    { _id: 'ai-2', title: 'Leftover Magic Salad (Demo)', category: 'Healthy', time: '10m', difficulty: 'Easy', image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=800&q=80' },
                    { _id: 'ai-3', title: 'Quick Stir-Fry (Demo)', category: 'Easy', time: '15m', difficulty: 'Easy', image: 'https://images.unsplash.com/photo-1512058564366-18510be2db19?w=800&q=80' }
                ]);
                setLoading(false);
            }, 1000);
        }
    };

    return (
        <div style={{ maxWidth: '1000px', margin: '0 auto', padding: '100px 20px 40px' }}>
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                style={{ textAlign: 'center', marginBottom: '40px' }}
            >
                <div style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    width: '60px',
                    height: '60px',
                    borderRadius: '20px',
                    background: 'linear-gradient(135deg, #F2994A 0%, #F2C94C 100%)',
                    marginBottom: '20px',
                    boxShadow: '0 10px 20px rgba(242, 153, 74, 0.3)'
                }}>
                    <Sparkles size={32} color="white" />
                </div>
                <h1 style={{ fontSize: '42px', marginBottom: '16px' }}>Match <span className="text-gradient">Magic</span></h1>
                <p style={{ fontSize: '18px', color: 'var(--text-muted)', maxWidth: '600px', margin: '0 auto' }}>
                    Tell us what you have in your kitchen, and our AI will conjure up the perfect recipe.
                </p>
            </motion.div>

            {/* Input Section */}
            <div className="glass-panel" style={{ padding: '40px', marginBottom: '60px' }}>
                <form onSubmit={handleAddIngredient} style={{ display: 'flex', gap: '16px', marginBottom: '24px' }}>
                    <input
                        type="text"
                        value={ingredient}
                        onChange={(e) => setIngredient(e.target.value)}
                        placeholder="Add an ingredient (e.g., 'Chicken', 'Tomatoes')"
                        style={{
                            flex: 1,
                            padding: '16px 24px',
                            background: 'rgba(255,255,255,0.05)',
                            border: '1px solid rgba(255,255,255,0.1)',
                            borderRadius: '16px',
                            color: 'white',
                            fontSize: '16px'
                        }}
                    />
                    <button type="submit" className="btn btn-glass" style={{ aspectRatio: '1', padding: '0', width: '54px' }}>
                        <Plus size={24} />
                    </button>
                </form>

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', minHeight: '60px' }}>
                    {ingredients.map(ing => (
                        <motion.span
                            layout
                            key={ing}
                            initial={{ scale: 0.8, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            style={{
                                display: 'inline-flex',
                                alignItems: 'center',
                                gap: '8px',
                                padding: '8px 16px',
                                background: 'rgba(108, 93, 211, 0.2)',
                                border: '1px solid rgba(108, 93, 211, 0.4)',
                                borderRadius: '100px',
                                color: '#ddd'
                            }}
                        >
                            {ing}
                            <button onClick={() => removeIngredient(ing)} style={{ background: 'none', border: 'none', color: 'rgba(255,255,255,0.5)', cursor: 'pointer', display: 'flex' }}>
                                <X size={14} />
                            </button>
                        </motion.span>
                    ))}
                    {ingredients.length === 0 && <span style={{ color: 'var(--text-muted)', fontStyle: 'italic' }}>No ingredients added yet...</span>}
                </div>

                <div style={{ marginTop: '40px', textAlign: 'center' }}>
                    <button
                        onClick={handleMatch}
                        disabled={ingredients.length === 0 || loading}
                        className="btn btn-accent"
                        style={{ padding: '16px 48px', fontSize: '18px', opacity: ingredients.length === 0 ? 0.5 : 1 }}
                    >
                        {loading ? 'Conjuring Recipes...' : 'Find Recipes'}
                    </button>
                </div>
            </div>

            {/* Results Section */}
            {searched && (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                    <h2 style={{ fontSize: '28px', marginBottom: '30px', display: 'flex', alignItems: 'center', gap: '12px' }}>
                        <ChefHat size={28} color="#F97316" />
                        AI Suggestions
                    </h2>

                    {loading ? (
                        <div style={{ textAlign: 'center', padding: '60px' }}>
                            <div className="animate-spin" style={{ display: 'inline-block', width: '40px', height: '40px', border: '3px solid rgba(255,255,255,0.1)', borderTopColor: 'var(--primary)', borderRadius: '50%', animation: 'spin 1s linear infinite' }}></div>
                        </div>
                    ) : (
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '30px' }}>
                            {recipes.map((recipe, idx) => (
                                <RecipeCard key={idx} recipe={recipe} />
                            ))}
                        </div>
                    )}
                </motion.div>
            )}

            <style>{`
                @keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
            `}</style>
        </div>
    );
};

export default MatchMagic;
