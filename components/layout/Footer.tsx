import { Container } from "./Container";

export function Footer() {
  return (
    <footer className="mt-auto border-t border-grain-warm/20 bg-grain-cream/30">
      <Container className="py-8">
        <div className="disclaimer disclaimer-strong mb-4">
          <p className="mb-1 font-serif text-base">Non-commercial concept</p>
          <p>
            The Grain Shop is a portfolio demonstration. No products are sold,
            no transactions are processed, and film availability is illustrative
            only. AI-generated copy is grounded in a local catalog — always
            verify technical details before shooting.
          </p>
        </div>
        <p className="text-xs text-grain-muted">
          © {new Date().getFullYear()} The Grain Shop · Concept by Jake Hamel
        </p>
      </Container>
    </footer>
  );
}
