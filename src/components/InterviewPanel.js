// frontend/src/components/InterviewPanel.js - Updated with custom classes

import React, { useState, useRef } from 'react';
import axios from 'axios';
import './InterviewPanel.css'; // Add a local CSS file

const AI_API_URL = 'http://localhost:5000/api/ai/feedback';

const interviewQuestions = [
    "Explain the event loop in JavaScript.",
    "Describe a time you solved a complex technical bug.",
    "What is the difference between a virtual DOM and a regular DOM?",
];

function InterviewPanel() {
    const [currentQuestion, setCurrentQuestion] = useState(interviewQuestions[0]);
    const [isRecording, setIsRecording] = useState(false);
    const [transcript, setTranscript] = useState('');
    const [feedback, setFeedback] = useState(null);
    const [loading, setLoading] = useState(false);
    
    const recognitionRef = useRef(null);
    
    // Helper function to dynamically style the score based on its value
    const getScoreClass = (score) => {
        if (score >= 8) return 'score-high';
        if (score >= 5) return 'score-medium';
        return 'score-low';
    };

    // ... (All startRecording, stopRecording, getFeedback, and nextQuestion functions remain the same) ...
    const startRecording = () => {
        if (!('webkitSpeechRecognition' in window)) {
            alert("Speech recognition is not supported in your browser. Use Chrome or a modern browser.");
            return;
        }

        const SpeechRecognition = window.webkitSpeechRecognition;
        const SpeechGrammarList = window.SpeechGrammarList;

        const recognition = new SpeechRecognition();
        recognition.lang = 'en-US';
        recognition.interimResults = false; 
        recognition.maxAlternatives = 1;
        
        const grammar = '#JSGF V1.0; grammar keywords; public <keyword> = express | mongodb | react | node | closure | scope ;';
        const speechRecognitionList = new SpeechGrammarList();
        speechRecognitionList.addFromString(grammar, 1);
        recognition.grammars = speechRecognitionList;

        recognition.onstart = () => {
            setIsRecording(true);
            setTranscript('');
            setFeedback(null);
        };

        recognition.onresult = (event) => {
            const finalTranscript = event.results[0][0].transcript;
            setTranscript(finalTranscript);
        };

        recognition.onerror = (event) => {
            console.error('Speech recognition error:', event.error);
            setIsRecording(false);
            alert(`Recognition Error: ${event.error}`);
        };

        recognition.onend = () => {
            setIsRecording(false);
            if (transcript) {
                getFeedback(currentQuestion, transcript);
            }
        };

        recognitionRef.current = recognition;
        recognition.start();
    };

    const stopRecording = () => {
        if (recognitionRef.current) {
            recognitionRef.current.stop();
        }
        setIsRecording(false);
    };

    const getFeedback = async (question, answer) => {
        setLoading(true);
        try {
            const res = await axios.post(AI_API_URL, {
                interviewQuestion: question,
                userAnswer: answer,
            });
            setFeedback(res.data);
        } catch (err) {
            console.error("Failed to get AI feedback:", err);
            setFeedback({ detailedFeedback: "Error connecting to AI service." });
        } finally {
            setLoading(false);
        }
    };
    
    const nextQuestion = () => {
        const currentIndex = interviewQuestions.indexOf(currentQuestion);
        const nextIndex = (currentIndex + 1) % interviewQuestions.length;
        setCurrentQuestion(interviewQuestions[nextIndex]);
        setTranscript('');
        setFeedback(null);
    }
    // ... (End of unchanged functions) ...


    return (
        <div className="interview-panel">
            <h2 className="panel-title">AI Interview Session</h2>
            
            {/* Current Question Card */}
            <div className="question-card">
                <h3 className="card-heading">Current Question:</h3>
                <p className="question-text">{currentQuestion}</p>
            </div>

            {/* Control Buttons */}
            <div className="control-buttons">
                <button 
                    onClick={isRecording ? stopRecording : startRecording}
                    disabled={loading}
                    className={`record-btn ${isRecording ? 'stop-recording' : 'start-recording'}`}
                >
                    {isRecording ? ' STOP & Get Feedback' : ' START Recording'}
                </button>
                <button 
                    onClick={nextQuestion}
                    disabled={isRecording || loading}
                    className="next-question-btn"
                >
                    Next Question
                </button>
            </div>

            {/* Display Transcript */}
            {transcript && (
                <div className="transcript-box">
                    <h4 className="transcript-heading">Your Transcribed Response:</h4>
                    <p className="transcript-text">{transcript}</p>
                </div>
            )}

            {/* Display AI Feedback */}
            {loading && <p className="loading-message">Analyzing response with Gemini...</p>}
            
            {feedback && feedback.detailedFeedback && (
                <div className="feedback-report">
                    <h4 className="feedback-heading"> AI Feedback Report:</h4>
                    <div className="score-summary">
                        {feedback.overallScore !== undefined && (
                            <div className="score-item">
                                <strong>Overall Score:</strong>
                                <span className={`overall-score ${getScoreClass(feedback.overallScore)}`}>
                                    {feedback.overallScore}/10
                                </span>
                            </div>
                        )}
                        <div className="score-item">
                            <strong>Clarity:</strong> 
                            <span className={`detail-score ${getScoreClass(feedback.clarityScore)}`}>
                                {feedback.clarityScore}/10
                            </span>
                        </div>
                        <div className="score-item">
                            <strong>Technical Depth:</strong> 
                            <span className={`detail-score ${getScoreClass(feedback.depthScore)}`}>
                                {feedback.depthScore}/10
                            </span>
                        </div>
                        <div className="score-item">
                            <strong>Confidence:</strong> 
                            <span className="confidence-level">{feedback.confidence}</span>
                        </div>
                    </div>
                    
                    <p className="detailed-advice">
                        <strong>Actionable Advice:</strong> {feedback.detailedFeedback}
                    </p>
                </div>
            )}
        </div>
    );
}

export default InterviewPanel;