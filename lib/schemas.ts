import { z } from "zod";

export const filmFormatSchema = z.enum(["35mm", "120", "4x5", "instant"]);
export const filmTypeSchema = z.enum([
  "color-negative",
  "black-and-white",
  "slide",
  "instant",
]);
export const grainLevelSchema = z.enum(["fine", "medium", "coarse"]);
export const colorCharacterSchema = z.enum([
  "neutral",
  "warm",
  "cool",
  "saturated",
  "muted",
]);
export const lightingSchema = z.enum([
  "daylight",
  "overcast",
  "golden-hour",
  "indoor",
  "low-light",
  "flash",
  "mixed",
]);
export const subjectSchema = z.enum([
  "portraits",
  "landscapes",
  "street",
  "architecture",
  "still-life",
  "events",
  "travel",
  "abstract",
]);
export const moodSchema = z.enum([
  "nostalgic",
  "dramatic",
  "minimal",
  "vibrant",
  "moody",
  "documentary",
  "dreamy",
  "gritty",
]);
export const experienceLevelSchema = z.enum([
  "beginner",
  "intermediate",
  "advanced",
]);
export const recommendationRoleSchema = z.enum([
  "best-match",
  "alternative",
  "wildcard",
]);
export const sectionIdSchema = z.enum([
  "hero",
  "profile",
  "recommendations",
  "photographs",
  "tips",
  "explanation",
]);
export const confidenceSchema = z.enum(["high", "medium", "low"]);

export const visitorProfileSchema = z.object({
  format: filmFormatSchema.optional(),
  filmType: filmTypeSchema.optional(),
  lighting: z.array(lightingSchema).max(5).optional(),
  subjects: z.array(subjectSchema).max(5).optional(),
  mood: z.array(moodSchema).max(5).optional(),
  grainPreference: grainLevelSchema.optional(),
  colorPreference: colorCharacterSchema.optional(),
  experienceLevel: experienceLevelSchema.optional(),
  isoRange: z
    .object({
      min: z.number().int().min(25).max(6400),
      max: z.number().int().min(25).max(6400),
    })
    .optional(),
  notes: z.string().max(500).optional(),
});

export const filmRecommendationSchema = z.object({
  filmId: z.string().max(80),
  role: recommendationRoleSchema,
  score: z.number().min(0).max(100),
  matchedOn: z.array(z.string().max(100)).max(10),
  reason: z.string().max(300),
});

export const curatedExperienceSchema = z.object({
  id: z.string().max(80),
  heroTitle: z.string().max(120),
  heroSubtitle: z.string().max(200),
  profileSummary: z.string().max(500),
  recommendations: z.array(filmRecommendationSchema).min(1).max(4),
  photographIds: z.array(z.string().max(80)).max(8),
  tips: z.array(z.string().max(300)).max(6),
  explanation: z.string().max(600),
  sectionOrder: z.array(sectionIdSchema).min(3).max(6),
  confidence: confidenceSchema,
  isFallback: z.boolean().optional(),
  fallbackNotice: z.string().max(200).optional(),
});

export const interpretOutputSchema = z.object({
  profile: visitorProfileSchema,
  confidence: confidenceSchema,
});

export const composeOutputSchema = z.object({
  heroTitle: z.string().max(120),
  heroSubtitle: z.string().max(200),
  profileSummary: z.string().max(500),
  tips: z.array(z.string().max(300)).max(6),
  explanation: z.string().max(600),
  sectionOrder: z.array(sectionIdSchema).min(3).max(6),
});

export const curateRequestSchema = z.object({
  prompt: z.string().min(3).max(1000),
  profile: visitorProfileSchema.optional(),
});

export type InterpretOutput = z.infer<typeof interpretOutputSchema>;
export type ComposeOutput = z.infer<typeof composeOutputSchema>;
export type CurateRequestInput = z.infer<typeof curateRequestSchema>;
