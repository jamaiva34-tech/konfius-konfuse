
import { GoogleGenAI, Type } from "@google/genai";
import { AnalysisResult, VideoDuration } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || "" });

const SCHEMA = {
  type: Type.OBJECT,
  properties: {
    overallSummary: { type: Type.STRING },
    overallStyle: { type: Type.STRING },
    keywords: { type: Type.ARRAY, items: { type: Type.STRING } },
    scenes: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          timestamp: { type: Type.STRING, description: "Estimated time range e.g. 0:00-0:05" },
          description: { type: Type.STRING, description: "Original English description" },
          translation: { type: Type.STRING, description: "Indonesian translation of the description" },
          soraPrompt: { type: Type.STRING },
          veoPrompt: { type: Type.STRING },
          standardPrompt: { type: Type.STRING }
        },
        required: ["timestamp", "description", "translation", "soraPrompt", "veoPrompt", "standardPrompt"]
      }
    }
  },
  required: ["overallSummary", "overallStyle", "keywords", "scenes"]
};

const PROMPT_INSTRUCTION = (duration: VideoDuration) => `
  Analyze this video and break it down into logical scenes. 
  For each scene:
  1. Detailed summary in English.
  2. Accurate translation of that summary into Indonesian (Bahasa Indonesia).
  3. Sora prompt (physics/realistic motion).
  4. Veo 3 prompt (cinematic/lighting focus).
  5. Standard prompt.
  Assume target duration is ${duration}.
  Output MUST be valid JSON.
`;

export const analyzeVideoFile = async (base64Video: string, mimeType: string, duration: VideoDuration): Promise<AnalysisResult> => {
  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: [
      {
        parts: [
          { inlineData: { data: base64Video, mimeType: mimeType } },
          { text: PROMPT_INSTRUCTION(duration) }
        ]
      }
    ],
    config: {
      responseMimeType: "application/json",
      responseSchema: SCHEMA
    }
  });

  return JSON.parse(response.text || "{}") as AnalysisResult;
};

export const analyzeVideoUrl = async (url: string, duration: VideoDuration): Promise<AnalysisResult> => {
  const response = await ai.models.generateContent({
    model: "gemini-3-pro-preview",
    contents: `Analyze the video at this URL: ${url}. 
    ${PROMPT_INSTRUCTION(duration)}`,
    config: {
      tools: [{ googleSearch: {} }],
      responseMimeType: "application/json",
      responseSchema: SCHEMA
    }
  });

  return JSON.parse(response.text || "{}") as AnalysisResult;
};
