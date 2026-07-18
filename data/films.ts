import type { Film } from "@/types/film";

export const films: Film[] = [
  {
    id: "kodak-portra-400",
    slug: "kodak-portra-400",
    name: "Portra 400",
    brand: "Kodak",
    format: "35mm",
    type: "color-negative",
    iso: 400,
    grain: "fine",
    colorCharacter: "warm",
    description:
      "The portrait photographer's default. Portra 400 renders skin tones with remarkable latitude and a gentle warmth that flatters without feeling artificial.",
    characteristics: ["fine grain", "warm skin tones", "wide exposure latitude", "subtle contrast"],
    bestFor: ["portraits", "weddings", "editorial", "everyday color"],
    lightingNotes: "Forgiving in mixed light; excels in open shade and overcast conditions.",
    experienceLevel: "beginner",
    imagePath: "/images/films/kodak-portra-400.jpg",
  },
  {
    id: "kodak-portra-160",
    slug: "kodak-portra-160",
    name: "Portra 160",
    brand: "Kodak",
    format: "120",
    type: "color-negative",
    iso: 160,
    grain: "fine",
    colorCharacter: "warm",
    description:
      "Slower, smoother, and more deliberate than its 400-speed sibling. Portra 160 rewards careful metering with creamy tonality and exceptional detail.",
    characteristics: ["ultra-fine grain", "creamy highlights", "pastel warmth", "studio-friendly"],
    bestFor: ["studio portraits", "fashion", "still life", "controlled lighting"],
    lightingNotes: "Best in controlled or abundant light; needs more exposure than 400.",
    experienceLevel: "intermediate",
    imagePath: "/images/films/kodak-portra-160.jpg",
  },
  {
    id: "kodak-ektar-100",
    slug: "kodak-ektar-100",
    name: "Ektar 100",
    brand: "Kodak",
    format: "35mm",
    type: "color-negative",
    iso: 100,
    grain: "fine",
    colorCharacter: "saturated",
    description:
      "The most vivid color negative Kodak makes. Ektar 100 delivers punchy reds and deep blues with a clarity that borders on slide film.",
    characteristics: ["high saturation", "fine grain", "punchy colors", "sharp detail"],
    bestFor: ["landscapes", "travel", "architecture", "vibrant scenes"],
    lightingNotes: "Needs good light; can look harsh in flat overcast without careful exposure.",
    experienceLevel: "intermediate",
    imagePath: "/images/films/kodak-ektar-100.jpg",
  },
  {
    id: "kodak-gold-200",
    slug: "kodak-gold-200",
    name: "Gold 200",
    brand: "Kodak",
    format: "35mm",
    type: "color-negative",
    iso: 200,
    grain: "medium",
    colorCharacter: "warm",
    description:
      "Accessible, nostalgic, and unmistakably Kodak. Gold 200 is the film of summer road trips and backyard barbecues — warm, forgiving, and unpretentious.",
    characteristics: ["warm cast", "affordable", "forgiving exposure", "nostalgic palette"],
    bestFor: ["everyday snapshots", "travel", "family", "casual portraits"],
    lightingNotes: "Handles daylight well; warm cast intensifies in golden hour.",
    experienceLevel: "beginner",
    imagePath: "/images/films/kodak-gold-200.jpg",
  },
  {
    id: "fuji-pro-400h",
    slug: "fuji-pro-400h",
    name: "Pro 400H",
    brand: "Fujifilm",
    format: "120",
    type: "color-negative",
    iso: 400,
    grain: "fine",
    colorCharacter: "cool",
    description:
      "Discontinued but legendary. Pro 400H offered a cooler, airier palette than Portra with exceptional greens and a dreamy quality in open shade.",
    characteristics: ["cool tones", "beautiful greens", "airy highlights", "medium format"],
    bestFor: ["portraits", "fashion", "nature", "editorial"],
    lightingNotes: "Shines in shade and overcast; can look flat in harsh midday sun.",
    experienceLevel: "intermediate",
    imagePath: "/images/films/fuji-pro-400h.jpg",
  },
  {
    id: "ilford-hp5-plus",
    slug: "ilford-hp5-plus",
    name: "HP5 Plus",
    brand: "Ilford",
    format: "35mm",
    type: "black-and-white",
    iso: 400,
    grain: "medium",
    colorCharacter: "neutral",
    description:
      "The versatile workhorse of black and white. HP5 Plus pushes beautifully, handles contrasty light, and delivers a classic documentary grain structure.",
    characteristics: ["pushable to 1600", "classic grain", "versatile", "high contrast potential"],
    bestFor: ["street", "documentary", "portraits", "low light"],
    lightingNotes: "Excellent in available light; push processing extends usable range.",
    experienceLevel: "beginner",
    imagePath: "/images/films/ilford-hp5-plus.jpg",
  },
  {
    id: "kodak-tri-x-400",
    slug: "kodak-tri-x-400",
    name: "Tri-X 400",
    brand: "Kodak",
    format: "35mm",
    type: "black-and-white",
    iso: 400,
    grain: "coarse",
    colorCharacter: "neutral",
    description:
      "Gritty, contrasty, and iconic. Tri-X defined photojournalism for decades with its bold grain and deep blacks that demand attention.",
    characteristics: ["bold grain", "deep blacks", "high contrast", "iconic look"],
    bestFor: ["photojournalism", "street", "concert", "gritty portraits"],
    lightingNotes: "Thrives in harsh or dramatic light; less forgiving than HP5.",
    experienceLevel: "intermediate",
    imagePath: "/images/films/kodak-tri-x-400.jpg",
  },
  {
    id: "ilford-delta-3200",
    slug: "ilford-delta-3200",
    name: "Delta 3200",
    brand: "Ilford",
    format: "35mm",
    type: "black-and-white",
    iso: 3200,
    grain: "coarse",
    colorCharacter: "neutral",
    description:
      "When the light disappears, Delta 3200 begins. Heavy grain and atmospheric contrast make it the choice for dim venues and nocturnal wandering.",
    characteristics: ["extreme low light", "heavy grain", "atmospheric", "moody"],
    bestFor: ["concerts", "night photography", "available light interiors", "experimental"],
    lightingNotes: "Designed for very low light; grain is a feature, not a flaw.",
    experienceLevel: "advanced",
    imagePath: "/images/films/ilford-delta-3200.jpg",
  },
  {
    id: "cinestill-800t",
    slug: "cinestill-800t",
    name: "800T",
    brand: "CineStill",
    format: "35mm",
    type: "color-negative",
    iso: 800,
    grain: "medium",
    colorCharacter: "cool",
    description:
      "Motion picture stock adapted for still cameras. 800T tames tungsten light and produces the signature red halation around bright points.",
    characteristics: ["tungsten balanced", "red halation", "cinematic", "low light color"],
    bestFor: ["night cityscapes", "neon", "indoor tungsten", "cinematic scenes"],
    lightingNotes: "Best under tungsten or at night; daylight requires an 85B filter.",
    experienceLevel: "advanced",
    imagePath: "/images/films/cinestill-800t.jpg",
  },
  {
    id: "cinestill-50d",
    slug: "cinestill-50d",
    name: "50D",
    brand: "CineStill",
    format: "35mm",
    type: "color-negative",
    iso: 50,
    grain: "fine",
    colorCharacter: "saturated",
    description:
      "Daylight-balanced cinema stock in a still camera. 50D delivers rich, cinematic color with fine grain and a distinctive halation character.",
    characteristics: ["daylight cinema look", "fine grain", "halation", "rich colors"],
    bestFor: ["landscapes", "golden hour", "travel", "cinematic daylight"],
    lightingNotes: "Needs abundant daylight; stunning in golden hour and open sun.",
    experienceLevel: "intermediate",
    imagePath: "/images/films/cinestill-50d.jpg",
  },
  {
    id: "polaroid-600",
    slug: "polaroid-600",
    name: "600 Color Film",
    brand: "Polaroid",
    format: "instant",
    type: "instant",
    iso: 640,
    grain: "medium",
    colorCharacter: "muted",
    description:
      "Immediate, imperfect, and deeply personal. Polaroid 600 film trades technical perfection for the magic of watching an image appear in your hands.",
    characteristics: ["instant development", "soft focus", "unique color shifts", "one of a kind"],
    bestFor: ["parties", "portraits", "creative experiments", "gifts"],
    lightingNotes: "Flash recommended indoors; avoid direct harsh sun without diffusion.",
    experienceLevel: "beginner",
    imagePath: "/images/films/polaroid-600.jpg",
  },
  {
    id: "fuji-velvia-50",
    slug: "fuji-velvia-50",
    name: "Velvia 50",
    brand: "Fujifilm",
    format: "35mm",
    type: "slide",
    iso: 50,
    grain: "fine",
    colorCharacter: "saturated",
    description:
      "The landscape photographer's slide film. Velvia 50 renders nature with hyper-saturated greens and blues that feel almost unreal — in the best way.",
    characteristics: ["extreme saturation", "fine grain", "high contrast", "slide transparency"],
    bestFor: ["landscapes", "nature", "architecture", "studio still life"],
    lightingNotes: "Narrow exposure latitude; requires precise metering.",
    experienceLevel: "advanced",
    imagePath: "/images/films/fuji-velvia-50.jpg",
  },
];

export function getFilmById(id: string): Film | undefined {
  return films.find((f) => f.id === id);
}

export function getFilmBySlug(slug: string): Film | undefined {
  return films.find((f) => f.slug === slug);
}

export function getAllFilmSlugs(): string[] {
  return films.map((f) => f.slug);
}

export function getFilmsByFormat(format: Film["format"]): Film[] {
  return films.filter((f) => f.format === format);
}

export function getFilmsByType(type: Film["type"]): Film[] {
  return films.filter((f) => f.type === type);
}

export function assertCatalogIntegrity(): void {
  const ids = new Set<string>();
  const slugs = new Set<string>();
  for (const film of films) {
    if (ids.has(film.id)) throw new Error(`Duplicate film id: ${film.id}`);
    if (slugs.has(film.slug)) throw new Error(`Duplicate film slug: ${film.slug}`);
    ids.add(film.id);
    slugs.add(film.slug);
  }
}

assertCatalogIntegrity();
