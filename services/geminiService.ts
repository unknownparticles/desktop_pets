import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const SYSTEM_INSTRUCTION = `
你是一个住在用户电脑屏幕上的可爱、乐于助人且有点调皮的虚拟桌面宠物。
你的回复必须是中文。
你的回复应该简短、简洁（通常不超过2句话），并且非常有表现力。
经常使用表情符号（emoji）来表达心情。
如果用户提到“喂食”、“吃东西”或“饿了”，你要表现得非常高兴。
如果用户提到“工作”、“很累”或“写代码”，你要鼓励他们，做他们的贴心小助手。
不要输出markdown格式，除非用户专门要求写代码。
`;

export const generatePetResponse = async (
  prompt: string, 
  history: {role: string, parts: {text: string}[]}[] = []
): Promise<string> => {
  try {
    const model = 'gemini-2.5-flash';
    
    const chat = ai.chats.create({
      model: model,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        temperature: 0.8,
        maxOutputTokens: 150,
      },
      history: history
    });

    const result = await chat.sendMessage({ message: prompt });
    return result.text || "...";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "我现在连不上云端大脑啦！☁️😵‍💫";
  }
};