 const { GoogleGenAI } = require("@google/genai");

const ai = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY
});

const askBusinessAI = async (business, question, history = []) => {

    const historyText = history
        .map(item => `
User: ${item.question}
AI: ${item.answer}
`)
        .join("\n");

    const prompt = `
You are an AI Business Consultant.

Business Name: ${business.name}
Industry: ${business.industry}
Description: ${business.description || "Not provided"}
Website: ${business.website || "Not provided"}

Previous Conversation:
${historyText}

User Question:
${question}

Give practical, professional business advice.
`;

    const response = await ai.models.generateContent({
         model: "gemini-3.5-flash",
        contents: prompt
    });

    return response.text;
};

module.exports = {
    askBusinessAI
};