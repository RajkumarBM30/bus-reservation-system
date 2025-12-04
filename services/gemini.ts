import { GoogleGenAI, Type } from "@google/genai";
import { TravelInsight } from "../types";

// Initialize AI
// NOTE: We assume process.env.API_KEY is available. 
// In a real app, this should be proxied through a backend to hide the key.
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const getTravelInsight = async (origin: string, destination: string): Promise<TravelInsight | null> => {
  if (!process.env.API_KEY) return null;

  try {
    const prompt = `Give me a very brief, exciting travel insight for a bus trip from ${origin} to ${destination} in India. Include weather expectation for this season and 3 quick tips.`;

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            summary: { type: Type.STRING, description: "A 1-sentence interesting fact or scenic highlight of this route." },
            weather: { type: Type.STRING, description: "Current season weather expectation." },
            tips: { 
              type: Type.ARRAY, 
              items: { type: Type.STRING },
              description: "3 short travel tips for this specific route."
            }
          }
        }
      }
    });

    if (response.text) {
      return JSON.parse(response.text) as TravelInsight;
    }
    return null;

  } catch (error) {
    console.error("Gemini AI Error:", error);
    return null;
  }
};
