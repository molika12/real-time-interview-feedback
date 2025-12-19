const { GoogleGenAI } = require('@google/genai');

const ai = new GoogleGenAI({});
const model = "gemini-2.5-flash"; 

function safeJsonParse(text) {
    let cleanedText = text.trim();

    if (cleanedText.startsWith('```json')) {
        cleanedText = cleanedText.substring(7);
    }
    if (cleanedText.endsWith('```')) {
        cleanedText = cleanedText.substring(0, cleanedText.length - 3);
    }

    cleanedText = cleanedText.trim();

    try {
        return JSON.parse(cleanedText);
    } catch (error) {
        console.error("JSON Parsing failed after cleaning:", error);
        console.error("Raw text that failed parsing:", cleanedText);
        return {
            overallScore: 0,
            detailedFeedback: "AI evaluation received invalid format and could not be processed. Please try again.",
        };
    }
}


async function getAIFeedback(interviewQuestion, userAnswer) {
    const prompt = `
        You are an expert AI interview evaluator. Your task is to provide real-time, constructive feedback on an interview response.
        The interview question was: "${interviewQuestion}"
        The user's response was: "${userAnswer}"

        Analyze the response for three things:
        1. **Clarity & Structure:** Was the answer easy to follow? (Score 1-10)
        2. **Technical Depth:** Did they cover the required technical points accurately and thoroughly? (Score 1-10)
        3. **Confidence & Tone:** Based on the text, what is the perceived confidence level? (High, Medium, Low)

        Provide your full evaluation in a single JSON object format. DO NOT include any text, preamble, or markdown outside the JSON object itself.
        {
          "overallScore": [Calculate an average of Clarity and Depth scores, round to 1 decimal],
          "clarityScore": [1-10],
          "depthScore": [1-10],
          "confidence": "[High/Medium/Low]",
          "detailedFeedback": "[A paragraph of constructive criticism and actionable advice.]"
        }
    `;

    try {
        const response = await ai.models.generateContent({
            model: model,
            contents: prompt,
            config: {
                responseMimeType: "application/json",
            },
        });

        return safeJsonParse(response.text);

    } catch (error) {
        console.error("Gemini API Request Error (Check GEMINI_API_KEY):", error);
        return {
            overallScore: 0,
            detailedFeedback: "AI evaluation service is temporarily unavailable. Check your network or API Key.",
        };
    }
}

module.exports = { getAIFeedback };