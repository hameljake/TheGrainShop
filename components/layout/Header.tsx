import Link from "next/link";
import { Container } from "./Container";

export function Header() {
  return (
    <header className="border-b border-grain-warm/20 bg-grain-paper/95 backdrop-blur-sm">
      <Container className="flex h-16 items-center justify-between">
        <Link href="/" className="group flex items-baseline gap-2">
          <span className="font-serif text-2xl font-semibold tracking-tight text-grain-ink">
            The Grain Shop
          </span>
          <span className="hidden text-xs uppercase tracking-widest text-grain-muted sm:inline">
            Concept
          </span>
        </Link>
        <nav className="flex items-center gap-6 text-sm">
          <Link
            href="/"
            className="text-grain-muted transition-colors hover:text-grain-ink"
          >
            Shop
          </Link>
          <Link
            href="/about"
            className="text-grain-muted transition-colors hover:text-grain-ink"
          >
            About
          </Link>
        </nav>
      </Container>
    </header>
  );
}
