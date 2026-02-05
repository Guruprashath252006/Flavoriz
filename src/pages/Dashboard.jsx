import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, ArrowRight, Flame } from 'lucide-react';
import { useUser } from '@clerk/clerk-react';
import { Link } from 'react-router-dom';

const Dashboard = () => {
    const { user, isLoaded } = useUser();

    // Time-based greeting
    const getGreeting = () => {
        const hour = new Date().getHours();
        if (hour < 12) return 'Good Morning';
        if (hour < 18) return 'Good Afternoon';
        return 'Good Evening';
    };

    return (
        <div style={{ maxWidth: '1400px', margin: '0 auto', padding: '100px 20px 40px' }}>

            {/* Hero Section */}
            <motion.section
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="glass-panel"
                style={{
                    padding: '60px',
                    borderRadius: '32px',
                    marginBottom: '40px',
                    position: 'relative',
                    overflow: 'hidden',
                    background: 'linear-gradient(135deg, rgba(30,30,40,0.6) 0%, rgba(20,20,25,0.8) 100%)'
                }}
            >
                <div style={{ position: 'relative', zIndex: 2, maxWidth: '600px' }}>
                    <div style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '8px',
                        padding: '6px 16px',
                        background: 'rgba(249, 115, 22, 0.15)',
                        color: 'var(--accent)',
                        borderRadius: '100px',
                        fontSize: '13px',
                        fontWeight: '600',
                        marginBottom: '24px',
                        border: '1px solid rgba(249, 115, 22, 0.2)'
                    }}>
                        <Sparkles size={14} />
                        <span>AI-Powered Kitchen Assistant</span>
                    </div>

                    <h1 style={{ fontSize: '48px', marginBottom: '16px', fontWeight: '800' }}>
                        {getGreeting()}, <span className="text-gradient">{user?.firstName || 'Chef'}</span>.
                    </h1>

                    <p style={{ fontSize: '18px', color: 'var(--text-muted)', marginBottom: '40px', lineHeight: '1.6' }}>
                        Ready to create culinary magic? Your Match Magic engine has analyzed 4 new ingredients in your inventory.
                    </p>

                    <div style={{ display: 'flex', gap: '20px' }}>
                        <Link to="/match-magic" className="btn btn-accent">
                            <Sparkles size={20} />
                            Launch Match Magic
                        </Link>
                        <Link to="/recipes" className="btn btn-glass">
                            Browse Recipes
                        </Link>
                    </div>
                </div>

                {/* Decorative Background Elements */}
                <div style={{
                    position: 'absolute',
                    top: '-10%',
                    right: '-5%',
                    width: '500px',
                    height: '500px',
                    background: 'radial-gradient(circle, rgba(108, 93, 211, 0.2) 0%, transparent 70%)',
                    filter: 'blur(40px)',
                    zIndex: 1
                }}></div>
            </motion.section>

            {/* Trending Section */}
            <section>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '30px' }}>
                    <h2 style={{ fontSize: '28px', display: 'flex', alignItems: 'center', gap: '12px' }}>
                        <Flame size={28} color="#F97316" />
                        Trending Now
                    </h2>
                    <Link to="/recipes" style={{ color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '6px', textDecoration: 'none' }}>
                        View All <ArrowRight size={16} />
                    </Link>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '30px' }}>
                    {[1, 2, 3].map((item) => (
                        <motion.div
                            key={item}
                            whileHover={{ y: -10 }}
                            className="glass-panel"
                            style={{ overflow: 'hidden', cursor: 'pointer' }}
                        >
                            <div style={{ height: '200px', background: '#222', position: 'relative' }}>
                                {/* Placeholder for image */}
                                <div style={{
                                    position: 'absolute',
                                    top: '16px',
                                    right: '16px',
                                    padding: '4px 12px',
                                    background: 'rgba(0,0,0,0.6)',
                                    backdropFilter: 'blur(4px)',
                                    borderRadius: '100px',
                                    fontSize: '12px',
                                    fontWeight: '600'
                                }}>
                                    <span style={{ color: '#FFD700' }}>★</span> 4.9
                                </div>
                            </div>
                            <div style={{ padding: '24px' }}>
                                <h3 style={{ fontSize: '20px', marginBottom: '8px' }}>Spicy Basil Chicken</h3>
                                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '14px', color: 'var(--text-muted)' }}>
                                    <span>30 mins</span>
                                    <span>Easy</span>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </section>

        </div>
    );
};

export default Dashboard;
