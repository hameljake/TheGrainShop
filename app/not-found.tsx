import Link from "next/link";

import { Button } from "@/components/ui/Button";
import { Container } from "@/components/layout/Container";

export default function NotFound() {
  return (
    <Container className="py-16 sm:py-24">
      <h1 className="font-serif text-3xl text-grain-ink">Page not found</h1>
      <p className="mt-3 text-grain-muted">
        That route doesn&apos;t exist in The Grain Shop yet.
      </p>
      <Link href="/" className="mt-6 inline-block">
        <Button variant="secondary">Back to shop</Button>
      </Link>
    </Container>
  );
}
