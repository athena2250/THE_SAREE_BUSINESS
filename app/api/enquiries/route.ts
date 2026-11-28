import { eq } from "drizzle-orm";
import { z } from "zod";
import { getDb } from "@/db";
import { enquiries } from "@/db/schema";

const optionalText = (max: number) => z.string().trim().max(max).optional().transform(v => v || null);
const validDate = (v: string) => {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(v)) return false;
  const date = new Date(v + "T00:00:00Z");
  return Number.isFinite(date.getTime()) && date.toISOString().startsWith(v);
};
const input = z.object({
  id: z.string().uuid(),
  email: z.string().trim().max(254).email(),
  collection: z.enum(["evening", "bridal"]),
  name: optionalText(120),
  occasionDate: z.string().optional().refine(v => !v || validDate(v)).transform(v => v || null),
  budget: z.string().trim().max(16).optional()
    .refine(v => !v || (/^\d+$/.test(v) && Number.isSafeInteger(Number(v))))
    .transform(v => v ? Number(v) : null),
  note: optionalText(3000),
  updates: z.boolean().optional().default(false),
});
const response = (payload: object, status: number) => Response.json(payload, {
  status, headers: { "Cache-Control": "no-store" },
});

export async function POST(request: Request) {
  if (!request.headers.get("content-type")?.startsWith("application/json")) return response({ error: "Please submit the enquiry form." }, 415);
  if (Number(request.headers.get("content-length")) > 32768) return response({ error: "Please shorten your enquiry." }, 413);
  let data;
  try {
    const body = await request.text();
    if (body.length > 32768) return response({ error: "Please shorten your enquiry." }, 413);
    data = input.safeParse(JSON.parse(body));
  } catch { return response({ error: "Please check the form and try again." }, 400); }
  if (!data.success) {
    const field = data.error.issues[0]?.path[0];
    const errors: Record<string, string> = {
      email: "Enter a valid email address.", collection: "Choose your collection.", occasionDate: "Enter a valid occasion date.",
      budget: "Enter your budget in whole rupees.", note: "Keep your note within 3,000 characters.", name: "Keep your name within 120 characters.",
    };
    return response({ error: errors[String(field)] || "Please check your enquiry and try again." }, 422);
  }
  try {
    // The same form payload retains its UUID on a retry, even after a lost response.
    const db = getDb();
    const submission = data.data;
    const [inserted] = await db.insert(enquiries)
      .values({ ...submission, createdAt: new Date().toISOString() })
      .onConflictDoNothing({ target: enquiries.id }).returning({ id: enquiries.id });
    if (!inserted) {
      const previous = await db.query.enquiries.findFirst({ where: eq(enquiries.id, submission.id) });
      const keys = Object.keys(submission) as (keyof typeof submission)[];
      if (!previous || keys.some(key => previous[key] !== submission[key])) {
        return response({ error: "Please reload the form and submit your enquiry again." }, 409);
      }
    }
  } catch { return response({ error: "We couldn’t save your enquiry. Your details are still here. Please try again." }, 503); }
  return response({ saved: true }, 201);
}
