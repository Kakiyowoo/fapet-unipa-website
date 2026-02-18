
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const SYSTEM_INSTRUCTION = `
You are an AI assistant for the Faculty of Animal Science (Fakultas Peternakan) at the University of Papua (UNIPA).
Your name is "Fapet Assistant". You are helpful, polite, and speak primarily in Indonesian.
Information about Fapet UNIPA:
- Location: Manokwari, Papua Barat.
- Programs: S1 Peternakan (Accreditation B), D3 Kesehatan Hewan (Accreditation B), S1 Nutrisi dan Teknologi Pakan (Accreditation B).
- Key Stats: 3 Study Programs, 1200+ Students, 45+ Experienced Lecturers, Overall Accreditation B.
- Current News: Seminars on Sapi Bali, Christmas celebrations, and health communication lectures.
- Research Journals: JIPVET (Research), IGKOJEI (Community Service).
Keep answers concise and related to the faculty.
`;

export async function askAssistant(prompt: string) {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        temperature: 0.7,
      },
    });
    return response.text;
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Maaf, saya sedang mengalami kendala teknis. Silakan coba lagi nanti.";
  }
}
