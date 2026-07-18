import fs from "fs";
import path from "path";
import { films } from "../data/films";
import { photographs } from "../data/photographs";

// Minimal valid 1x1 JPEG (warm gray)
const MINIMAL_JPEG = Buffer.from(
  "/9j/4AAQSkZJRgABAQAAAQABAAD/2wCEAAkGBxAQEhUQEhIVFhUVFRUVFRUVFRUWFhUdFRUYHSggGBolGxUVITEhJSkrLi4uFx8zODMtNygtLisBCgoKDg0OGxAQGy0lHyUtLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLf/AABEIAAEAAQMBIgACEQEDEQH/xAAbAAACAwEBAQAAAAAAAAAAAAMEBQYHAgEI/8QANxAAAgEDAwIEBQMEAwAAAAAAAQIDBAURABIhMQYTQVEiYXGBkaGxwdHwFCNC4fEzUv/EABQBAQAAAAAAAAAAAAAAAAAAAAD/xAAUEQEAAAAAAAAAAAAAAAAAAAAA/9oADAMBAAIRAxEAPwDcwKAP/9k=",
  "base64",
);

const root = path.join(process.cwd(), "public", "images");

function ensureDir(dir: string) {
  fs.mkdirSync(dir, { recursive: true });
}

ensureDir(path.join(root, "films"));
ensureDir(path.join(root, "photos"));

for (const film of films) {
  const dest = path.join(root, "films", `${film.slug}.jpg`);
  fs.writeFileSync(dest, MINIMAL_JPEG);
  console.log(`Created ${dest}`);
}

for (const photo of photographs) {
  const dest = path.join(root, "photos", `${photo.id}.jpg`);
  fs.writeFileSync(dest, MINIMAL_JPEG);
  console.log(`Created ${dest}`);
}

console.log("Done generating placeholder images.");
