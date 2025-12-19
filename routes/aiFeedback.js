// backend/routes/aiFeedback.js

const express = require('express');
const router = express.Router();
const { getAIFeedback } = require('../gemini'); // Import the AI function

// POST /api/ai/feedback
router.post('/feedback', async (req, res) => {
    // Ensure the body has the required fields
    if (!req.body.interviewQuestion || !req.body.userAnswer) {
        return res.status(400).json({ message: 'Missing question or answer in request body.' });
    }

    const { interviewQuestion, userAnswer } = req.body;

    try {
        // Call the AI service to get the structured feedback
        const feedbackData = await getAIFeedback(interviewQuestion, userAnswer);
        
        // Send the complete feedback object back to the frontend
        res.json(feedbackData);
    } catch (error) {
        console.error('Error generating AI feedback:', error);
        // Send a generic error response back to the client
        res.status(500).json({ 
            detailedFeedback: "Internal server error during AI processing. See backend console for details." 
        });
    }
});

module.exports = router;