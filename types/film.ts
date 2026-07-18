export type FilmFormat = "35mm" | "120" | "4x5" | "instant";

export type FilmType = "color-negative" | "black-and-white" | "slide" | "instant";

export type GrainLevel = "fine" | "medium" | "coarse";

export type ColorCharacter = "neutral" | "warm" | "cool" | "saturated" | "muted";

export interface Film {
  id: string;
  slug: string;
  name: string;
  brand: string;
  format: FilmFormat;
  type: FilmType;
  iso: number;
  grain: GrainLevel;
  colorCharacter: ColorCharacter;
  description: string;
  characteristics: string[];
  bestFor: string[];
  lightingNotes: string;
  experienceLevel: "beginner" | "intermediate" | "advanced";
  imagePath: string;
}
