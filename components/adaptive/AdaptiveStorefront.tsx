"use client";

import { useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { films } from "@/data/films";
import { getFilmById } from "@/data/films";
import { getPhotographById } from "@/data/photographs";
import { Container } from "@/components/layout/Container";
import { IntentComposer } from "@/components/input/IntentComposer";
import { FilmCard } from "@/components/film/FilmCard";
import { FilmGrid } from "@/components/film/FilmGrid";
import { ErrorBoundary } from "@/components/ErrorBoundary";
import Image from "next/image";
import type {
  CurateResponse,
  CuratedExperience,
  SectionId,
  VisitorProfile,
} from "@/types/experience";

const DEFAULT_HERO = {
  title: "Film chosen for the way you see",
  subtitle:
    "Browse our catalog or describe your next shoot — we'll adapt recommendations to your creative intent.",
};

export function AdaptiveStorefront() {
  const [experience, setExperience] = useState<CuratedExperience | null>(null);
  const [profile, setProfile] = useState<VisitorProfile>({});
  const [source, setSource] = useState<CurateResponse["source"] | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [showComparison, setShowComparison] = useState(false);

  const isPersonalized = experience !== null;

  const handleCurate = useCallback((response: CurateResponse) => {
    setExperience(response.experience);
    setProfile(response.profile);
    setSource(response.source);
    setIsLoading(false);
    setError(null);
  }, []);

  const handleReset = useCallback(() => {
    setExperience(null);
    setProfile({});
    setSource(null);
    setError(null);
    setShowComparison(false);
  }, []);

  const handleRefine = useCallback(async (refinedProfile: VisitorProfile) => {
    setIsLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/curate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          prompt: "Refined profile curation",
          profile: refinedProfile,
        }),
      });
      if (!res.ok) throw new Error("Refinement failed");
      const data: CurateResponse = await res.json();
      handleCurate(data);
    } catch {
      setError("Could not refine curation. Try again.");
      setIsLoading(false);
    }
  }, [handleCurate]);

  return (
    <motion.div className={isPersonalized ? "state-personalized" : "state-default"}>
      {/* Hero */}
      <section className="relative border-b border-grain-warm/20 bg-[var(--section-bg)] py-16 transition-colors duration-500">
        {!isPersonalized && (
          <motion.div
            aria-hidden
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--color-accent-soft)_0%,_transparent_55%)] opacity-70"
          />
        )}
        <Container className="relative">
          <AnimatePresence mode="wait">
            <motion.div
              key={experience?.heroTitle ?? "default"}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.4 }}
            >
              <p className="mb-2 text-sm uppercase tracking-widest text-grain-muted">
                {isPersonalized ? "Curated for you" : "The Grain Shop"}
              </p>
              <h1 className="max-w-2xl font-serif text-4xl font-semibold leading-tight sm:text-5xl">
                {experience?.heroTitle ?? DEFAULT_HERO.title}
              </h1>
              <p className="mt-4 max-w-xl text-lg text-grain-muted">
                {experience?.heroSubtitle ?? DEFAULT_HERO.subtitle}
              </p>
              {isPersonalized && experience && (
                <div className="mt-4 flex flex-wrap items-center gap-3">
                  <span
                    className={`confidence-badge confidence-${experience.confidence}`}
                  >
                    {experience.confidence} confidence
                  </span>
                  {source && (
                    <span className="text-xs text-grain-muted">
                      via {source === "ai" ? "AI curation" : source === "fallback" ? "fallback catalog" : "deterministic ranking"}
                    </span>
                  )}
                  {experience.isFallback && experience.fallbackNotice && (
                    <span className="disclaimer text-xs">{experience.fallbackNotice}</span>
                  )}
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </Container>
      </section>

      {/* Intent Composer */}
      <section className="py-12">
        <Container narrow>
          <ErrorBoundary>
            <IntentComposer
              onCurate={handleCurate}
              onReset={handleReset}
              isPersonalized={isPersonalized}
              isLoading={isLoading}
              error={error}
              onRefine={handleRefine}
              currentProfile={profile}
            />
          </ErrorBoundary>
          {isPersonalized && (
            <div className="mt-4 text-center">
              <button
                type="button"
                onClick={() => setShowComparison(!showComparison)}
                className="text-sm text-grain-accent hover:underline"
              >
                {showComparison ? "Hide" : "Show"} before/after comparison
              </button>
            </div>
          )}
        </Container>
      </section>

      {/* Adaptive sections */}
      {isPersonalized && experience && (
        <AdaptiveSections
          experience={experience}
          profile={profile}
          showComparison={showComparison}
        />
      )}

      {/* Default catalog */}
      <section className="border-t border-grain-warm/20 py-16">
        <Container>
          <h2 className="mb-2 font-serif text-3xl">
            {isPersonalized ? "Full catalog" : "Our catalog"}
          </h2>
          <p className="mb-8 text-grain-muted">
            {isPersonalized
              ? "Browse everything — your curation above is just a starting point."
              : "Twelve stocks across formats and emulsions. All imagery is placeholder until final assets arrive."}
          </p>
          <FilmGrid showFilters />
        </Container>
      </section>
    </motion.div>
  );
}

