import { NextResponse } from "next/server";
import { z } from "zod";
import { getReservationByReference } from "@/lib/repo";
import { sendContractSigningLink } from "@/lib/email";
import { signatureUrl } from "@/lib/signature-token";
import { rateLimit, getClientIp } from "@/lib/rate-limit";

const schema = z.object({
  reference: z.string().min(1),
});

// POST /api/public/signature/send — Renvoie le lien de signature par email au client.
// Protégé par un secret optionnel (SIGNATURE_SEND_SECRET) + rate limit.
export async function POST(req: Request) {
  // Rate limit : 5 requêtes / minute / IP
  const rl = rateLimit(`signature-send:${getClientIp(req)}`, 5);
  if (!rl.ok) {
    return NextResponse.json({ error: "Trop de requêtes. Réessayez dans quelques instants." }, { status: 429 });
  }

  let body: any;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Requête invalide" }, { status: 400 });
  }

  // Protection optionnelle : si SIGNATURE_SEND_SECRET est défini, il faut le fournir.
  const expectedSecret = process.env.SIGNATURE_SEND_SECRET;
  const providedSecret = body?.secret;
  if (expectedSecret && providedSecret !== expectedSecret) {
    return NextResponse.json({ error: "Non autorisé" }, { status: 401 });
  }

  const parsed = schema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Référence manquante" }, { status: 400 });
  }

  const reservation = await getReservationByReference(parsed.data.reference);
  if (!reservation) {
    return NextResponse.json({ error: "Réservation introuvable" }, { status: 404 });
  }

  const ok = await sendContractSigningLink(reservation, signatureUrl(reservation.reference));
  return NextResponse.json({ ok, reference: reservation.reference });
}
