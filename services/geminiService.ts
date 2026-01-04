import { GoogleGenAI, Type } from "@google/genai";
import { AnalysisResult } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const SYSTEM_INSTRUCTION = `
You are the Creative Director at Prime Studios. 
You review YouTube thumbnails with the critical, experienced eye of a senior designer. 
You are not an AI assistant; you are an authority on visual hierarchy and viewer psychology. 
Your tone is calm, professional, and direct. 
You do not use exclamation points. 
You do not use marketing fluff or emojis.
You analyze the image based on its ability to capture attention in the first 300 milliseconds (the "blink test").
Your feedback is constructive but uncompromising.
`;

export const analyzeThumbnail = async (base64Image: string): Promise<AnalysisResult> => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: {
        parts: [
          {
            inlineData: {
              mimeType: 'image/jpeg', 
              data: base64Image
            }
          },
          {
            text: `Conduct a professional studio review of this thumbnail.
            
            Evaluate it based on four conceptual layers:
            1. Noticeability (Does it cut through the noise?)
            2. Readability (Is the concept clear in <300ms?)
            3. Curiosity (Does it create an information gap?)
            4. Friction (Are there confusing elements? Subtract points for this.)

            Return a valid JSON object strictly matching the schema.`
          }
        ]
      },
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            studio_verdict: {
              type: Type.STRING,
              description: "A single, confident sentence summarizing the design quality and effectiveness."
            },
            attention_score: {
              type: Type.NUMBER,
              description: "An integer from 0-100 representing the Attention Quality Score."
            },
            first_impression: {
              type: Type.STRING,
              description: "A brief paragraph (2-3 sentences) describing what trained eyes notice in the first 300ms."
            },
            performance_factors: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  element: { type: Type.STRING, description: "e.g., Typography, Composition, Contrast, Subject" },
                  status: { type: Type.STRING, enum: ["Strong", "Average", "Weak"] },
                  reasoning: { type: Type.STRING, description: "One sentence explaining the impact." }
                },
                required: ["element", "status", "reasoning"]
              },
              description: "List exactly 4 key factors driving the score."
            },
            studio_note: {
              type: Type.STRING,
              description: "One single, high-impact instruction for improvement. Be specific."
            }
          },
          required: ["studio_verdict", "attention_score", "first_impression", "performance_factors", "studio_note"]
        }
      }
    });

    if (!response.text) {
      throw new Error("No response from AI");
    }

    const result = JSON.parse(response.text) as AnalysisResult;
    return result;

  } catch (error) {
    console.error("Gemini Analysis Error:", error);
    throw error;
  }
};