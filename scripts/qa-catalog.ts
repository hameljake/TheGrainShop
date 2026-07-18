import { films } from "@/data/films";
import { photographs } from "@/data/photographs";
import { getFilmById } from "@/data/films";

let errors = 0;

function fail(msg: string) {
  console.error(`FAIL: ${msg}`);
  errors++;
}

const filmIds = new Set<string>();
const filmSlugs = new Set<string>();

for (const film of films) {
  if (filmIds.has(film.id)) fail(`Duplicate film id: ${film.id}`);
  if (filmSlugs.has(film.slug)) fail(`Duplicate film slug: ${film.slug}`);
  filmIds.add(film.id);
  filmSlugs.add(film.slug);
  if (film.imagePath !== `/images/films/${film.slug}.jpg`) {
    fail(`Film ${film.id} imagePath mismatch: ${film.imagePath}`);
  }
}

const photoIds = new Set<string>();
for (const photo of photographs) {
  if (photoIds.has(photo.id)) fail(`Duplicate photo id: ${photo.id}`);
  photoIds.add(photo.id);
  if (!getFilmById(photo.filmId)) {
    fail(`Photo ${photo.id} references unknown film: ${photo.filmId}`);
  }
  if (photo.imagePath !== `/images/photos/${photo.id}.jpg`) {
    fail(`Photo ${photo.id} imagePath mismatch: ${photo.imagePath}`);
  }
}

if (films.length < 8) fail(`Expected at least 8 films, got ${films.length}`);
if (photographs.length < 10) fail(`Expected at least 10 photos, got ${photographs.length}`);

if (errors === 0) {
  console.log(
    `OK: ${films.length} films, ${photographs.length} photographs — catalog integrity verified.`,
  );
  process.exit(0);
} else {
  console.error(`\n${errors} error(s) found.`);
  process.exit(1);
}
