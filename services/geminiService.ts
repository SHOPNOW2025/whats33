import { GoogleGenAI } from "@google/genai";

export const generateMarketingMessage = async (prompt: string): Promise<string> => {
  try {
    // Fix: Always use the exact named parameter for apiKey from process.env.API_KEY
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `بصفتك خبير تسويق عبر واتساب، قم بكتابة رسالة تسويقية احترافية بناءً على الوصف التالي باللغة العربية. استخدم الرموز التعبيرية (Emojis) واجعلها جذابة. الوصف: ${prompt}`,
      config: {
        temperature: 0.7,
        topP: 0.8,
      }
    });
    // Fix: Directly access the .text property from the response as per guidelines
    return response.text || "عذراً، لم أتمكن من توليد الرسالة.";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "خطأ في الاتصال بالذكاء الاصطناعي.";
  }
};