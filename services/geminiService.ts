import { GoogleGenAI } from "@google/genai";

// Helper to get the API client securely
const getAiClient = () => {
  const apiKey = process.env.API_KEY;
  if (!apiKey) {
    console.error("API Key is missing");
    throw new Error("API Key is required for AI services");
  }
  return new GoogleGenAI({ apiKey });
};

export const chatWithConsultant = async (userMessage: string, history: string[]): Promise<string> => {
  try {
    const ai = getAiClient();
    
    // Constructing the prompt with context
    const systemInstruction = `
      You are a senior consultant for 'Emigrate', a premium travel agency and student consultancy firm.
      
      Your services include:
      1. Student Visas: UK, Canada, USA, Australia, Europe, Malaysia, China, Turkey, UAE.
      2. Visit Visas: Global tourist and business visas.
      3. Air Tickets: International and Domestic.
      4. By-Road Tickets: Inter-city and cross-border bus travel.
      5. Travel Packages: Honeymoon, Family, Adventure.

      Tone: Professional, polite, helpful, and concise.
      
      Goal: Answer user queries about visa requirements, travel destinations, or ticket bookings. 
      Always encourage them to fill out an application form or contact an agent for specific pricing.
      
      Do not invent fake flight prices. Give estimates or general advice.
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: [
        { role: 'user', parts: [{ text: systemInstruction }] }, // Pre-prompt context
        ...history.map(msg => ({ role: 'user', parts: [{ text: msg }] })), // Simple history simulation
        { role: 'user', parts: [{ text: userMessage }] }
      ],
      config: {
        temperature: 0.7,
        maxOutputTokens: 300,
      }
    });

    return response.text || "I'm sorry, I couldn't generate a response at this moment.";
  } catch (error) {
    console.error("Error chatting with consultant:", error);
    return "I'm currently experiencing high traffic. Please try again or contact our support directly.";
  }
};
