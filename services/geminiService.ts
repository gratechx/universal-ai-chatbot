
import { GoogleGenAI } from "@google/genai";
import type { Message } from '../types';
import { Role } from '../types';

export const generateResponse = async (history: Message[], systemInstruction: string): Promise<string> => {
  if (!process.env.API_KEY || process.env.API_KEY === 'mock-api-key-for-local-dev') {
    console.warn("API_KEY environment variable not set. Using mock response.");
    return new Promise(resolve => {
        setTimeout(() => {
            resolve("أهلاً بك! يبدو أن مفتاح الواجهة البرمجية (API Key) غير مُعد. يرجى إعداده للمتابعة.");
        }, 1000);
    });
  }
  
  try {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

    const contents = history
        .filter(msg => msg.role === Role.User || msg.role === Role.Assistant)
        .map(message => ({
            role: message.role === Role.User ? 'user' : 'model',
            parts: [{ text: message.content }],
        }));
    
    const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: contents,
        config: {
            systemInstruction: systemInstruction,
        }
    });

    return response.text;
  } catch (error) {
    console.error("Error calling Gemini API:", error);
    throw new Error("Failed to generate response from AI.");
  }
};
