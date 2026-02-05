import { useEffect } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { useAuth } from '@clerk/clerk-react';
import { setAuthToken } from './services/api';
import Navigation from './components/Navigation';
import Dashboard from './pages/Dashboard';
import RecipeDiscovery from './pages/RecipeDiscovery';
import MatchMagic from './pages/MatchMagic';
import RecipeDetail from './pages/RecipeDetail';

// Placeholder for Saved (can be similar to Discovery but filtered)
const Placeholder = ({ title }) => (
    <div style={{ paddingTop: '120px', textAlign: 'center' }}>
        <h1 style={{ fontSize: '40px' }}>{title}</h1>
        <p style={{ color: 'var(--text-muted)', marginTop: '20px' }}>Coming soon in the next update.</p>
    </div>
);

function App() {
    const { getToken } = useAuth();

    useEffect(() => {
        // Set up the interceptor to attach the token to every request
        setAuthToken(getToken);
    }, [getToken]);

    return (
        <div className="app-container">
            <Navigation />
            <main>
                <Routes>
                    <Route path="/" element={<Dashboard />} />
                    <Route path="/recipes" element={<RecipeDiscovery />} />
                    <Route path="/recipe/:id" element={<RecipeDetail />} />
                    <Route path="/match-magic" element={<MatchMagic />} />
                    <Route path="/saved" element={<Placeholder title="Saved Recipes" />} />
                    <Route path="/profile" element={<Placeholder title="Profile" />} />
                    <Route path="*" element={<Navigate to="/" replace />} />
                </Routes>
            </main>
        </div>
    );
}

export default App;
