import { GoogleGenAI } from "@google/genai";
import { CanvasItem, ClientProfile, Product } from "../types";

const getAIClient = () => {
  const apiKey = process.env.API_KEY;
  if (!apiKey) {
    console.warn("API_KEY not found in environment variables");
    return null;
  }
  return new GoogleGenAI({ apiKey });
};

export const generateEditorial = async (
  items: CanvasItem[],
  client: ClientProfile
): Promise<string> => {
  const ai = getAIClient();
  if (!ai || items.length === 0) return "Please add items to the selection to generate an editorial note.";

  const productList = items.map(i => `${i.brand} ${i.name}`).join(", ");
  
  const prompt = `
    Role: Luxury Fashion Editor for a high-end personal shopping service.
    Client: ${client.name}
    Occasion: ${client.occasion}
    Preferences: ${client.preferences}
    Selected Items: ${productList}

    Task: Write a sophisticated, short, and personal note (max 80 words) to the client explaining why these specific items work together for their occasion. Focus on texture, color harmony, and versatility. Use an elegant, confident tone. Do not use hashtags.
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });
    return response.text || "Unable to generate text.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Our styling assistant is currently unavailable. Please try again later.";
  }
};

export const getSuggestions = async (
  currentItems: CanvasItem[],
  availableProducts: Product[]
): Promise<string[]> => {
  const ai = getAIClient();
  if (!ai || currentItems.length === 0) return [];

  const currentNames = currentItems.map(i => i.name).join(", ");
  const availableNames = availableProducts.map(p => p.id + ":" + p.name).join("\n");

  const prompt = `
    Based on the current selection: [${currentNames}], suggest 2 most relevant product IDs from the available list that complement the style.
    Available List:
    ${availableNames}

    Return ONLY the product IDs separated by comma. Example: p1,p5.
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });
    const text = response.text || "";
    // Clean up response to get IDs
    const ids = text.split(',').map(s => s.trim().replace(/['"]/g, ''));
    return ids;
  } catch (error) {
    console.error("Gemini Suggestion Error:", error);
    return [];
  }
};
