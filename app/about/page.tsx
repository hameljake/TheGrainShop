import type { Metadata } from "next";
import { Container } from "@/components/layout/Container";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About",
  description:
    "Case study: The Grain Shop — an AI-native film storefront concept with grounded catalog, deterministic ranking, and adaptive narrative UI.",
};

export default function AboutPage() {
  return (
    <div className="py-16">
      <Container narrow>
        <p className="mb-2 text-sm uppercase tracking-widest text-grain-muted">
          Case study
        </p>
        <h1 className="font-serif text-4xl font-semibold">The Grain Shop</h1>
        <p className="mt-4 text-lg text-grain-muted">
          An AI-native film storefront that adapts to creative intent — without
          inventing products, processing payments, or replacing the craft of
          choosing film.
        </p>

        <section className="mt-12 space-y-4">
          <h2 className="font-serif text-2xl">The provocation</h2>
          <p className="text-grain-muted">
            E-commerce personalization usually means &ldquo;people who bought X also bought
            Y.&rdquo; Film photography is different — the &ldquo;right&rdquo; stock depends on
            light, subject, mood, and tolerance for grain. What if a storefront could
            interpret creative intent the way a knowledgeable shop clerk might, then
            adapt its narrative around real catalog facts?
          </p>
        </section>

        <section className="mt-12 space-y-4">
          <h2 className="font-serif text-2xl">The system</h2>
          <ol className="list-decimal space-y-3 pl-5 text-grain-muted">
            <li>
              <strong className="text-grain-ink">Interpret</strong> — An LLM extracts a
              structured visitor profile from natural language (format, mood, subjects,
              lighting).
            </li>
            <li>
              <strong className="text-grain-ink">Rank</strong> — Application code scores
              every film in a local catalog deterministically. The model never chooses
              products.
            </li>
            <li>
              <strong className="text-grain-ink">Compose</strong> — The LLM writes hero
              copy, tips, and explanations referencing only pre-ranked films.
            </li>
            <li>
              <strong className="text-grain-ink">Validate</strong> — Zod schemas and ID
              checks reject hallucinated films or photos before anything reaches the UI.
            </li>
            <li>
              <strong className="text-grain-ink">Adapt</strong> — Framer Motion transitions
              reorder sections and update the hero as the storefront personalizes.
            </li>
          </ol>
        </section>

        <section className="mt-12 space-y-4">
          <h2 className="font-serif text-2xl">Safeguards</h2>
          <ul className="list-disc space-y-2 pl-5 text-grain-muted">
            <li>All product facts, IDs, and images come from local data files.</li>
            <li>Ranking is deterministic application code — reproducible and testable.</li>
            <li>Graceful fallback to curated experiences when the API is unavailable.</li>
            <li>Non-commercial disclaimers throughout; no cart, checkout, or accounts.</li>
            <li>OpenAI key is server-only; never exposed to the client.</li>
          </ul>
        </section>

        <section className="mt-12 space-y-4">
          <h2 className="font-serif text-2xl">Design questions</h2>
          <ul className="list-disc space-y-2 pl-5 text-grain-muted">
            <li>How much should AI visibility feel &ldquo;magical&rdquo; vs. transparent?</li>
            <li>When should users edit inferred profiles vs. re-prompt?</li>
            <li>How do editorial brands avoid the &ldquo;chatbot storefront&rdquo; aesthetic?</li>
            <li>What trust signals matter when recommendations aren&apos;t transactional?</li>
          </ul>
        </section>

        <section className="mt-12 space-y-4">
          <h2 className="font-serif text-2xl">Swapping placeholder imagery</h2>
          <p className="text-grain-muted">
            Replace image files in place — no schema changes required:
          </p>
          <ul className="list-disc space-y-2 pl-5 font-mono text-sm text-grain-muted">
            <li>Film boxes: <code>public/images/films/{"{slug}"}.jpg</code></li>
            <li>Sample photos: <code>public/images/photos/{"{id}"}.jpg</code></li>
          </ul>
          <p className="text-grain-muted">
            IDs and paths in <code>data/films.ts</code> and{" "}
            <code>data/photographs.ts</code> stay stable. Drop in final assets at the
            same paths.
          </p>
        </section>

        <section className="mt-12 space-y-4">
          <h2 className="font-serif text-2xl">Credits</h2>
          <p className="text-grain-muted">
            Concept, design, and engineering by Jake Hamel. Built with Next.js,
            TypeScript, Tailwind CSS, Framer Motion, Zod, and OpenAI. Film names and
            characteristics reference publicly known stocks for demonstration purposes
            only.
          </p>
        </section>

        <div className="disclaimer disclaimer-strong mt-12">
          <p>
            This is a portfolio demonstration. No products are sold. AI-generated copy
            should not be treated as manufacturer specifications. Always verify film
            data before shooting.
          </p>
        </div>

        <p className="mt-8">
          <Link href="/" className="text-grain-accent hover:underline">
            ← Return to the shop
          </Link>
        </p>
      </Container>
    </div>
  );
}
