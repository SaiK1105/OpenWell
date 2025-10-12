import { GoogleGenAI, Chat } from "@google/genai";

// Declare the import.meta.env type for TypeScript
declare global {
  interface ImportMeta {
    env: Record<string, string | undefined>;
  }
}

let ai: GoogleGenAI | null = null;

const getAi = (): GoogleGenAI => {
  if (!ai) {
    // Try VITE_GEMINI_API_KEY first (for Vite environment), then fallback to API_KEY
    const apiKey = import.meta.env.VITE_GEMINI_API_KEY || process.env.API_KEY;
    if (!apiKey) {
      throw new Error("API_KEY is not set in environment variables.");
    }
    ai = new GoogleGenAI({ apiKey });
  }
  return ai;
};

export const createChatSession = (systemInstruction: string): Chat => {
  const genAI = getAi();
  return genAI.chats.create({
    model: "gemini-2.5-flash",
    config: {
      systemInstruction: systemInstruction,
    },
  });
};
