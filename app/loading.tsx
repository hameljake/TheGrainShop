import { Container } from "@/components/layout/Container";
import { LoadingIndicator } from "@/components/ui/LoadingIndicator";

export default function Loading() {
  return (
    <Container className="flex min-h-[40vh] items-center justify-center py-16">
      <LoadingIndicator label="Loading The Grain Shop…" />
    </Container>
  );
}
