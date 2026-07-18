"use client";

import { useState, useCallback } from "react";
import { demoPersonas } from "@/data/demoPersonas";
import { Button } from "@/components/ui/Button";
import { LoadingIndicator } from "@/components/ui/LoadingIndicator";
import type { CurateResponse, VisitorProfile } from "@/types/experience";

const MAX_CHARS = 500;
const EXAMPLE_PROMPTS = [
  "Outdoor portraits in open shade — warm skin tones, forgiving exposure",
  "Gritty black and white street photography in rainy city light",
  "Vivid landscapes at golden hour with punchy colors",
];

export interface IntentComposerProps {
  onCurate: (response: CurateResponse) => void;
  onReset: () => void;
  isPersonalized: boolean;
  isLoading?: boolean;
  error?: string | null;
  onRefine?: (profile: VisitorProfile) => void;
  currentProfile?: VisitorProfile;
}

export function IntentComposer({
  onCurate,
  onReset,
  isPersonalized,
  isLoading = false,
  error = null,
  onRefine,
  currentProfile,
}: IntentComposerProps) {
  const [prompt, setPrompt] = useState("");
  const [showProfileEditor, setShowProfileEditor] = useState(false);
  const [editedProfile, setEditedProfile] = useState<VisitorProfile>({});

  const [localLoading, setLocalLoading] = useState(false);
  const [localError, setLocalError] = useState<string | null>(null);
  const loading = isLoading || localLoading;
  const displayError = error ?? localError;

  const handleSubmit = useCallback(async () => {
    if (!prompt.trim() || loading) return;

    setLocalLoading(true);
    setLocalError(null);

    try {
      const body: { prompt: string; profile?: VisitorProfile } = { prompt: prompt.trim() };
      if (showProfileEditor && Object.keys(editedProfile).length > 0) {
        body.profile = editedProfile;
      }

      const res = await fetch("/api/curate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });

      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.error ?? "Curation failed");
      }

      const data: CurateResponse = await res.json();
      onCurate(data);
      if (data.profile) setEditedProfile(data.profile);
    } catch (err) {
      setLocalError(err instanceof Error ? err.message : "Curation failed");
    } finally {
      setLocalLoading(false);
    }
  }, [prompt, loading, onCurate, showProfileEditor, editedProfile]);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && (e.metaKey || e.ctrlKey)) {
      e.preventDefault();
      handleSubmit();
    }
  };

  const applyPersona = (personaId: string) => {
    const persona = demoPersonas.find((p) => p.id === personaId);
    if (persona) {
      setPrompt(persona.prompt);
      setEditedProfile(persona.profile);
    }
  };

  const handleRefine = () => {
    if (!onRefine) return;
    const profile =
      Object.keys(editedProfile).length > 0
        ? editedProfile
        : (currentProfile ?? {});
    if (Object.keys(profile).length > 0) {
      onRefine(profile);
    }
  };

  return (
    <div className="rounded-grain border border-grain-warm/30 bg-grain-cream/40 p-6">
      <label htmlFor="intent-prompt" className="mb-2 block font-serif text-lg">
        Describe your shoot
      </label>
      <p className="mb-4 text-sm text-grain-muted">
        Tell us about your subject, light, and mood. We&apos;ll curate film recommendations
        grounded in our catalog.
      </p>

      <textarea
        id="intent-prompt"
        value={prompt}
        onChange={(e) => setPrompt(e.target.value.slice(0, MAX_CHARS))}
        onKeyDown={handleKeyDown}
        placeholder="e.g. Outdoor portraits in open shade with warm, forgiving tones..."
        rows={4}
        disabled={loading}
        className="w-full resize-none rounded-grain border border-grain-warm/30 bg-grain-paper px-4 py-3 text-grain-ink placeholder:text-grain-muted/60 focus:border-grain-accent focus:outline-none focus:ring-1 focus:ring-grain-accent disabled:opacity-60"
        aria-describedby="prompt-hint"
      />
      <div id="prompt-hint" className="mt-1 flex justify-between text-xs text-grain-muted">
        <span>⌘/Ctrl + Enter to submit</span>
        <span>
          {prompt.length}/{MAX_CHARS}
        </span>
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        {EXAMPLE_PROMPTS.map((ex) => (
          <button
            key={ex}
            type="button"
            onClick={() => setPrompt(ex)}
            className="rounded-full border border-grain-warm/30 px-3 py-1 text-xs text-grain-muted transition-colors hover:border-grain-accent hover:text-grain-ink"
          >
            {ex.slice(0, 40)}…
          </button>
        ))}
      </div>

      <div className="mt-4">
        <p className="mb-2 text-xs font-medium uppercase tracking-wider text-grain-muted">
          Demo personas
        </p>
        <div className="flex flex-wrap gap-2">
          {demoPersonas.map((persona) => (
            <button
              key={persona.id}
              type="button"
              onClick={() => applyPersona(persona.id)}
              className="rounded-full bg-grain-paper px-3 py-1 text-xs text-grain-ink shadow-sm transition-colors hover:bg-grain-warm/20"
            >
              {persona.label}
            </button>
          ))}
        </div>
      </div>

      {isPersonalized && currentProfile && (
        <div className="mt-4 border-t border-grain-warm/20 pt-4">
          <button
            type="button"
            onClick={() => {
              if (!showProfileEditor && currentProfile) {
                setEditedProfile(currentProfile);
              }
              setShowProfileEditor(!showProfileEditor);
            }}
            className="text-sm font-medium text-grain-accent hover:underline"
          >
            {showProfileEditor ? "Hide" : "Edit"} inferred profile
          </button>
          {showProfileEditor && (
            <ProfileEditor profile={editedProfile} onChange={setEditedProfile} />
          )}
        </div>
      )}

      {displayError && (
        <p className="mt-4 text-sm text-red-700" role="alert">
          {displayError}
        </p>
      )}

      <div className="mt-6 flex flex-wrap items-center gap-3">
        <Button onClick={handleSubmit} disabled={!prompt.trim() || loading}>
          {loading ? "Curating…" : "Curate my selection"}
        </Button>
        {isPersonalized && (
          <>
            <Button variant="secondary" onClick={handleRefine} disabled={loading}>
              Refine this curation
            </Button>
            <Button variant="ghost" onClick={onReset} disabled={loading}>
              Reset to default
            </Button>
          </>
        )}
        {loading && <LoadingIndicator label="Personalizing storefront…" />}
      </div>
    </div>
  );
}

