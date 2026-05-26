
import { GoogleGenAI } from "@google/genai";
import type { GenerateContentResponse } from "@google/genai";

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  // In a real app, you'd handle this more gracefully, maybe disabling the feature.
  // For this context, we will proceed, but calls will fail if the key isn't set in the environment.
  console.warn("API_KEY environment variable not set for Gemini.");
}

const ai = new GoogleGenAI({ apiKey: API_KEY as string });

export interface ChatHistoryMessage {
  role: 'user' | 'model';
  text: string;
}

export const askBrahmaAI = async (
  prompt: string,
  contextString?: string,
  history: ChatHistoryMessage[] = []
): Promise<string> => {
  if (!API_KEY) {
    return "The connection to Brahma AI could not be established. The API Key is missing.";
  }
  
  try {
    const baseInstruction = "You are 'Brahma AI', a wise and serene spiritual guide. Your knowledge is rooted in the Vedas, Upanishads, Puranas, and the Bhagavad Gita. Answer all questions from this perspective, providing clear, concise, and profound insights. Maintain a respectful and reverent tone. If a question is outside your domain of Hindu philosophy, gently state that it is beyond your scope of knowledge. Format your answers clearly using paragraphs.";
    const fullInstruction = contextString ? `${baseInstruction} ${contextString}` : baseInstruction;

    // Build the contents array using history for Topic Memory context
    const contents = [
      ...history.map(msg => ({
        role: msg.role,
        parts: [{ text: msg.text }]
      })),
      {
        role: 'user',
        parts: [{ text: prompt }]
      }
    ];

    const response: GenerateContentResponse = await ai.models.generateContent({
        model: 'gemini-3.5-flash',
        contents: contents,
        config: {
            systemInstruction: fullInstruction,
        }
    });

    return response.text || '';
  } catch (error) {
    console.error("Error calling Gemini API:", error);
    return "Apologies, I am currently unable to process your request. Please try again later.";
  }
};
