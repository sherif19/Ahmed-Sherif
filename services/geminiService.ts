
import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const improveDescription = async (text: string): Promise<string> => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `ساعدني في تحسين هذا الوصف المهني باللغة العربية ليكون أكثر احترافية في بروتوفوليو الأعمال: "${text}"`,
      config: {
        systemInstruction: "You are a professional Arabic career coach and copywriter.",
      },
    });
    return response.text.trim();
  } catch (error) {
    console.error("Gemini Error:", error);
    return text;
  }
};
