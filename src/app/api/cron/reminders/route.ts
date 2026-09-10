import { NextResponse } from "next/server";
import { z } from "zod";
import { getUpcomingReservations } from "@/lib/repo";
import { sendReservationReminder } from "@/lib/email";

// Les réservations déjà rappelées dans cette instance (déduplication).
const reminded = new Set<string>();

const querySchema = z.object({
  secret: z.string().optional(),
  withinHours: z.coerce.number().int().min(1).max(168).default(48),
});

export async function GET(req: Request) {
  const url = new URL(req.url);
  const parsed = querySchema.safeParse({
    secret: url.searchParams.get("secret") ?? undefined,
    withinHours: url.searchParams.get("withinHours") ?? undefined,
  });
  if (!parsed.success) {
    return NextResponse.json({ error: "Paramètres invalides" }, { status: 400 });
  }
  const { secret, withinHours } = parsed.data;

  // Protection : en production, un secret est requis (CRON_SECRET).
  const expected = process.env.CRON_SECRET;
  if (expected && secret !== expected) {
    return NextResponse.json({ error: "Non autorisé" }, { status: 401 });
  }

  // En local sans CRON_SECRET, on autorise l'accès au cron (log uniquement).
  if (!expected) {
    console.warn("[cron:reminders] CRON_SECRET non défini — accès local non protégé");
  }

  try {
    const reservations = await getUpcomingReservations(withinHours);
    let sent = 0;
    let skipped = 0;
    for (const r of reservations) {
      if (!r.client?.email) {
        skipped++;
        continue;
      }
      // Déduplication par référence (évite les doubles rappels au même cycle).
      if (reminded.has(r.reference)) {
        skipped++;
        continue;
      }
      const ok = await sendReservationReminder(r);
      if (ok) {
        reminded.add(r.reference);
        sent++;
      } else {
        skipped++;
      }
    }
    return NextResponse.json({ ok: true, withinHours, sent, skipped });
  } catch (e: any) {
    return NextResponse.json({ ok: false, error: e?.message || "Erreur" }, { status: 500 });
  }
}
