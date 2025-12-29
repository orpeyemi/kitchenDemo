
import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const getMenuRecommendation = async (userInput: string) => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `User asks: "${userInput}". 
      You are the AI Concierge for "Mama T's Kitchen". 
      The menu includes: 
      1. Jollof Rice + Chicken (₦2,500) - Smoky and spicy.
      2. Fried Rice Combo (₦3,000) - Gourmet and veggie-filled.
      3. Sharwama + Drink (₦2,000) - Quick, creamy and satisfying.
      
      Recommend one specific dish from our menu based on their mood or request. Keep it short, appetizing, and friendly.`,
      config: {
        maxOutputTokens: 150,
        temperature: 0.7,
      }
    });
    return response.text;
  } catch (error) {
    console.error("Gemini Error:", error);
    return "I'm having trouble thinking of a dish right now, but you can't go wrong with our legendary Jollof Rice!";
  }
};
