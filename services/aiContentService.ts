
import { GoogleGenAI } from "@google/genai";
import { Product } from "../types";

export const generateLiveScript = async (product: Product, lang: 'vi' | 'en') => {
  // Fix: Use the named parameter and process.env.API_KEY directly as per the latest SDK rules
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  const prompt = `Write a professional and engaging livestream sales script for this product: ${product.name}. 
    Focus on: Storytelling, key features, and a call to action. Language: ${lang === 'vi' ? 'Vietnamese' : 'English'}.`;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
    });
    // Fix: Access the .text property directly instead of calling a method or digging into candidates
    return response.text || "AI is preparing the script...";
  } catch (error) {
    return "Error generating script. AI is taking a break.";
  }
};
