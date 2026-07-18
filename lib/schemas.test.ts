import { describe, it, expect } from "vitest";
import { curateRequestSchema, curatedExperienceSchema } from "@/lib/schemas";
import { validateCuratedExperience } from "@/lib/validateExperience";
import { fallbackExperiences } from "@/data/fallbackExperiences";

describe("schemas", () => {
  it("rejects empty prompt", () => {
    const result = curateRequestSchema.safeParse({ prompt: "" });
    expect(result.success).toBe(false);
  });

  it("accepts valid curate request", () => {
    const result = curateRequestSchema.safeParse({
      prompt: "I want to shoot portraits in open shade",
    });
    expect(result.success).toBe(true);
  });

  it("rejects oversized prompt", () => {
    const result = curateRequestSchema.safeParse({
      prompt: "a".repeat(1001),
    });
    expect(result.success).toBe(false);
  });
});

describe("validateCuratedExperience", () => {
  it("validates all fallback experiences", () => {
    for (const fb of fallbackExperiences) {
      const validated = validateCuratedExperience(fb);
      expect(validated).not.toBeNull();
      const schema = curatedExperienceSchema.safeParse(fb);
      expect(schema.success).toBe(true);
    }
  });

  it("rejects invalid film IDs", () => {
    const invalid = {
      ...fallbackExperiences[0],
      recommendations: [
        {
          ...fallbackExperiences[0].recommendations[0],
          filmId: "nonexistent-film",
        },
      ],
    };
    expect(validateCuratedExperience(invalid)).toBeNull();
  });
});
