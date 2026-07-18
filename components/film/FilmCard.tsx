import Image from "next/image";
import Link from "next/link";
import type { Film } from "@/types/film";

interface FilmCardProps {
  film: Film;
  highlight?: boolean;
  reason?: string;
  role?: string;
}

export function FilmCard({ film, highlight = false, reason, role }: FilmCardProps) {
  return (
    <article
      className={`group flex flex-col overflow-hidden rounded-grain border bg-grain-paper shadow-card transition-shadow duration-grain hover:shadow-elevated ${
        highlight ? "border-grain-accent ring-1 ring-grain-accent/20" : "border-grain-warm/20"
      }`}
    >
      <Link href={`/film/${film.slug}`} className="relative aspect-[4/3] overflow-hidden bg-grain-cream">
        <Image
          src={film.imagePath}
          alt={`${film.brand} ${film.name} film box`}
          fill
          className="object-cover transition-transform duration-grain group-hover:scale-[1.02]"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
        />
        {role && (
          <span className="absolute left-3 top-3 rounded-full bg-grain-ink/80 px-2.5 py-0.5 text-xs font-medium uppercase tracking-wide text-grain-paper">
            {role.replace("-", " ")}
          </span>
        )}
      </Link>
      <div className="flex flex-1 flex-col gap-2 p-4">
        <div>
          <p className="text-xs uppercase tracking-wider text-grain-muted">{film.brand}</p>
          <h3 className="font-serif text-xl font-semibold">
            <Link href={`/film/${film.slug}`} className="hover:text-grain-accent">
              {film.name}
            </Link>
          </h3>
        </div>
        <p className="line-clamp-2 text-sm text-grain-muted">{film.description}</p>
        <div className="mt-auto flex flex-wrap gap-2 pt-2">
          <span className="rounded-full bg-grain-cream px-2 py-0.5 text-xs text-grain-muted">
            {film.format}
          </span>
          <span className="rounded-full bg-grain-cream px-2 py-0.5 text-xs text-grain-muted">
            ISO {film.iso}
          </span>
          <span className="rounded-full bg-grain-cream px-2 py-0.5 text-xs text-grain-muted">
            {film.grain} grain
          </span>
        </div>
        {reason && (
          <p className="mt-2 border-t border-grain-warm/20 pt-2 text-xs italic text-grain-muted">
            {reason}
          </p>
        )}
        <Link
          href={`/film/${film.slug}`}
          className="mt-2 text-sm font-medium text-grain-accent hover:underline"
        >
          Explore this film →
        </Link>
      </div>
    </article>
  );
}
