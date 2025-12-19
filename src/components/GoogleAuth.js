// frontend/src/components/GoogleAuth.js - Updated with custom classes

import React from 'react';
import { useGoogleLogin } from '@react-oauth/google';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import './GoogleAuth.css'; // Add a local CSS file

function GoogleAuth({ setUser }) {
    const navigate = useNavigate();

    // ... (handleGoogleLoginSuccess function remains the same) ...
    const handleGoogleLoginSuccess = async (tokenResponse) => {
        try {
            // 1. Fetch user data from Google
            const userInfoResponse = await axios.get(
                'https://www.googleapis.com/oauth2/v3/userinfo',
                {
                    headers: {
                        Authorization: `Bearer ${tokenResponse.access_token}`,
                    },
                }
            );
            
            const userData = userInfoResponse.data;
            
            // Prepare data for the backend
            const backendData = {
                googleId: userData.sub,
                displayName: userData.name,
                email: userData.email,
                image: userData.picture,
            };

            // 2. Send user data to your Node.js backend
            const backendResponse = await axios.post(
                'http://localhost:5000/api/auth/register',
                backendData
            );

            // 3. Store user data in state and redirect
            if (backendResponse.data.success) {
                const loggedInUser = backendResponse.data.user;
                setUser(loggedInUser);
                localStorage.setItem('user', JSON.stringify(loggedInUser)); 
                navigate('/dashboard');
            }

        } catch (error) {
            console.error('Login/Registration failed:', error.response?.data || error.message);
            alert('Authentication failed. Check your network or server status.');
        }
    };

    const login = useGoogleLogin({
        onSuccess: handleGoogleLoginSuccess,
        scope: 'email profile', 
    });

    // frontend/src/components/GoogleAuth.js - UPDATED STRUCTURE

// ... (imports and functions remain the same) ...

    return (
        <div className="landing-page-container">
            <div className="hero-card">
                
                {/* Hero Section */}
                <h2 className="hero-headline">
                    Ace Your Tech Interview with AI-Powered Feedback
                </h2>
                <p className="hero-description">
                    Practice coding questions and behavioral prompts. Get instant, detailed analysis on your clarity, technical depth, and confidence from the Gemini model.
                </p>

                {/* Feature List */}
                <div className="features-grid">
                    <div className="feature-item">
                        <h3>🎙️ Real-Time Transcription</h3>
                        <p>Speak naturally, and see your answer transcribed instantly.</p>
                    </div>
                    <div className="feature-item">
                        <h3>🎯 Gemini AI Evaluation</h3>
                        <p>Receive objective scores on structure and technical accuracy.</p>
                    </div>
                    <div className="feature-item">
                        <h3>📈 Actionable Reports</h3>
                        <p>Get personalized advice to improve your next response.</p>
                    </div>
                    <div className="trust-indicators">
  <span className="trust-item">No credit card required</span>
  <span className="trust-item">Your data is secure</span>
  <span className="trust-item">Get started in seconds</span>
</div>
                </div>


                {/* Sign-in Button */}
                <div className="auth-action-box">
                    <p className="auth-prompt">Ready to start practicing?</p>
                    <button 
                        onClick={() => login()}
                        className="google-auth-btn"
                    >
                        <img 
                            src="https://img.icons8.com/color/24/000000/google-logo.png" 
                            alt="Google" 
                            className="google-icon" 
                        />
                        <span>Sign in with Google to Begin</span>
                    </button>
                </div>
            </div>
        </div>
    );
}

export default GoogleAuth;