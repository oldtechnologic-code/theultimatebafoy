import { NextResponse } from "next/server";
import { verifySignatureToken } from "@/lib/signature-token";
import { getReservationForSignatureToken } from "@/lib/repo";

// GET /api/public/signature/[token] — Récupère le contrat à signer.
// Le token est validé (HMAC) avant de renvoyer les données.
export async function GET(
  _req: Request,
  { params }: { params: Promise<{ token: string }> }
) {
  const { token } = await params;
  const reference = verifySignatureToken(token);
  if (!reference) {
    return NextResponse.json({ error: "Lien de signature invalide ou expiré" }, { status: 400 });
  }

  const reservation = await getReservationForSignatureToken(reference);
  if (!reservation) {
    return NextResponse.json({ error: "Réservation introuvable" }, { status: 404 });
  }

  return NextResponse.json({
    reference: reservation.reference,
    vehicle: reservation.vehicle
      ? {
          brand: reservation.vehicle.brand,
          model: reservation.vehicle.model,
          plate: reservation.vehicle.plate,
          year: reservation.vehicle.year,
          color: reservation.vehicle.color,
          fuelType: reservation.vehicle.fuelType,
          transmission: reservation.vehicle.transmission,
        }
      : null,
    startDate: reservation.startDate,
    endDate: reservation.endDate,
    days: reservation.days,
    pickupLocation: reservation.pickupLocation,
    dropoffLocation: reservation.dropoffLocation,
    subtotalHT: reservation.subtotalHT,
    tvaAmount: reservation.tvaAmount,
    totalTTC: reservation.totalTTC,
    depositAmount: reservation.depositAmount,
    status: reservation.status,
    alreadySigned: Boolean((reservation as any).clientSignature),
    signedAt: (reservation as any).signedAt ?? null,
  });
}
