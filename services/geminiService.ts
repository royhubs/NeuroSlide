import { GoogleGenAI } from "@google/genai";

const AI_MODEL = 'gemini-2.5-flash-image';

export const processSlideImage = async (imageBase64: string, prompt: string): Promise<string> => {
  try {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    
    // Clean base64 string if it contains metadata header
    const cleanBase64 = imageBase64.replace(/^data:image\/(png|jpeg|jpg);base64,/, '');

    const response = await ai.models.generateContent({
      model: AI_MODEL,
      contents: {
        parts: [
          {
            inlineData: {
              data: cleanBase64,
              mimeType: 'image/jpeg', // Assuming PDF conversion outputs JPEG or PNG
            },
          },
          {
            text: prompt,
          },
        ],
      },
      // Note: gemini-2.5-flash-image / nano banana does NOT support responseMimeType or responseSchema
    });

    // Iterate through parts to find the image
    const candidates = response.candidates;
    if (candidates && candidates.length > 0) {
      const firstCandidate = candidates[0];
      // Check if content exists
      if (firstCandidate && firstCandidate.content && firstCandidate.content.parts) {
         const parts = firstCandidate.content.parts;
         for (const part of parts) {
           if (part.inlineData && part.inlineData.data) {
             return `data:image/png;base64,${part.inlineData.data}`;
           }
         }
      }
    }

    console.warn("Gemini response did not contain image data:", JSON.stringify(response, null, 2));
    throw new Error("No image data found in response");
  } catch (error) {
    console.error("Gemini Processing Error:", error);
    throw error;
  }
};