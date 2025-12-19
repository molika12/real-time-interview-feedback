// backend/models/User.js

const mongoose = require('mongoose');

const UserSchema = new mongoose.Schema({
    // User ID is provided by Google during sign-in (OAuth 2.0)
    googleId: {
        type: String,
        required: true,
        unique: true
    },
    // The user's full name
    displayName: {
        type: String,
        required: true,
    },
    // The user's email address
    email: {
        type: String,
        required: true,
        unique: true
    },
    // The user's Google profile picture
    image: {
        type: String,
    },
    // Timestamp for when the user was created
    createdAt: {
        type: Date,
        default: Date.now,
    },
});

module.exports = mongoose.model('User', UserSchema);