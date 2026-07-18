import { films, getFilmById } from "@/data/films";
import { photographs, getPhotographById } from "@/data/photographs";
import type { Film } from "@/types/film";
import type {
  FilmRecommendation,
  RecommendationRole,
  VisitorProfile,
} from "@/types/experience";

interface ScoredFilm {
  film: Film;
  score: number;
  matchedOn: string[];
}

const GRAIN_ORDER = { fine: 0, medium: 1, coarse: 2 } as const;

function scoreFilm(film: Film, profile: VisitorProfile): ScoredFilm {
  let score = 0;
  const matchedOn: string[] = [];

  if (profile.format && film.format === profile.format) {
    score += 25;
    matchedOn.push(`format: ${film.format}`);
  }

  if (profile.filmType && film.type === profile.filmType) {
    score += 25;
    matchedOn.push(`type: ${film.type}`);
  }

  if (profile.grainPreference && film.grain === profile.grainPreference) {
    score += 12;
    matchedOn.push(`grain: ${film.grain}`);
  } else if (profile.grainPreference) {
    const diff = Math.abs(
      GRAIN_ORDER[film.grain] - GRAIN_ORDER[profile.grainPreference],
    );
    score += Math.max(0, 8 - diff * 4);
  }

  if (profile.colorPreference && film.colorCharacter === profile.colorPreference) {
    score += 10;
    matchedOn.push(`color: ${film.colorCharacter}`);
  }

  if (profile.experienceLevel && film.experienceLevel === profile.experienceLevel) {
    score += 8;
    matchedOn.push(`experience: ${film.experienceLevel}`);
  }

  if (profile.isoRange) {
    const { min, max } = profile.isoRange;
    if (film.iso >= min && film.iso <= max) {
      score += 10;
      matchedOn.push(`ISO ${film.iso} in range`);
    } else if (film.iso < min) {
      score += 3;
    } else if (film.iso <= max * 2) {
      score += 5;
      matchedOn.push(`ISO ${film.iso} (pushable)`);
    }
  }

  if (profile.subjects) {
    for (const subject of profile.subjects) {
      const mapped = subject.replace("-", " ");
      if (film.bestFor.some((b) => b.toLowerCase().includes(mapped))) {
        score += 6;
        matchedOn.push(`best for: ${mapped}`);
      }
    }
  }

  if (profile.lighting) {
    const notes = film.lightingNotes.toLowerCase();
    for (const light of profile.lighting) {
      const term = light.replace("-", " ");
      if (notes.includes(term) || film.bestFor.some((b) => b.includes(term))) {
        score += 4;
        matchedOn.push(`lighting: ${light}`);
      }
    }
  }

  if (profile.mood) {
    for (const mood of profile.mood) {
      if (
        film.characteristics.some((c) => c.toLowerCase().includes(mood)) ||
        film.description.toLowerCase().includes(mood)
      ) {
        score += 3;
        matchedOn.push(`mood: ${mood}`);
      }
    }
  }

  return { film, score, matchedOn: [...new Set(matchedOn)] };
}

function buildReason(film: Film, matchedOn: string[], role: RecommendationRole): string {
  const topMatches = matchedOn.slice(0, 3).join(", ");
  switch (role) {
    case "best-match":
      return `${film.name} aligns strongly with your profile${topMatches ? ` — ${topMatches}` : ""}.`;
    case "alternative":
      return `${film.name} offers a different take while sharing key traits${topMatches ? `: ${topMatches}` : ""}.`;
    case "wildcard":
      return `${film.name} stretches your palette — worth exploring${topMatches ? ` for ${topMatches}` : ""}.`;
  }
}

export function rankFilms(
  profile: VisitorProfile,
  count = 3,
): FilmRecommendation[] {
  const scored = films
    .map((film) => scoreFilm(film, profile))
    .filter((s) => s.score > 0)
    .sort((a, b) => b.score - a.score);

  if (scored.length === 0) {
    const defaults = films.slice(0, count);
    return defaults.map((film, i) => ({
      filmId: film.id,
      role: (["best-match", "alternative", "wildcard"] as RecommendationRole[])[i] ?? "alternative",
      score: 50 - i * 5,
      matchedOn: ["general purpose"],
      reason: `${film.name} is a versatile starting point for exploring film photography.`,
    }));
  }

  const roles: RecommendationRole[] = ["best-match", "alternative", "wildcard"];
  const picked: ScoredFilm[] = [];
  const usedBrands = new Set<string>();
  const usedTypes = new Set<string>();

  for (const item of scored) {
    if (picked.length >= count) break;
    picked.push(item);
    usedBrands.add(item.film.brand);
    usedTypes.add(item.film.type);
  }

  if (picked.length < count) {
    for (const item of scored) {
      if (picked.length >= count) break;
      if (!picked.some((p) => p.film.id === item.film.id)) {
        picked.push(item);
      }
    }
  }

  // Diversity pass: swap wildcard if same brand/type as best
  if (picked.length >= 3) {
    const best = picked[0];
    const wildIdx = picked.findIndex((_, i) => i === 2);
    if (wildIdx >= 0) {
      const wild = picked[wildIdx];
      if (wild.film.brand === best.film.brand || wild.film.type === best.film.type) {
        const alternative = scored.find(
          (s) =>
            !picked.some((p) => p.film.id === s.film.id) &&
            s.film.brand !== best.film.brand &&
            s.film.type !== best.film.type,
        );
        if (alternative) picked[wildIdx] = alternative;
      }
    }
  }

  return picked.map((item, i) => ({
    filmId: item.film.id,
    role: roles[i] ?? "alternative",
    score: item.score,
    matchedOn: item.matchedOn.length > 0 ? item.matchedOn : ["general match"],
    reason: buildReason(item.film, item.matchedOn, roles[i] ?? "alternative"),
  }));
}

export function selectPhotographsForRecommendations(
  recommendations: FilmRecommendation[],
  limit = 4,
): string[] {
  const ids: string[] = [];
  for (const rec of recommendations) {
    const photos = photographs.filter((p) => p.filmId === rec.filmId);
    for (const photo of photos) {
      if (!ids.includes(photo.id)) {
        ids.push(photo.id);
        if (ids.length >= limit) return ids;
      }
    }
  }
  for (const photo of photographs) {
    if (!ids.includes(photo.id)) {
      ids.push(photo.id);
      if (ids.length >= limit) return ids;
    }
  }
  return ids;
}

export function buildStaticExplanation(profile: VisitorProfile): string {
  const parts: string[] = [];
  if (profile.format) parts.push(`${profile.format} format`);
  if (profile.filmType) parts.push(profile.filmType.replace("-", " "));
  if (profile.mood?.length) parts.push(`${profile.mood.join(" & ")} mood`);
  if (profile.subjects?.length) parts.push(`${profile.subjects.join(", ")} subjects`);
  if (parts.length === 0) return "Rankings reflect general versatility across our catalog.";
  return `Films were scored against your preferences for ${parts.join(", ")}.`;
}

export function validateFilmIds(ids: string[]): boolean {
  return ids.every((id) => getFilmById(id) !== undefined);
}

export function validatePhotographIds(ids: string[]): boolean {
  return ids.every((id) => getPhotographById(id) !== undefined);
}
