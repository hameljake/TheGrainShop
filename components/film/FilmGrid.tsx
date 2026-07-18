"use client";

import { useMemo, useState } from "react";
import { films } from "@/data/films";
import type { Film, FilmFormat, FilmType } from "@/types/film";
import { FilmCard } from "./FilmCard";

interface FilmGridProps {
  films?: Film[];
  showFilters?: boolean;
}

export function FilmGrid({ films: filmList = films, showFilters = true }: FilmGridProps) {
  const [formatFilter, setFormatFilter] = useState<FilmFormat | "all">("all");
  const [typeFilter, setTypeFilter] = useState<FilmType | "all">("all");

  const filtered = useMemo(() => {
    return filmList.filter((f) => {
      if (formatFilter !== "all" && f.format !== formatFilter) return false;
      if (typeFilter !== "all" && f.type !== typeFilter) return false;
      return true;
    });
  }, [filmList, formatFilter, typeFilter]);

  const formats = [...new Set(films.map((f) => f.format))];
  const types = [...new Set(films.map((f) => f.type))];

  return (
    <div>
      {showFilters && (
        <div className="mb-8 flex flex-wrap gap-4">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-sm font-medium text-grain-muted">Format:</span>
            <FilterButton active={formatFilter === "all"} onClick={() => setFormatFilter("all")}>
              All
            </FilterButton>
            {formats.map((fmt) => (
              <FilterButton
                key={fmt}
                active={formatFilter === fmt}
                onClick={() => setFormatFilter(fmt)}
              >
                {fmt}
              </FilterButton>
            ))}
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-sm font-medium text-grain-muted">Type:</span>
            <FilterButton active={typeFilter === "all"} onClick={() => setTypeFilter("all")}>
              All
            </FilterButton>
            {types.map((t) => (
              <FilterButton key={t} active={typeFilter === t} onClick={() => setTypeFilter(t)}>
                {t.replace("-", " ")}
              </FilterButton>
            ))}
          </div>
        </div>
      )}

      {filtered.length === 0 ? (
        <p className="text-grain-muted">No films match your filters.</p>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((film) => (
            <FilmCard key={film.id} film={film} />
          ))}
        </div>
      )}
    </div>
  );
}

function FilterButton({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`rounded-full px-3 py-1 text-sm transition-colors ${
        active
          ? "bg-grain-ink text-grain-paper"
          : "bg-grain-cream text-grain-muted hover:bg-grain-warm/30 hover:text-grain-ink"
      }`}
    >
      {children}
    </button>
  );
}
