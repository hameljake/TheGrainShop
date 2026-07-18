import { describe, it, expect } from "vitest";
import { rankFilms, validateFilmIds } from "@/lib/rankFilms";
import { demoPersonas } from "@/data/demoPersonas";
import type { VisitorProfile } from "@/types/experience";

describe("rankFilms", () => {
  it("ranks Portra 400 highly for portrait beginner profile", () => {
    const persona = demoPersonas.find((p) => p.id === "portrait-beginner")!;
    const results = rankFilms(persona.profile);
    expect(results.length).toBeGreaterThanOrEqual(2);
    expect(results[0].role).toBe("best-match");
    const ids = results.map((r) => r.filmId);
    expect(ids).toContain("kodak-portra-400");
    expect(validateFilmIds(ids)).toBe(true);
  });

  it("ranks HP5 or Tri-X highly for street B&W profile", () => {
    const persona = demoPersonas.find((p) => p.id === "street-bw")!;
    const results = rankFilms(persona.profile);
    const ids = results.map((r) => r.filmId);
    const hasStreetBw = ids.some((id) =>
      ["ilford-hp5-plus", "kodak-tri-x-400", "ilford-delta-3200"].includes(id),
    );
    expect(hasStreetBw).toBe(true);
    expect(results[0].matchedOn.length).toBeGreaterThan(0);
  });

  it("ranks Ektar or Velvia for vivid landscape profile", () => {
    const persona = demoPersonas.find((p) => p.id === "landscape-vivid")!;
    const results = rankFilms(persona.profile);
    const ids = results.map((r) => r.filmId);
    expect(
      ids.some((id) =>
        ["kodak-ektar-100", "fuji-velvia-50", "cinestill-50d"].includes(id),
      ),
    ).toBe(true);
  });

  it("ranks Cinestill 800T for night neon profile", () => {
    const persona = demoPersonas.find((p) => p.id === "night-neon")!;
    const results = rankFilms(persona.profile);
    expect(results[0].filmId).toBe("cinestill-800t");
  });

  it("ranks Polaroid for instant party profile", () => {
    const persona = demoPersonas.find((p) => p.id === "instant-party")!;
    const results = rankFilms(persona.profile);
    expect(results[0].filmId).toBe("polaroid-600");
  });

  it("returns diverse roles", () => {
    const profile: VisitorProfile = {
      format: "35mm",
      filmType: "color-negative",
      subjects: ["portraits"],
      mood: ["dreamy"],
    };
    const results = rankFilms(profile);
    const roles = results.map((r) => r.role);
    expect(roles).toContain("best-match");
    expect(roles).toContain("alternative");
    expect(roles).toContain("wildcard");
  });

  it("includes matchedOn reasons on every recommendation", () => {
    const persona = demoPersonas.find((p) => p.id === "medium-format-editorial")!;
    const results = rankFilms(persona.profile);
    for (const rec of results) {
      expect(rec.matchedOn.length).toBeGreaterThan(0);
      expect(rec.reason.length).toBeGreaterThan(10);
      expect(rec.score).toBeGreaterThan(0);
    }
  });
});