function ProfileEditor({
  profile,
  onChange,
}: {
  profile: VisitorProfile;
  onChange: (p: VisitorProfile) => void;
}) {
  return (
    <div className="mt-3 grid gap-3 sm:grid-cols-3">
      <label className="text-sm">
        <span className="text-grain-muted">Format</span>
        <select
          value={profile.format ?? ""}
          onChange={(e) =>
            onChange({
              ...profile,
              format: (e.target.value || undefined) as VisitorProfile["format"],
            })
          }
          className="mt-1 w-full rounded-grain border border-grain-warm/30 bg-grain-paper px-2 py-1.5 text-sm"
        >
          <option value="">Any</option>
          <option value="35mm">35mm</option>
          <option value="120">120</option>
          <option value="4x5">4×5</option>
          <option value="instant">Instant</option>
        </select>
      </label>
      <label className="text-sm">
        <span className="text-grain-muted">Mood</span>
        <select
          value={profile.mood?.[0] ?? ""}
          onChange={(e) =>
            onChange({
              ...profile,
              mood: e.target.value ? [e.target.value as NonNullable<VisitorProfile["mood"]>[0]] : undefined,
            })
          }
          className="mt-1 w-full rounded-grain border border-grain-warm/30 bg-grain-paper px-2 py-1.5 text-sm"
        >
          <option value="">Any</option>
          <option value="nostalgic">Nostalgic</option>
          <option value="dramatic">Dramatic</option>
          <option value="minimal">Minimal</option>
          <option value="vibrant">Vibrant</option>
          <option value="moody">Moody</option>
          <option value="dreamy">Dreamy</option>
          <option value="gritty">Gritty</option>
        </select>
      </label>
      <label className="text-sm">
        <span className="text-grain-muted">Grain</span>
        <select
          value={profile.grainPreference ?? ""}
          onChange={(e) =>
            onChange({
              ...profile,
              grainPreference: (e.target.value || undefined) as VisitorProfile["grainPreference"],
            })
          }
          className="mt-1 w-full rounded-grain border border-grain-warm/30 bg-grain-paper px-2 py-1.5 text-sm"
        >
          <option value="">Any</option>
          <option value="fine">Fine</option>
          <option value="medium">Medium</option>
          <option value="coarse">Coarse</option>
        </select>
      </label>
    </div>
  );
}
