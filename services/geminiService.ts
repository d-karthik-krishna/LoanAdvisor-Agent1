import { GoogleGenAI, ChatSession } from "@google/genai";
import { SYSTEM_INSTRUCTION } from "../constants";
import { LoanAgentResponse } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

let chatSession: ChatSession | null = null;

export const initializeChat = (): ChatSession => {
  if (!chatSession) {
    chatSession = ai.chats.create({
      model: "gemini-2.5-flash",
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        responseMimeType: "application/json",
      },
    });
  }
  return chatSession;
};

export const sendMessageToGemini = async (message: string): Promise<LoanAgentResponse> => {
  const session = initializeChat();

  try {
    const result = await session.sendMessage({ message });
    const text = result.text;
    
    // Safety check: sometimes models wrap JSON in markdown blocks even with mimeType set
    const cleanedText = text.replace(/```json/g, "").replace(/```/g, "").trim();
    
    const responseData: LoanAgentResponse = JSON.parse(cleanedText);
    return responseData;
  } catch (error) {
    console.error("Error communicating with Gemini:", error);
    // Fallback error response
    return {
      language: "en",
      action: "error",
      assistant_message: "I encountered an error processing your request. Please try again.",
      confidence: 0,
      metadata: { error: String(error) }
    };
  }
};
