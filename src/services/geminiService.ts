import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export async function getSmartThemeSuggestions(userBusiness: string, userProject: string) {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `User owns a ${userBusiness} business and wants a ${userProject} project. Suggest 3 premium website theme concepts including title, primary color palette, and 3 key features for each. Return only valid JSON array of objects.`,
      config: {
        responseMimeType: "application/json",
      }
    });

    return JSON.parse(response.text);
  } catch (error) {
    console.error("AI Error:", error);
    return [];
  }
}

export async function chatWithAIAssistant(message: string, context: any) {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `You are the lead AI strategist for Akrit Web Studio. User asks: ${message}. Base your answer on their project context: ${JSON.stringify(context)}. Be professional, futuristic, and premium in your tone.`,
    });

    return response.text;
  } catch (error) {
    return "The AI system is temporarily offline for maintenance. Please try again shortly.";
  }
}