function AdaptiveSections({
  experience,
  profile,
  showComparison,
}: {
  experience: CuratedExperience;
  profile: VisitorProfile;
  showComparison: boolean;
}) {
  const sectionRenderers: Record<SectionId, () => React.ReactNode> = {
    hero: () => null,
    profile: () => (
      <ProfileSection summary={experience.profileSummary} profile={profile} />
    ),
    recommendations: () => (
      <RecommendationsSection recommendations={experience.recommendations} />
    ),
    photographs: () => (
      <PhotographsSection photoIds={experience.photographIds} />
    ),
    tips: () => <TipsSection tips={experience.tips} />,
    explanation: () => (
      <ExplanationSection
        explanation={experience.explanation}
        recommendations={experience.recommendations}
        showComparison={showComparison}
      />
    ),
  };

  return (
    <div className="space-y-0">
      {experience.sectionOrder
        .filter((id) => id !== "hero")
        .map((sectionId, index) => (
          <motion.section
            key={sectionId}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1, duration: 0.4 }}
            className="border-t border-grain-warm/20 py-12"
          >
            <Container>{sectionRenderers[sectionId]()}</Container>
          </motion.section>
        ))}
    </div>
  );
}

function ProfileSection({
  summary,
  profile,
}: {
  summary: string;
  profile: VisitorProfile;
}) {
  const tags: string[] = [];
  if (profile.format) tags.push(profile.format);
  if (profile.filmType) tags.push(profile.filmType.replace("-", " "));
  if (profile.mood?.length) tags.push(...profile.mood);
  if (profile.grainPreference) tags.push(`${profile.grainPreference} grain`);
  if (profile.subjects?.length) tags.push(...profile.subjects);

  return (
    <div>
      <h2 className="mb-4 font-serif text-2xl">Your creative profile</h2>
      <p className="max-w-2xl text-grain-muted">{summary}</p>
      {tags.length > 0 && (
        <div className="mt-4 flex flex-wrap gap-2">
          {tags.map((tag) => (
            <span
              key={tag}
              className="rounded-full bg-grain-cream px-3 py-1 text-sm text-grain-ink"
            >
              {tag}
            </span>
          ))}
        </div>
      )}
    </div>
  );
}

function RecommendationsSection({
  recommendations,
}: {
  recommendations: CuratedExperience["recommendations"];
}) {
  return (
    <div>
      <h2 className="mb-6 font-serif text-2xl">Recommended films</h2>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {recommendations.map((rec) => {
          const film = getFilmById(rec.filmId);
          if (!film) return null;
          return (
            <FilmCard
              key={rec.filmId}
              film={film}
              highlight={rec.role === "best-match"}
              reason={rec.reason}
              role={rec.role}
            />
          );
        })}
      </div>
    </div>
  );
}

function PhotographsSection({ photoIds }: { photoIds: string[] }) {
  const photos = photoIds.map(getPhotographById).filter(Boolean);
  if (photos.length === 0) return null;

  return (
    <div>
      <h2 className="mb-6 font-serif text-2xl">Sample photographs</h2>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {photos.map((photo) =>
          photo ? (
            <figure key={photo.id} className="overflow-hidden rounded-grain border border-grain-warm/20">
              <div className="relative aspect-square bg-grain-cream">
                <Image
                  src={photo.imagePath}
                  alt={photo.alt}
                  fill
                  className="object-cover"
                  sizes="25vw"
                />
              </div>
              <figcaption className="p-3">
                <p className="font-medium text-sm">{photo.title}</p>
                <p className="text-xs text-grain-muted">{photo.tags.join(" · ")}</p>
              </figcaption>
            </figure>
          ) : null,
        )}
      </div>
    </div>
  );
}

function TipsSection({ tips }: { tips: string[] }) {
  return (
    <div>
      <h2 className="mb-4 font-serif text-2xl">Shooting tips</h2>
      <ul className="space-y-3">
        {tips.map((tip, i) => (
          <li key={i} className="flex gap-3 text-grain-muted">
            <span className="font-serif text-grain-accent">{i + 1}.</span>
            {tip}
          </li>
        ))}
      </ul>
    </div>
  );
}

function ExplanationSection({
  explanation,
  recommendations,
  showComparison,
}: {
  explanation: string;
  recommendations: CuratedExperience["recommendations"];
  showComparison: boolean;
}) {
  return (
    <div>
      <h2 className="mb-4 font-serif text-2xl">Why am I seeing this?</h2>
      <p className="max-w-2xl text-grain-muted">{explanation}</p>

      <details className="mt-6 rounded-grain border border-grain-warm/20 bg-grain-cream/30 p-4">
        <summary className="cursor-pointer font-medium text-sm">
          Grounded matching details
        </summary>
        <ul className="mt-3 space-y-3">
          {recommendations.map((rec) => {
            const film = getFilmById(rec.filmId);
            return (
              <li key={rec.filmId} className="text-sm text-grain-muted">
                <strong className="text-grain-ink">
                  {film?.name ?? rec.filmId}
                </strong>
                {" — "}
                {rec.matchedOn.join(", ")}
              </li>
            );
          })}
        </ul>
      </details>

      {showComparison && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          className="mt-8 grid gap-6 sm:grid-cols-2"
        >
          <div className="rounded-grain border border-grain-warm/20 p-4">
            <h3 className="mb-2 font-serif text-lg">Before</h3>
            <p className="text-sm text-grain-muted">
              Generic catalog view with all {films.length} stocks displayed equally.
              No personalization, no ranked recommendations.
            </p>
          </div>
          <div className="rounded-grain border border-grain-accent/30 bg-grain-cream/50 p-4">
            <h3 className="mb-2 font-serif text-lg">After</h3>
            <p className="text-sm text-grain-muted">
              Hero, recommendations, and sample photos adapted to your profile.
              Films ranked by deterministic scoring — not invented by AI.
            </p>
          </div>
        </motion.div>
      )}
    </div>
  );
}
