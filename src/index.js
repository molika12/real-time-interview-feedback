
import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import './index.css'; // Keep or modify based on your setup

// Import the Google OAuth Provider
import { GoogleOAuthProvider } from '@react-oauth/google';

// Get the Client ID from the environment variables
const clientId = process.env.REACT_APP_GOOGLE_CLIENT_ID;

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    {/* Wrap the App component with the GoogleOAuthProvider */}
    <GoogleOAuthProvider clientId={clientId}>
      <App />
    </GoogleOAuthProvider>
  </React.StrictMode>
);