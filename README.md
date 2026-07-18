# The Grain Shop

AI-native conceptual film storefront (portfolio / demo). Non-commercial — no cart, checkout, or real inventory.

## Stack

- Next.js 16 (App Router) + TypeScript
- Tailwind CSS v4 + Framer Motion
- Zod + OpenAI (server-only curation API)
- Vitest (ranking + schema tests)

## Setup

```bash
npm install
cp .env.example .env.local
```

Edit `.env.local` and set the server-only key for AI curation:

```bash
OPENAI_API_KEY=sk-...
```

Without a key, curation falls back to deterministic ranking and curated fallback experiences. Never commit `.env.local` or use a `NEXT_PUBLIC_` prefix for this key.

## Scripts

```bash
npm run dev           # http://localhost:3000
npm run build         # production build (TypeScript checked)
npm run start         # serve production build
npm run lint
npm run format
npm run test          # vitest unit tests
npm run qa:catalog    # verify catalog IDs, slugs, image paths
npm run generate:images  # regenerate placeholder JPEGs
```

## Project layout

```
app/                 # routes + layout
components/
  adaptive/          # AdaptiveStorefront (personalized homepage)
  film/              # FilmCard, FilmGrid
  input/             # IntentComposer
  layout/            # Header, Footer, Container
  ui/                # Button, LoadingIndicator, re-exports
data/                # films, photographs, personas, fallbacks
lib/                 # ranking, schemas, OpenAI, curation
types/
public/images/
  films/             # product placeholders ({slug}.jpg)
  photos/            # sample photo placeholders ({id}.jpg)
```

## Swapping placeholder imagery

Replace image files in place — no schema changes required:

| Asset | Path | Notes |
|-------|------|-------|
| Film boxes | `public/images/films/{slug}.jpg` | Match slug in `data/films.ts` |
| Sample photos | `public/images/photos/{id}.jpg` | Match id in `data/photographs.ts` |

Run `npm run qa:catalog` after swapping to verify paths and references.

## Deploying to Vercel

1. Push the repo to GitHub and import in Vercel.
2. Add environment variable: `OPENAI_API_KEY` (Production + Preview).
3. Build command: `npm run build` (default). Output: Next.js.
4. The `/api/curate` route runs server-side; without the key, fallbacks still work in production.
5. OG metadata and favicon are configured in `app/layout.tsx` and `app/icon.svg`.

## Disclaimer

Demo and portfolio project only. Film names are used for educational illustration; no manufacturer affiliation. AI-generated copy is grounded in a local catalog — verify technical details before shooting.
