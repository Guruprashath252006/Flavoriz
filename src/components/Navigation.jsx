import React from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { UserButton, SignedIn, SignedOut, SignInButton } from '@clerk/clerk-react';
import { Home, Compass, ChefHat, Heart, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';

const Navigation = () => {
    const location = useLocation();

    return (
        <nav className="glass-nav fixed top-0 left-0 right-0 z-50 h-20 flex items-center justify-between px-6 lg:px-12" style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            zIndex: 1000,
            height: '80px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '0 40px'
        }}>
            {/* Logo */}
            <div className="flex items-center gap-3" style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <div style={{
                    width: '40px',
                    height: '40px',
                    borderRadius: '12px',
                    background: 'var(--gradient-main)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: 'white'
                }}>
                    <ChefHat size={24} />
                </div>
                <h1 style={{ fontSize: '24px', fontWeight: '800', letterSpacing: '-0.5px' }}>
                    Flavor<span className="text-gradient">iz</span>
                </h1>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center gap-1" style={{
                display: 'flex',
                background: 'rgba(255,255,255,0.05)',
                padding: '6px',
                borderRadius: '100px',
                border: '1px solid rgba(255,255,255,0.1)'
            }}>
                <NavPill to="/" icon={<Home size={18} />} label="Home" />
                <NavPill to="/recipes" icon={<Compass size={18} />} label="Discover" />
                <NavPill to="/match-magic" icon={<Sparkles size={18} />} label="Match Magic" activeColor="var(--accent)" />
                <NavPill to="/saved" icon={<Heart size={18} />} label="Saved" />
            </div>

            {/* User Actions */}
            <div className="flex items-center gap-4" style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
                <SignedOut>
                    <SignInButton mode="modal">
                        <button className="btn btn-primary" style={{ padding: '8px 20px', borderRadius: '12px', fontSize: '14px' }}>
                            Sign In
                        </button>
                    </SignInButton>
                </SignedOut>
                <SignedIn>
                    <UserButton appearance={{
                        elements: {
                            avatarBox: { width: '40px', height: '40px' }
                        }
                    }} />
                </SignedIn>
            </div>
        </nav>
    );
};

const NavPill = ({ to, icon, label, activeColor = 'var(--primary)' }) => {
    return (
        <NavLink
            to={to}
            style={({ isActive }) => ({
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                padding: '10px 24px',
                borderRadius: '100px',
                textDecoration: 'none',
                color: isActive ? 'white' : 'var(--text-muted)',
                background: isActive ? activeColor : 'transparent',
                fontWeight: isActive ? '600' : '500',
                transition: 'all 0.3s ease',
                fontSize: '14px'
            })}
        >
            {icon}
            <span>{label}</span>
        </NavLink>
    );
};

export default Navigation;
