import { NextResponse } from "next/server";
import { z } from "zod";
import { createReservation } from "@/lib/repo";
import { rateLimit, getClientIp } from "@/lib/rate-limit";
import { sendReservationConfirmation, sendContractSigningLink } from "@/lib/email";
import { signatureUrl } from "@/lib/signature-token";

const schema = z.object({
  vehicleId: z.string().min(1),
  startDate: z.string().min(1),
  endDate: z.string().min(1),
  pickupLocation: z.string().min(1),
  dropoffLocation: z.string().min(1),
  firstName: z.string().min(1),
  lastName: z.string().min(1),
  phone: z.string().min(3),
  email: z.string().email().optional().or(z.literal("")),
  cin: z.string().optional(),
  passportNumber: z.string().optional(),
  licenseNumber: z.string().optional(),
  licenseCountry: z.string().optional(),
  nationality: z.string().optional(),
  address: z.string().optional(),
  city: z.string().optional(),
  options: z.array(z.string()).optional(),
  message: z.string().optional(),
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
    return NextResponse.json(
      { error: "Champs manquants ou invalides", details: parsed.error.flatten().fieldErrors },
      { status: 400 }
    );
  }
  const d = parsed.data;

  // Rate limit : 10 requêtes / minute / IP
  const rl = rateLimit(`reservations:${getClientIp(req)}`, 10);
  if (!rl.ok) {
    return NextResponse.json(
      { error: "Trop de requêtes. Réessayez dans quelques instants." },
      { status: 429 }
    );
  }

  try {
    const reservation = await createReservation({
      vehicleId: d.vehicleId,
      startDate: d.startDate,
      endDate: d.endDate,
      pickupLocation: d.pickupLocation,
      dropoffLocation: d.dropoffLocation,
      firstName: d.firstName,
      lastName: d.lastName,
      phone: d.phone,
      email: d.email || undefined,
      cin: d.cin,
      passportNumber: d.passportNumber,
      licenseNumber: d.licenseNumber,
      licenseCountry: d.licenseCountry,
      nationality: d.nationality,
      address: d.address,
      city: d.city,
      options: d.options?.length ? JSON.stringify(d.options) : null,
      message: d.message,
    });

    // Emails transactionnels au client (best-effort) :
    // confirmation + lien sécurisé de signature du contrat.
    // Un échec d'envoi ne doit jamais invalider la réservation.
    try {
      await sendReservationConfirmation(reservation);
    } catch (e) {
      console.error("[reservations] confirmation email échoué", e);
    }
    try {
      await sendContractSigningLink(reservation, signatureUrl(reservation.reference));
    } catch (e) {
      console.error("[reservations] signature link email échoué", e);
    }

    return NextResponse.json({ ok: true, reservation }, { status: 201 });
  } catch (e: any) {
    if (e?.code === "UNAVAILABLE") {
      return NextResponse.json(
        { error: "Ce véhicule n'est pas disponible sur la période demandée.", code: "UNAVAILABLE" },
        { status: 409 }
      );
    }
    if (e?.code === "BLACKLISTED") {
      return NextResponse.json(
        { error: e.message, code: "BLACKLISTED" },
        { status: 403 }
      );
    }
    return NextResponse.json(
      { error: e?.message || "Une erreur est survenue" },
      { status: 500 }
    );
  }
}
