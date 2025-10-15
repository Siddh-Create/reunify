
import { GoogleGenAI, Modality } from "@google/genai";
import type { Part } from '@google/genai';

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

const PROMPT = `
You are an expert at photo manipulation. Take the person from the first image and the person from the second image and create a new, photorealistic image where they are hugging each other warmly. 
Preserve their individual features, facial expressions, and clothing as accurately as possible. 
The background of the new image should be a soft, neutral, and out-of-focus setting, like a park or a cozy room. 
The final image should look natural and emotionally resonant.
`;

export async function reunifyImages(imagePart1: Part, imagePart2: Part): Promise<string> {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: {
        parts: [
          imagePart1,
          imagePart2,
          {
            text: PROMPT,
          },
        ],
      },
      config: {
        responseModalities: [Modality.IMAGE],
      },
    });

    const firstPart = response.candidates?.[0]?.content?.parts?.[0];

    if (firstPart && firstPart.inlineData) {
      const base64ImageBytes: string = firstPart.inlineData.data;
      const mimeType = firstPart.inlineData.mimeType;
      return `data:${mimeType};base64,${base64ImageBytes}`;
    } else {
      throw new Error("No image data received from the API.");
    }
  } catch (error) {
    console.error("Error calling Gemini API:", error);
    throw new Error("Failed to generate image with Gemini API.");
  }
}
