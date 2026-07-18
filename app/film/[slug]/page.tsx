import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { getFilmBySlug, getAllFilmSlugs } from "@/data/films";
import { getPhotographsByFilmId } from "@/data/photographs";
import { Container } from "@/components/layout/Container";
import { Button } from "@/components/ui/Button";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return getAllFilmSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const film = getFilmBySlug(slug);
  if (!film) return { title: "Film not found" };
  return {
    title: `${film.brand} ${film.name}`,
    description: film.description,
  };
}

export default async function FilmDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const film = getFilmBySlug(slug);
  if (!film) notFound();

  const photos = getPhotographsByFilmId(film.id);

  return (
    <div className="py-12">
      <Container>
        <Link href="/" className="mb-6 inline-block text-sm text-grain-muted hover:text-grain-ink">
          ← Back to catalog
        </Link>

        <div className="grid gap-10 lg:grid-cols-2">
          <div className="relative aspect-square overflow-hidden rounded-grain border border-grain-warm/20 bg-grain-cream">
            <Image
              src={film.imagePath}
              alt={`${film.brand} ${film.name}`}
              fill
              className="object-cover"
              priority
              sizes="50vw"
            />
          </div>

          <div>
            <p className="text-sm uppercase tracking-wider text-grain-muted">{film.brand}</p>
            <h1 className="font-serif text-4xl font-semibold">{film.name}</h1>
            <p className="mt-4 text-grain-muted">{film.description}</p>

            <dl className="mt-8 grid grid-cols-2 gap-4 text-sm">
              <Spec label="Format" value={film.format} />
              <Spec label="Type" value={film.type.replace("-", " ")} />
              <Spec label="ISO" value={String(film.iso)} />
              <Spec label="Grain" value={film.grain} />
              <Spec label="Color" value={film.colorCharacter} />
              <Spec label="Experience" value={film.experienceLevel} />
            </dl>

            <div className="mt-8">
              <h2 className="font-serif text-xl">Characteristics</h2>
              <ul className="mt-2 flex flex-wrap gap-2">
                {film.characteristics.map((c) => (
                  <li
                    key={c}
                    className="rounded-full bg-grain-cream px-3 py-1 text-sm text-grain-muted"
                  >
                    {c}
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6">
              <h2 className="font-serif text-xl">Best for</h2>
              <p className="mt-1 text-grain-muted">{film.bestFor.join(", ")}</p>
            </div>

            <p className="mt-4 text-sm italic text-grain-muted">{film.lightingNotes}</p>

            <div className="mt-8 flex flex-wrap gap-3">
              <Button>Explore this film</Button>
              {photos.length > 0 && (
                <a href="#samples">
                  <Button variant="secondary">See sample photographs</Button>
                </a>
              )}
            </div>

            <p className="disclaimer mt-6 text-xs">
              Concept only — this film is not available for purchase through this site.
            </p>
          </div>
        </div>

        {photos.length > 0 && (
          <section id="samples" className="mt-16">
            <h2 className="mb-6 font-serif text-2xl">Sample photographs</h2>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {photos.map((photo) => (
                <figure
                  key={photo.id}
                  className="overflow-hidden rounded-grain border border-grain-warm/20"
                >
                  <div className="relative aspect-[4/3] bg-grain-cream">
                    <Image
                      src={photo.imagePath}
                      alt={photo.alt}
                      fill
                      className="object-cover"
                      sizes="33vw"
                    />
                  </div>
                  <figcaption className="p-3">
                    <p className="font-medium">{photo.title}</p>
                    <p className="text-sm text-grain-muted">{photo.mood.join(" · ")}</p>
                  </figcaption>
                </figure>
              ))}
            </div>
          </section>
        )}
      </Container>
    </div>
  );
}

function Spec({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <dt className="text-grain-muted">{label}</dt>
      <dd className="font-medium capitalize">{value}</dd>
    </div>
  );
}
