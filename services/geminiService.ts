
import { GoogleGenAI } from "@google/genai";

// Fixed: Transcribe Persian audio to text using Gemini 2.5 Flash Native Audio.
// Corrected the contents structure to use the 'parts' object as per the latest SDK guidelines.
export const transcribeAudio = async (base64Audio: string) => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-native-audio-preview-09-2025',
      contents: {
        parts: [
          {
            inlineData: {
              mimeType: 'audio/ogg; codecs=opus',
              data: base64Audio,
            },
          },
          {
            text: "Please transcribe this Persian audio precisely into text. Just return the text.",
          },
        ],
      },
    });
    
    return response.text;
  } catch (error) {
    console.error("Gemini STT Error:", error);
    return null;
  }
};

// Fixed: Added missing summarizeWorklog function for the SEO Reporting Module.
export const summarizeWorklog = async (data: string) => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `لطفاً موارد زیر را که مربوط به فعالیت‌های سئو یک ماه اخیر است به صورت یک خلاصه مدیریتی جذاب و حرفه‌ای به زبان فارسی برای مدیر مرکز سلامت بنویس:\n\n${data}`,
    });
    return response.text;
  } catch (error) {
    console.error("Gemini Summarization Error:", error);
    return null;
  }
};

// Fixed: Test Gemini connection using gemini-3-flash-preview and process.env.API_KEY.
export const testGeminiConnection = async () => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: "Hello, confirm connection.",
    });
    return !!response.text;
  } catch {
    return false;
  }
};
