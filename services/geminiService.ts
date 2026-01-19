import { GoogleGenAI, Type } from "@google/genai";
import { Macronutrients } from "../types";

const GEMINI_API_KEY = process.env.API_KEY || '';

// Mock response for fallback or when no API key is present
const MOCK_FOOD_DATA = {
    name: "Avocado Toast & Egg",
    calories: 450,
    macros: {
        protein: 22,
        fat: 18,
        carbs: 45
    },
    confidence: "High",
    sources: []
};

export const analyzeFoodImage = async (base64Image: string): Promise<{ name: string; calories: number; macros: Macronutrients; sources?: { uri: string; title: string }[] }> => {
    if (!GEMINI_API_KEY) {
        console.warn("No Gemini API Key provided. Returning mock data.");
        // Simulate network delay
        await new Promise(resolve => setTimeout(resolve, 2000));
        return MOCK_FOOD_DATA;
    }

    try {
        const ai = new GoogleGenAI({ apiKey: GEMINI_API_KEY });
        
        const response = await ai.models.generateContent({
            model: "gemini-3-flash-preview", // Updated to support search grounding
            contents: {
                parts: [
                    {
                        inlineData: {
                            mimeType: "image/jpeg",
                            data: base64Image
                        }
                    },
                    {
                        text: "Identify the main food dish in this image. Use Google Search to verify nutritional information if necessary. Estimate the total calories and breakdown of macronutrients (protein, fat, carbs) for a standard serving size visible. Return purely JSON matching the schema."
                    }
                ]
            },
            config: {
                tools: [{ googleSearch: {} }], // Enable Google Search grounding
                responseMimeType: "application/json",
                responseSchema: {
                    type: Type.OBJECT,
                    properties: {
                        name: { type: Type.STRING, description: "Name of the dish" },
                        calories: { type: Type.NUMBER, description: "Total estimated calories" },
                        macros: {
                            type: Type.OBJECT,
                            properties: {
                                protein: { type: Type.NUMBER, description: "Protein in grams" },
                                fat: { type: Type.NUMBER, description: "Fat in grams" },
                                carbs: { type: Type.NUMBER, description: "Carbs in grams" }
                            }
                        }
                    }
                }
            }
        });

        const text = response.text;
        if (!text) throw new Error("No response from Gemini");
        
        const data = JSON.parse(text);

        // Extract grounding metadata if available
        const sources = response.candidates?.[0]?.groundingMetadata?.groundingChunks
            ?.map((chunk: any) => chunk.web ? { uri: chunk.web.uri, title: chunk.web.title } : null)
            .filter((item: any) => item !== null) || [];
        
        return { ...data, sources };

    } catch (error) {
        console.error("Gemini Analysis Error:", error);
        throw error;
    }
};