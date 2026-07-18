import type { Photograph } from "@/types/photograph";

export const photographs: Photograph[] = [
  {
    id: "photo-001",
    filmId: "kodak-portra-400",
    title: "Open Shade Portrait",
    alt: "Soft portrait of a woman in open shade with warm skin tones",
    tags: ["portrait", "natural light", "warm"],
    mood: ["dreamy", "nostalgic"],
    lighting: "overcast",
    subjects: ["portraits"],
    imagePath: "/images/photos/photo-001.jpg",
  },
  {
    id: "photo-002",
    filmId: "kodak-portra-400",
    title: "Backyard Gathering",
    alt: "Casual group photo in a sunlit backyard",
    tags: ["family", "daylight", "candid"],
    mood: ["nostalgic", "vibrant"],
    lighting: "daylight",
    subjects: ["events", "portraits"],
    imagePath: "/images/photos/photo-002.jpg",
  },
  {
    id: "photo-003",
    filmId: "kodak-portra-160",
    title: "Studio Stillness",
    alt: "Medium format portrait with creamy background blur",
    tags: ["studio", "medium format", "editorial"],
    mood: ["minimal", "dreamy"],
    lighting: "indoor",
    subjects: ["portraits"],
    imagePath: "/images/photos/photo-003.jpg",
  },
  {
    id: "photo-004",
    filmId: "kodak-ektar-100",
    title: "Coastal Horizon",
    alt: "Vivid blue ocean and red cliffs at sunset",
    tags: ["landscape", "travel", "saturated"],
    mood: ["vibrant", "dramatic"],
    lighting: "golden-hour",
    subjects: ["landscapes", "travel"],
    imagePath: "/images/photos/photo-004.jpg",
  },
  {
    id: "photo-005",
    filmId: "kodak-gold-200",
    title: "Summer Road Trip",
    alt: "Vintage car on a desert highway in warm afternoon light",
    tags: ["travel", "nostalgia", "warm"],
    mood: ["nostalgic", "vibrant"],
    lighting: "golden-hour",
    subjects: ["travel", "street"],
    imagePath: "/images/photos/photo-005.jpg",
  },
  {
    id: "photo-006",
    filmId: "fuji-pro-400h",
    title: "Garden Editorial",
    alt: "Fashion portrait surrounded by lush green foliage",
    tags: ["fashion", "greens", "editorial"],
    mood: ["dreamy", "minimal"],
    lighting: "overcast",
    subjects: ["portraits", "still-life"],
    imagePath: "/images/photos/photo-006.jpg",
  },
  {
    id: "photo-007",
    filmId: "ilford-hp5-plus",
    title: "Rainy Commute",
    alt: "Black and white street scene with umbrellas and reflections",
    tags: ["street", "documentary", "rain"],
    mood: ["documentary", "moody"],
    lighting: "overcast",
    subjects: ["street", "architecture"],
    imagePath: "/images/photos/photo-007.jpg",
  },
  {
    id: "photo-008",
    filmId: "kodak-tri-x-400",
    title: "Jazz Club",
    alt: "High contrast black and white musician on stage",
    tags: ["concert", "gritty", "contrast"],
    mood: ["gritty", "dramatic"],
    lighting: "low-light",
    subjects: ["events", "portraits"],
    imagePath: "/images/photos/photo-008.jpg",
  },
  {
    id: "photo-009",
    filmId: "ilford-delta-3200",
    title: "Midnight Diner",
    alt: "Grainy interior of a late-night diner with neon signs",
    tags: ["night", "grain", "atmospheric"],
    mood: ["moody", "gritty"],
    lighting: "low-light",
    subjects: ["street", "still-life"],
    imagePath: "/images/photos/photo-009.jpg",
  },
  {
    id: "photo-010",
    filmId: "cinestill-800t",
    title: "Neon Reflections",
    alt: "City street at night with red halation around neon signs",
    tags: ["night", "neon", "cinematic"],
    mood: ["moody", "dramatic"],
    lighting: "low-light",
    subjects: ["street", "architecture"],
    imagePath: "/images/photos/photo-010.jpg",
  },
  {
    id: "photo-011",
    filmId: "cinestill-50d",
    title: "Golden Hour Drive",
    alt: "Warm cinematic landscape along a coastal road at sunset",
    tags: ["cinematic", "travel", "daylight"],
    mood: ["nostalgic", "dreamy"],
    lighting: "golden-hour",
    subjects: ["landscapes", "travel"],
    imagePath: "/images/photos/photo-011.jpg",
  },
  {
    id: "photo-012",
    filmId: "polaroid-600",
    title: "Instant Party",
    alt: "Soft focus polaroid of friends laughing at a gathering",
    tags: ["instant", "party", "candid"],
    mood: ["nostalgic", "vibrant"],
    lighting: "flash",
    subjects: ["events", "portraits"],
    imagePath: "/images/photos/photo-012.jpg",
  },
  {
    id: "photo-013",
    filmId: "fuji-velvia-50",
    title: "Alpine Meadow",
    alt: "Hyper-saturated green meadow with snow-capped mountains",
    tags: ["landscape", "nature", "saturated"],
    mood: ["vibrant", "dramatic"],
    lighting: "daylight",
    subjects: ["landscapes"],
    imagePath: "/images/photos/photo-013.jpg",
  },
  {
    id: "photo-014",
    filmId: "ilford-hp5-plus",
    title: "Market Morning",
    alt: "Documentary black and white scene at a busy farmers market",
    tags: ["documentary", "street", "market"],
    mood: ["documentary"],
    lighting: "daylight",
    subjects: ["street", "travel"],
    imagePath: "/images/photos/photo-014.jpg",
  },
  {
    id: "photo-015",
    filmId: "kodak-ektar-100",
    title: "Urban Geometry",
    alt: "Sharp architectural details with saturated blue sky",
    tags: ["architecture", "sharp", "urban"],
    mood: ["minimal", "vibrant"],
    lighting: "daylight",
    subjects: ["architecture"],
    imagePath: "/images/photos/photo-015.jpg",
  },
];

export function getPhotographById(id: string): Photograph | undefined {
  return photographs.find((p) => p.id === id);
}

export function getPhotographsByFilmId(filmId: string): Photograph[] {
  return photographs.filter((p) => p.filmId === filmId);
}

export function assertPhotographIntegrity(): void {
  const ids = new Set<string>();
  for (const photo of photographs) {
    if (ids.has(photo.id)) throw new Error(`Duplicate photograph id: ${photo.id}`);
    ids.add(photo.id);
  }
}

assertPhotographIntegrity();
