import { NextResponse } from "next/server";
import { curateRequestSchema } from "@/lib/schemas";
import { curateExperience } from "@/lib/curateExperience";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = curateRequestSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: "Invalid request. Prompt must be 3–1000 characters." },
        { status: 400 },
      );
    }

    const { prompt, profile } = parsed.data;
    const result = await curateExperience(prompt, profile);

    return NextResponse.json(result);
  } catch {
    return NextResponse.json(
      { error: "Curation temporarily unavailable." },
      { status: 500 },
    );
  }
}
