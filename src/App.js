
import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import './App.css'; 

import GoogleAuth from './components/GoogleAuth';
import Dashboard from './pages/Dashboard';

function App() {
    const [user, setUser] = useState(null);

    useEffect(() => {
        const storedUser = localStorage.getItem('user');
        if (storedUser) {
            setUser(JSON.parse(storedUser));
        }
    }, []);

    const handleLogout = () => {
        setUser(null);
        localStorage.removeItem('user');
    };

    return (
        <Router>
            <div className="app-container">
                
                {/* 1. FIXED LOGOUT BUTTON (Top-Right Corner) */}
                {user && (
                    <div className="top-right-controls">
                        <button 
                            onClick={handleLogout}
                            className="logout-btn"
                        >
                            Logout
                        </button>
                    </div>
                )}

                {/* 2. CENTERED MAIN CONTENT WRAPPER */}
                <div className="main-content-wrapper">
                    
                    {/* Title (Centered in the flow) */}
                    <header className="app-header">
                        <h1 className="header-title">
                            Real-Time AI Interview Feedback System
                        </h1>
                    </header>
                    
                    {/* Welcome Message (Centered, appears only after sign-in) */}
                    {user ? (
                        <div className="user-welcome">
                            <p>
                                Welcome, <span className="user-name">{user.displayName}</span>!
                            </p>
                        </div>
                    ) : (
                        <p className="text-gray mb-6">Please sign in to start your session.</p>
                    )}

                    {/* Routes (This is where the Interview Panel will load, centered below the welcome) */}
                    <Routes>
                        <Route 
                            path="/" 
                            element={user ? <Navigate to="/dashboard" /> : <GoogleAuth setUser={setUser} />} 
                        />
                        <Route 
                            path="/dashboard" 
                            element={user ? <Dashboard user={user} /> : <Navigate to="/" />} 
                        />
                    </Routes>
                </div>
            </div>
        </Router>
    );
}

export default App;