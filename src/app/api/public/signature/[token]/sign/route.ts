import { NextResponse } from "next/server";
import { z } from "zod";
import { verifySignatureToken } from "@/lib/signature-token";
import { saveClientSignature } from "@/lib/repo";

const schema = z.object({
  signature: z.string().min(10).max(2_000_000),
});

// POST /api/public/signature/[token]/sign — Enregistre la signature électronique du client.
export async function POST(
  req: Request,
  { params }: { params: Promise<{ token: string }> }
) {
  const { token } = await params;
  const reference = verifySignatureToken(token);
  if (!reference) {
    return NextResponse.json({ error: "Lien de signature invalide ou expiré" }, { status: 400 });
  }

  let body: any;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Requête invalide" }, { status: 400 });
  }

  const parsed = schema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Signature manquante ou invalide" }, { status: 400 });
  }

  // La signature arrive en dataURL PNG (base64). On la stocke telle quelle.
  const signatureDataUrl = parsed.data.signature;
  const ok = await saveClientSignature(reference, signatureDataUrl);
  if (!ok) {
    return NextResponse.json({ error: "Impossible d'enregistrer la signature" }, { status: 500 });
  }

  return NextResponse.json({ ok: true, reference, signedAt: new Date().toISOString() });
}
