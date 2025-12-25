
export interface UserPreferences {
  genres: string;
  favorites: string;
  themes: string;
  customThemes: string;
  avoid: string;
  mood: string;
}

export interface BookRecommendation {
  title: string;
  author: string;
  vibe: string;
  hook: string;
  whyItFits: string;
}

export interface RecommendationResponse {
  recommendations: BookRecommendation[];
}
