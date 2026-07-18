import type { VisitorProfile } from "@/types/experience";

export interface DemoPersona {
  id: string;
  label: string;
  prompt: string;
  profile: VisitorProfile;
}

export const demoPersonas: DemoPersona[] = [
  {
    id: "portrait-beginner",
    label: "Portrait beginner",
    prompt:
      "I'm shooting my first portrait session outdoors in open shade. I want flattering skin tones and something forgiving if I mess up exposure.",
    profile: {
      format: "35mm",
      filmType: "color-negative",
      lighting: ["overcast", "daylight"],
      subjects: ["portraits"],
      mood: ["dreamy", "nostalgic"],
      grainPreference: "fine",
      colorPreference: "warm",
      experienceLevel: "beginner",
      isoRange: { min: 100, max: 400 },
    },
  },
  {
    id: "street-bw",
    label: "Street B&W",
    prompt:
      "Gritty black and white street photography in the city, often in low light or rainy weather. I like contrast and don't mind visible grain.",
    profile: {
      format: "35mm",
      filmType: "black-and-white",
      lighting: ["overcast", "low-light", "mixed"],
      subjects: ["street", "architecture"],
      mood: ["gritty", "documentary"],
      grainPreference: "coarse",
      colorPreference: "neutral",
      experienceLevel: "intermediate",
      isoRange: { min: 400, max: 3200 },
    },
  },
  {
    id: "landscape-vivid",
    label: "Vivid landscapes",
    prompt:
      "Hiking and shooting landscapes in bright daylight and golden hour. I want punchy colors and fine detail — the more saturated the better.",
    profile: {
      format: "35mm",
      filmType: "color-negative",
      lighting: ["daylight", "golden-hour"],
      subjects: ["landscapes", "travel"],
      mood: ["vibrant", "dramatic"],
      grainPreference: "fine",
      colorPreference: "saturated",
      experienceLevel: "intermediate",
      isoRange: { min: 50, max: 200 },
    },
  },
  {
    id: "night-neon",
    label: "Night neon",
    prompt:
      "Night cityscapes with neon signs and tungsten-lit interiors. I want that cinematic look with halation around bright lights.",
    profile: {
      format: "35mm",
      filmType: "color-negative",
      lighting: ["low-light", "indoor"],
      subjects: ["street", "architecture"],
      mood: ["moody", "dramatic"],
      grainPreference: "medium",
      colorPreference: "cool",
      experienceLevel: "advanced",
      isoRange: { min: 400, max: 800 },
    },
  },
  {
    id: "instant-party",
    label: "Instant party",
    prompt:
      "Casual party photos with friends — I want something instant and fun, imperfections welcome. No darkroom required.",
    profile: {
      format: "instant",
      filmType: "instant",
      lighting: ["flash", "indoor"],
      subjects: ["events", "portraits"],
      mood: ["nostalgic", "vibrant"],
      grainPreference: "medium",
      colorPreference: "muted",
      experienceLevel: "beginner",
      isoRange: { min: 400, max: 800 },
    },
  },
  {
    id: "medium-format-editorial",
    label: "Medium format editorial",
    prompt:
      "Controlled studio and outdoor editorial work on medium format. Creamy tones, fine grain, cool palette with beautiful greens.",
    profile: {
      format: "120",
      filmType: "color-negative",
      lighting: ["overcast", "indoor"],
      subjects: ["portraits", "still-life"],
      mood: ["minimal", "dreamy"],
      grainPreference: "fine",
      colorPreference: "cool",
      experienceLevel: "intermediate",
      isoRange: { min: 100, max: 400 },
    },
  },
];

export function getDemoPersonaById(id: string): DemoPersona | undefined {
  return demoPersonas.find((p) => p.id === id);
}
