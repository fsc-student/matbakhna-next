import { z } from "zod";
import { addSuggestion } from "@/lib/data";

const schema = z.object({
  name: z.string().trim().min(2).max(40),
  dish: z.string().trim().min(2).max(60),
  note: z.string().trim().max(300).optional(),
});

// POST /api/suggestions (public, so in production add rate limiting as in Part 7)
export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  const parsed = schema.safeParse(body);
  if (!parsed.success) {
    return Response.json(
      {
        error: {
          code: "VALIDATION_ERROR",
          message: "البيانات مش صحيحة",
          details: parsed.error.issues.map((i) => ({ field: i.path.join("."), message: i.message })),
        },
      },
      { status: 400 },
    );
  }
  const saved = await addSuggestion(parsed.data);
  return Response.json({ data: saved }, { status: 201 });
}
