import type { CuratedExperience } from "@/types/experience";

export const fallbackExperiences: CuratedExperience[] = [
  {
    id: "fallback-portrait",
    heroTitle: "Flattering light, forgiving grain",
    heroSubtitle: "A curated selection for portrait work in natural light",
    profileSummary:
      "You're looking for warm skin tones and exposure latitude — classic portrait priorities that reward a slower, more intentional approach.",
    recommendations: [
      {
        filmId: "kodak-portra-400",
        role: "best-match",
        score: 92,
        matchedOn: ["format: 35mm", "type: color-negative", "grain: fine", "best for portraits"],
        reason: "Portra 400 is the standard for natural-light portraits with warm, forgiving tonality.",
      },
      {
        filmId: "kodak-gold-200",
        role: "alternative",
        score: 78,
        matchedOn: ["type: color-negative", "beginner-friendly", "warm palette"],
        reason: "Gold 200 offers a nostalgic warmth at a gentler price point for learning exposure.",
      },
      {
        filmId: "kodak-portra-160",
        role: "wildcard",
        score: 71,
        matchedOn: ["format: 120", "ultra-fine grain", "studio portraits"],
        reason: "If you step up to medium format, Portra 160 delivers unmatched creaminess in controlled light.",
      },
    ],
    photographIds: ["photo-001", "photo-002", "photo-003"],
    tips: [
      "Meter for the shadows in open shade — Portra holds highlight detail beautifully.",
      "Shoot a test roll before an important session; note how your lab scans affect warmth.",
      "A 50mm or 85mm prime at wide apertures pairs naturally with portrait stocks.",
    ],
    explanation:
      "We matched films known for skin-tone rendering, fine grain, and exposure forgiveness — the qualities portrait photographers reach for first.",
    sectionOrder: ["hero", "profile", "recommendations", "photographs", "tips", "explanation"],
    confidence: "medium",
    isFallback: true,
    fallbackNotice: "Showing a curated fallback while personalization is unavailable.",
  },
  {
    id: "fallback-street-bw",
    heroTitle: "Grain, grit, and available light",
    heroSubtitle: "Black and white stocks for street and documentary work",
    profileSummary:
      "Your shoot calls for contrast, visible grain, and reliability in changing light — the hallmarks of classic street photography.",
    recommendations: [
      {
        filmId: "ilford-hp5-plus",
        role: "best-match",
        score: 90,
        matchedOn: ["type: black-and-white", "street photography", "pushable ISO"],
        reason: "HP5 is the versatile documentary standard — pushable, contrasty, and widely available.",
      },
      {
        filmId: "kodak-tri-x-400",
        role: "alternative",
        score: 85,
        matchedOn: ["bold grain", "high contrast", "photojournalism"],
        reason: "Tri-X trades a bit of flexibility for iconic grit and deeper blacks.",
      },
      {
        filmId: "ilford-delta-3200",
        role: "wildcard",
        score: 72,
        matchedOn: ["low-light", "heavy grain", "atmospheric"],
        reason: "When the light drops, Delta 3200 turns grain into atmosphere.",
      },
    ],
    photographIds: ["photo-007", "photo-008", "photo-009", "photo-014"],
    tips: [
      "Rate HP5 at 400 and push to 1600 in dim conditions — many labs handle this routinely.",
      "Look for reflections and high-contrast edges; B&W street thrives on graphic separation.",
      "Carry a small notebook: film teaches through repetition, not single perfect frames.",
    ],
    explanation:
      "Rankings favor black-and-white stocks with proven street and low-light performance, plus diversity across grain character.",
    sectionOrder: ["hero", "profile", "recommendations", "photographs", "tips", "explanation"],
    confidence: "medium",
    isFallback: true,
    fallbackNotice: "Showing a curated fallback while personalization is unavailable.",
  },
  {
    id: "fallback-landscape",
    heroTitle: "Color that matches the vista",
    heroSubtitle: "Saturated stocks for daylight and golden hour landscapes",
    profileSummary:
      "You want punchy color and fine detail in abundant light — landscape work where saturation and sharpness earn their keep.",
    recommendations: [
      {
        filmId: "kodak-ektar-100",
        role: "best-match",
        score: 91,
        matchedOn: ["high saturation", "fine grain", "landscapes"],
        reason: "Ektar 100 delivers the punchiest color negative palette Kodak offers.",
      },
      {
        filmId: "fuji-velvia-50",
        role: "alternative",
        score: 88,
        matchedOn: ["extreme saturation", "slide film", "nature"],
        reason: "Velvia 50 is the slide-film benchmark for hyper-vivid landscapes.",
      },
      {
        filmId: "cinestill-50d",
        role: "wildcard",
        score: 76,
        matchedOn: ["cinematic daylight", "golden hour", "halation"],
        reason: "50D brings a motion-picture color science to still landscapes at golden hour.",
      },
    ],
    photographIds: ["photo-004", "photo-011", "photo-013", "photo-015"],
    tips: [
      "Use a tripod for Velvia and Ektar — slow speeds demand stability for maximum sharpness.",
      "Bracket exposures on slide film; its latitude is narrow compared to color negative.",
      "Golden hour warms Ektar further; shoot the same scene at two times to learn your preference.",
    ],
    explanation:
      "We prioritized fine-grain, high-saturation stocks suited to landscapes and travel in good light.",
    sectionOrder: ["hero", "profile", "recommendations", "photographs", "tips", "explanation"],
    confidence: "medium",
    isFallback: true,
    fallbackNotice: "Showing a curated fallback while personalization is unavailable.",
  },
  {
    id: "fallback-night",
    heroTitle: "After dark, on film",
    heroSubtitle: "Tungsten-balanced and high-speed stocks for night work",
    profileSummary:
      "Night shooting on film means embracing halation, tungsten balance, and the patience to meter in low light.",
    recommendations: [
      {
        filmId: "cinestill-800t",
        role: "best-match",
        score: 94,
        matchedOn: ["tungsten balanced", "low light", "cinematic halation"],
        reason: "800T is purpose-built for tungsten and neon — the night cityscape standard.",
      },
      {
        filmId: "ilford-delta-3200",
        role: "alternative",
        score: 82,
        matchedOn: ["extreme low light", "black-and-white", "atmospheric grain"],
        reason: "For monochrome night work, Delta 3200 survives where slower stocks cannot.",
      },
      {
        filmId: "kodak-portra-400",
        role: "wildcard",
        score: 68,
        matchedOn: ["color negative", "pushable", "mixed lighting"],
        reason: "Portra 400 pushed one stop can handle mixed night scenes when you need color negative latitude.",
      },
    ],
    photographIds: ["photo-009", "photo-010"],
    tips: [
      "Meter for mid-tones, not the neon — let highlights bloom on 800T for the signature halation.",
      "A fast prime (f/1.4 or f/1.8) is nearly essential for night color work.",
      "Note your lab's push-processing options before committing to high-ISO stocks.",
    ],
    explanation:
      "Night prompts map to tungsten-balanced color and high-speed monochrome — stocks that treat darkness as a subject.",
    sectionOrder: ["hero", "profile", "recommendations", "photographs", "tips", "explanation"],
    confidence: "medium",
    isFallback: true,
    fallbackNotice: "Showing a curated fallback while personalization is unavailable.",
  },
  {
    id: "fallback-instant",
    heroTitle: "Immediate, imperfect, yours",
    heroSubtitle: "Instant film for casual moments and creative play",
    profileSummary:
      "You want something tactile and immediate — film that trades technical perfection for the joy of watching an image appear.",
    recommendations: [
      {
        filmId: "polaroid-600",
        role: "best-match",
        score: 95,
        matchedOn: ["format: instant", "events", "beginner-friendly"],
        reason: "Polaroid 600 is the accessible instant format — soft, distinctive, and ready in minutes.",
      },
      {
        filmId: "kodak-gold-200",
        role: "alternative",
        score: 60,
        matchedOn: ["nostalgic color", "casual snapshots", "affordable"],
        reason: "If you want nostalgia without instant cost, Gold 200 captures a similar casual warmth.",
      },
      {
        filmId: "cinestill-800t",
        role: "wildcard",
        score: 55,
        matchedOn: ["party atmospheres", "indoor tungsten", "cinematic"],
        reason: "For indoor parties with tungsten light, 800T offers a cinematic alternative to instant.",
      },
    ],
    photographIds: ["photo-012", "photo-002"],
    tips: [
      "Shield Polaroids from light while they develop — the first minute matters.",
      "Embrace color shifts and soft focus; instant film rewards a looser creative mindset.",
      "Store film cold before shooting; instant chemistry is temperature-sensitive.",
    ],
    explanation:
      "Instant requests route to Polaroid first, with alternatives that echo the casual, nostalgic mood.",
    sectionOrder: ["hero", "profile", "recommendations", "photographs", "tips", "explanation"],
    confidence: "medium",
    isFallback: true,
    fallbackNotice: "Showing a curated fallback while personalization is unavailable.",
  },
];

export function getFallbackById(id: string): CuratedExperience | undefined {
  return fallbackExperiences.find((e) => e.id === id);
}

export function pickFallbackForProfile(prompt: string): CuratedExperience {
  const lower = prompt.toLowerCase();
  if (
    lower.includes("night") ||
    lower.includes("neon") ||
    lower.includes("tungsten") ||
    lower.includes("city")
  ) {
    return fallbackExperiences[3];
  }
  if (
    lower.includes("instant") ||
    lower.includes("polaroid") ||
    lower.includes("party")
  ) {
    return fallbackExperiences[4];
  }
  if (
    lower.includes("landscape") ||
    lower.includes("hiking") ||
    lower.includes("vivid") ||
    lower.includes("saturated")
  ) {
    return fallbackExperiences[2];
  }
  if (
    lower.includes("street") ||
    lower.includes("black and white") ||
    lower.includes("gritty") ||
    lower.includes("documentary")
  ) {
    return fallbackExperiences[1];
  }
  return fallbackExperiences[0];
}
