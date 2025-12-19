// backend/server.js

const express = require('express');
const dotenv = require('dotenv');
const mongoose = require('mongoose');
const cors = require('cors');

// Load environment variables from .env file
dotenv.config();

const app = express();

// --- Middleware ---
// Enable CORS for frontend communication (http://localhost:3000)
app.use(cors()); 
// Body parser for application/json requests
app.use(express.json()); 

const connectDB = async () => {
    try {
        // Use the MONGO_URI from the .env file
        const conn = await mongoose.connect(process.env.MONGO_URI);
        console.log(`MongoDB connected successfully: ${conn.connection.host}`);
    } catch (err) {
        console.error(`MongoDB connection error: ${err.message}`);
        process.exit(1); // Exit process with failure if connection fails
    }
};

connectDB();

app.use('/api/auth', require('./routes/auth'));

app.use('/api/ai', require('./routes/aiFeedback')); 

app.get('/', (req, res) => {
    res.send('AI Interview Feedback API is running...');
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));