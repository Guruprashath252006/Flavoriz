import React from 'react';
import { motion } from 'framer-motion';
import { Clock, ChefHat, Heart } from 'lucide-react';
import { Link } from 'react-router-dom';

const RecipeCard = ({ recipe }) => {
    return (
        <motion.div
            whileHover={{ y: -8 }}
            className="glass-panel"
            style={{ overflow: 'hidden', position: 'relative', display: 'flex', flexDirection: 'column' }}
        >
            <div style={{ height: '220px', position: 'relative', background: '#222' }}>
                <img
                    src={recipe.image || 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=800&q=80'}
                    alt={recipe.title}
                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />
                <div style={{
                    position: 'absolute',
                    top: '16px',
                    right: '16px',
                    display: 'flex',
                    gap: '8px'
                }}>
                    <button className="btn-glass" style={{ padding: '8px', borderRadius: '50%' }}>
                        <Heart size={18} />
                    </button>
                </div>
            </div>

            <div style={{ padding: '24px', flex: 1, display: 'flex', flexDirection: 'column' }}>
                <div style={{
                    fontSize: '12px',
                    color: 'var(--accent)',
                    fontWeight: '700',
                    textTransform: 'uppercase',
                    letterSpacing: '1px',
                    marginBottom: '8px'
                }}>
                    {recipe.category || 'Specialty'}
                </div>

                <h3 style={{ fontSize: '20px', marginBottom: '12px', flex: 1 }}>{recipe.title}</h3>

                <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    color: 'var(--text-muted)',
                    fontSize: '14px',
                    marginTop: '16px'
                }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                        <Clock size={16} />
                        <span>{recipe.time || '30m'}</span>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                        <ChefHat size={16} />
                        <span>{recipe.difficulty || 'Medium'}</span>
                    </div>
                </div>

                <Link to={`/recipe/${recipe._id}`} className="btn btn-primary" style={{ marginTop: '20px', width: '100%' }}>
                    View Recipe
                </Link>
            </div>
        </motion.div>
    );
};

export default RecipeCard;
