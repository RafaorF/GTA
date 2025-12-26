
import { GoogleGenAI } from "@google/genai";

/**
 * Fix: Use process.env.API_KEY directly when initializing GoogleGenAI and create 
 * the instance right before making the API call to ensure context is fresh.
 */
export const getGeminiResponse = async (prompt: string, context?: string) => {
  // Create a new instance right before the call as per guidelines
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY as string });

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Contexto do Navegador: ${context || 'Navegação geral'}\n\nUsuário: ${prompt}`,
      config: {
        systemInstruction: "Você é o assistente do VideoGemini, um navegador embutido no FiveM. Ajude o jogador com informações rápidas, resumos de sites ou comandos de jogo. Seja conciso e direto.",
        temperature: 0.7,
      }
    });

    // The text property is a getter, not a function.
    return response.text || "Sem resposta do assistente.";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Ocorreu um erro ao processar sua solicitação.";
  }
};
