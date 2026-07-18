import { films } from "@/data/films";
import { pickFallbackForProfile } from "@/data/fallbackExperiences";
import { getOpenAIClient } from "@/lib/openai";
import {
  rankFilms,
  selectPhotographsForRecommendations,
  buildStaticExplanation,
} from "@/lib/rankFilms";
import {
  validateInterpretOutput,
  validateComposeOutput,
  mergeIntoExperience,
  validateCuratedExperience,
} from "@/lib/validateExperience";
import type {
  CurateResponse,
  CuratedExperience,
  SectionId,
  VisitorProfile,
} from "@/types/experience";

const FILM_CATALOG_SUMMARY = films
  .map(
    (f) =>
      `${f.id}: ${f.name} (${f.brand}, ${f.format}, ${f.type}, ISO ${f.iso}, grain ${f.grain})`,
  )
  .join("\n");

async function interpretPrompt(prompt: string): Promise<{
  profile: VisitorProfile;
  confidence: "high" | "medium" | "low";
} | null> {
  const client = getOpenAIClient();
  if (!client) return null;

  const response = await client.chat.completions.create({
    model: "gpt-4o-mini",
    temperature: 0.3,
    response_format: { type: "json_object" },
    messages: [
      {
        role: "system",
        content: `You interpret film photography shoot descriptions into structured visitor profiles.
Return JSON: { "profile": { format?, filmType?, lighting?, subjects?, mood?, grainPreference?, colorPreference?, experienceLevel?, isoRange?, notes? }, "confidence": "high"|"medium"|"low" }
Use only these enum values. Do not invent film names or IDs.`,
      },
      {
        role: "user",
        content: prompt,
      },
    ],
  });

  const content = response.choices[0]?.message?.content;
  if (!content) return null;

  try {
    const parsed = validateInterpretOutput(JSON.parse(content));
    return parsed;
  } catch {
    return null;
  }
}

async function composeNarrative(
  prompt: string,
  profile: VisitorProfile,
  recommendations: ReturnType<typeof rankFilms>,
): Promise<ReturnType<typeof validateComposeOutput>> {
  const client = getOpenAIClient();
  if (!client) return null;

  const recSummary = recommendations
    .map((r) => {
      const film = films.find((f) => f.id === r.filmId);
      return `${r.role}: ${film?.name ?? r.filmId} — ${r.reason}`;
    })
    .join("\n");

  const response = await client.chat.completions.create({
    model: "gpt-4o-mini",
    temperature: 0.6,
    response_format: { type: "json_object" },
    messages: [
      {
        role: "system",
        content: `You write editorial copy for a film photography storefront.
Return JSON: { heroTitle, heroSubtitle, profileSummary, tips[], explanation, sectionOrder[] }
sectionOrder must be an array of: hero, profile, recommendations, photographs, tips, explanation.
Do NOT mention purchasing, prices, or carts. Do NOT invent film names — only reference the provided recommendations.
Keep copy concise and grounded in analog photography.`,
      },
      {
        role: "user",
        content: `Visitor prompt: ${prompt}

Profile: ${JSON.stringify(profile)}

Recommendations (pre-ranked, do not change):
${recSummary}

Available films in catalog (reference only):
${FILM_CATALOG_SUMMARY}`,
      },
    ],
  });

  const content = response.choices[0]?.message?.content;
  if (!content) return null;

  try {
    return validateComposeOutput(JSON.parse(content));
  } catch {
    return null;
  }
}

function buildDeterministicExperience(
  prompt: string,
  profile: VisitorProfile,
  id: string,
): CurateResponse {
  const recommendations = rankFilms(profile);
  const photographIds = selectPhotographsForRecommendations(recommendations);
  const experience: CuratedExperience = {
    id,
    heroTitle: profile.subjects?.includes("portraits")
      ? "Light, tone, and patience"
      : profile.filmType === "black-and-white"
        ? "Silver, shadow, and grain"
        : "Frames worth the wait",
    heroSubtitle: "A curated selection based on your creative intent",
    profileSummary:
      profile.notes ??
      `We've interpreted your shoot as ${[
        profile.format,
        profile.filmType?.replace("-", " "),
        profile.mood?.join(" & "),
      ]
        .filter(Boolean)
        .join(" · ")} work.`,
    recommendations,
    photographIds,
    tips: [
      "Meter for the shadows when shooting color negative — it holds highlights well.",
      "Note your lab's scanning preferences; they shape how grain and color read.",
      "Shoot one roll as a test before an important project.",
    ],
    explanation: buildStaticExplanation(profile),
    sectionOrder: [
      "hero",
      "profile",
      "recommendations",
      "photographs",
      "tips",
      "explanation",
    ] satisfies SectionId[],
    confidence: "medium",
  };

  return {
    experience,
    profile,
    source: "deterministic",
  };
}

export async function curateExperience(
  prompt: string,
  overrideProfile?: VisitorProfile,
): Promise<CurateResponse> {
  const id = `curated-${Date.now()}`;

  if (overrideProfile && Object.keys(overrideProfile).length > 0) {
    return buildDeterministicExperience(prompt, overrideProfile, id);
  }

  try {
    const interpreted = await interpretPrompt(prompt);

    if (!interpreted) {
      const fallback = pickFallbackForProfile(prompt);
      return {
        experience: { ...fallback, id },
        profile: {},
        source: "fallback",
      };
    }

    const { profile, confidence } = interpreted;
    const recommendations = rankFilms(profile);
    const photographIds = selectPhotographsForRecommendations(recommendations);

    const composed = await composeNarrative(prompt, profile, recommendations);

    if (!composed) {
      const det = buildDeterministicExperience(prompt, profile, id);
      return { ...det, source: "deterministic" };
    }

    const experience = mergeIntoExperience(
      composed,
      recommendations,
      photographIds,
      confidence,
      id,
    );

    const validated = validateCuratedExperience(experience);
    if (!validated) {
      const det = buildDeterministicExperience(prompt, profile, id);
      return { ...det, source: "deterministic" };
    }

    return {
      experience: validated,
      profile,
      source: "ai",
    };
  } catch {
    const fallback = pickFallbackForProfile(prompt);
    return {
      experience: { ...fallback, id },
      profile: {},
      source: "fallback",
    };
  }
}
