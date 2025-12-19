// backend/routes/auth.js

const express = require('express');
const router = express.Router();
const User = require('../models/User'); // Import the User model

// @desc    Register or Login user (simulated)
// @route   POST /api/auth/register
// @access  Public
router.post('/register', async (req, res) => {
    try {
        const { googleId, displayName, email, image } = req.body;

        // 1. Check if user already exists
        let user = await User.findOne({ googleId });

        if (user) {
            // User found, return success (simulated login)
            return res.status(200).json({ 
                success: true, 
                message: 'User logged in successfully.', 
                user: user 
            });
        }

        // 2. User does not exist, create a new user
        user = await User.create({
            googleId,
            displayName,
            email,
            image,
        });

        // Return the newly created user
        res.status(201).json({ 
            success: true, 
            message: 'User registered successfully.', 
            user: user 
        });
        
    } catch (err) {
        console.error(err);
        res.status(500).json({ 
            success: false, 
            message: 'Server Error during registration/login.' 
        });
    }
});

module.exports = router;