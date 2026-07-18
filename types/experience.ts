import type { FilmFormat, FilmType, GrainLevel, ColorCharacter } from "./film";

export type LightingCondition =
  | "daylight"
  | "overcast"
  | "golden-hour"
  | "indoor"
  | "low-light"
  | "flash"
  | "mixed";

export type SubjectType =
  | "portraits"
  | "landscapes"
  | "street"
  | "architecture"
  | "still-life"
  | "events"
  | "travel"
  | "abstract";

export type MoodType =
  | "nostalgic"
  | "dramatic"
  | "minimal"
  | "vibrant"
  | "moody"
  | "documentary"
  | "dreamy"
  | "gritty";

export type ExperienceLevel = "beginner" | "intermediate" | "advanced";

export interface VisitorProfile {
  format?: FilmFormat;
  filmType?: FilmType;
  lighting?: LightingCondition[];
  subjects?: SubjectType[];
  mood?: MoodType[];
  grainPreference?: GrainLevel;
  colorPreference?: ColorCharacter;
  experienceLevel?: ExperienceLevel;
  isoRange?: { min: number; max: number };
  notes?: string;
}

export type RecommendationRole = "best-match" | "alternative" | "wildcard";

export interface FilmRecommendation {
  filmId: string;
  role: RecommendationRole;
  score: number;
  matchedOn: string[];
  reason: string;
}

export type SectionId =
  | "hero"
  | "profile"
  | "recommendations"
  | "photographs"
  | "tips"
  | "explanation";

export interface CuratedExperience {
  id: string;
  heroTitle: string;
  heroSubtitle: string;
  profileSummary: string;
  recommendations: FilmRecommendation[];
  photographIds: string[];
  tips: string[];
  explanation: string;
  sectionOrder: SectionId[];
  confidence: "high" | "medium" | "low";
  isFallback?: boolean;
  fallbackNotice?: string;
}

export interface CurateRequest {
  prompt: string;
  profile?: VisitorProfile;
}

export interface CurateResponse {
  experience: CuratedExperience;
  profile: VisitorProfile;
  source: "ai" | "fallback" | "deterministic";
}
