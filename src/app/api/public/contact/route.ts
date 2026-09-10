import { NextResponse } from "next/server";
import { z } from "zod";
import { createNotification } from "@/lib/notifications";
import { rateLimit, getClientIp } from "@/lib/rate-limit";

const schema = z.object({
  name: z.string().min(1),
  email: z.string().email(),
  phone: z.string().min(3).optional(),
  subject: z.string().optional(),
  message: z.string().min(1),
});

export async function POST(req: Request) {
  let body: any;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Requête invalide" }, { status: 400 });
  }
  const parsed = schema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Champs manquants ou invalides" }, { status: 400 });
  }
  const d = parsed.data;

  // Rate limit : 8 requêtes / minute / IP
  const rl = rateLimit(`contact:${getClientIp(req)}`, 8);
  if (!rl.ok) {
    return NextResponse.json({ error: "Trop de requêtes. Réessayez dans quelques instants." }, { status: 429 });
  }

  await createNotification({
    type: "contact",
    title: "Nouveau message de contact",
    message: `${d.name} (${d.email}) : ${d.message}`,
  });

  return NextResponse.json({ ok: true }, { status: 201 });
}
