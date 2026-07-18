import { getFilmById } from "@/data/films";
import { getPhotographById } from "@/data/photographs";
import {
  curatedExperienceSchema,
  interpretOutputSchema,
  composeOutputSchema,
  type InterpretOutput,
  type ComposeOutput,
} from "@/lib/schemas";
import type { CuratedExperience } from "@/types/experience";

function truncateString(value: string, max: number): string {
  if (value.length <= max) return value;
  return value.slice(0, max - 1) + "…";
}

export function validateInterpretOutput(data: unknown): InterpretOutput | null {
  const parsed = interpretOutputSchema.safeParse(data);
  if (!parsed.success) return null;
  return parsed.data;
}

export function validateComposeOutput(data: unknown): ComposeOutput | null {
  const parsed = composeOutputSchema.safeParse(data);
  if (!parsed.success) return null;

  const output = parsed.data;
  return {
    ...output,
    heroTitle: truncateString(output.heroTitle, 120),
    heroSubtitle: truncateString(output.heroSubtitle, 200),
    profileSummary: truncateString(output.profileSummary, 500),
    explanation: truncateString(output.explanation, 600),
    tips: output.tips.map((t) => truncateString(t, 300)),
  };
}

export function validateCuratedExperience(data: unknown): CuratedExperience | null {
  const parsed = curatedExperienceSchema.safeParse(data);
  if (!parsed.success) return null;

  const experience = parsed.data;

  for (const rec of experience.recommendations) {
    if (!getFilmById(rec.filmId)) return null;
  }

  for (const photoId of experience.photographIds) {
    if (!getPhotographById(photoId)) return null;
  }

  return experience;
}

export function mergeIntoExperience(
  compose: ComposeOutput,
  recommendations: CuratedExperience["recommendations"],
  photographIds: string[],
  confidence: CuratedExperience["confidence"],
  id: string,
): CuratedExperience {
  return {
    id,
    heroTitle: compose.heroTitle,
    heroSubtitle: compose.heroSubtitle,
    profileSummary: compose.profileSummary,
    recommendations,
    photographIds,
    tips: compose.tips,
    explanation: compose.explanation,
    sectionOrder: compose.sectionOrder,
    confidence,
  };
}
