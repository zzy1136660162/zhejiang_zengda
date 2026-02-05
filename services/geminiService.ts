
import { GoogleGenAI } from "@google/genai";

// AI Assistant service for浙江光大阀门制造有限公司
export const getAIAssistantResponse = async (userMessage: string) => {
  // Ensure the API key is sourced directly from environment variables as required.
  if (!process.env.API_KEY) {
    return "API Key is not configured. Please contact the administrator.";
  }

  try {
    // Fix: Correct initialization using named parameter apiKey with process.env.API_KEY directly.
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    
    // Fix: Using gemini-3-flash-preview for general text tasks and ensuring property access for .text.
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: userMessage,
      config: {
        systemInstruction: `You are the Official AI Assistant for 'Zhejiang Guangda Valve Manufacturing Co., Ltd.' (浙江光大阀门制造有限公司). 
        Key facts about the company:
        - Founded: 1992.
        - Primary Contact: 周经理 (Manager Zhou), Phone: 18868252593.
        - Address: 浙江省温州市鹿城区渔藤路776号.
        - Bases: Wenzhou Lucheng, Shanghai Xinshen, Lishui Industrial Park.
        - Certifications: API (USA), CE (EU), TS (China), ISO9001.
        - Notable Cases: Flanged ventilation butterfly valves, expansion valves, signal valves, and high-performance hard-seal butterfly valves.
        - Tone: Professional, authoritative, technically expert.
        Always promote quality and high-pressure safety standards. Suggest contacting Manager Zhou for pricing or technical selection.`,
        temperature: 0.7,
      },
    });

    // Fix: accessing the .text property directly instead of calling it as a method.
    return response.text;
  } catch (error) {
    console.error("Gemini Error:", error);
    return "抱歉，目前由于技术原因我无法回答您的问题，请稍后再试或直接拨打周经理的服务热线：18868252593。";
  }
};