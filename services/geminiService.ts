
import { GoogleGenAI, Type } from "@google/genai";
import { UserPreferences, BookRecommendation } from "../types";

export const getBookRecommendations = async (prefs: UserPreferences): Promise<BookRecommendation[]> => {
  // Use process.env.API_KEY directly as required by guidelines.
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  const prompt = `
    Act as an expert librarian and literary critic. Suggest 5 book recommendations based on the criteria provided.
    
    My Preferences:
    - Favorite Genres: ${prefs.genres}
    - Favorite Books/Authors: ${prefs.favorites}
    - Themes/Tropes I Enjoy: ${prefs.themes}
    - Custom Themes/Tropes to include: ${prefs.customThemes}
    - What I want to avoid: ${prefs.avoid}
    - Current Reading Mood: ${prefs.mood}
    
    For each recommendation, ensure:
    1. The 'Vibe' is exactly a 3-word description of the atmosphere.
    2. The 'Hook' is a single, compelling sentence pitch of the plot.
    3. 'Why it fits' specifically connects the book to the user's provided preferences (including the custom themes).
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-pro-preview',
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            recommendations: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  title: { type: Type.STRING },
                  author: { type: Type.STRING },
                  vibe: { type: Type.STRING },
                  hook: { type: Type.STRING },
                  whyItFits: { type: Type.STRING },
                },
                required: ["title", "author", "vibe", "hook", "whyItFits"],
              },
            },
          },
          required: ["recommendations"],
        },
      },
    });

    const data = JSON.parse(response.text || '{"recommendations": []}');
    return data.recommendations;
  } catch (error) {
    console.error("Error fetching recommendations:", error);
    throw error;
  }
};
