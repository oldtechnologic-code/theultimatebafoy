import type { Metadata } from "next";
import { verifySignatureToken } from "@/lib/signature-token";
import { getReservationForSignatureToken } from "@/lib/repo";
import { buildMetadata } from "@/lib/seo";
import { SignaturePortalClient } from "@/components/site/signature-portal-client";

type Params = Promise<{ token: string }>;

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  return buildMetadata({
    title: "Signature du contrat de location",
    description: "Signez électroniquement votre contrat de location de voiture.",
    noIndex: true,
  });
}

export default async function SignaturePage({ params }: { params: Params }) {
  const { token } = await params;
  const reference = verifySignatureToken(token);
  const reservation = reference ? await getReservationForSignatureToken(reference) : null;

  if (!reference || !reservation) {
    return (
      <section className="bg-hero">
        <div className="mx-auto max-w-2xl px-4 py-24 text-center sm:px-6 lg:px-8">
          <div className="rounded-[2rem] border border-border bg-[#0b0b0f] p-10">
            <h1 className="font-display text-2xl font-extrabold text-white">Lien invalide</h1>
            <p className="mt-3 text-white/70">Ce lien de signature est invalide ou a expiré.</p>
          </div>
        </div>
      </section>
    );
  }

  const data = {
    reference: reservation.reference,
    vehicle: reservation.vehicle
      ? {
          brand: reservation.vehicle.brand,
          model: reservation.vehicle.model,
          plate: (reservation.vehicle as any).plate ?? "",
        }
      : null,
    startDate: new Date(reservation.startDate).toISOString(),
    endDate: new Date(reservation.endDate).toISOString(),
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
  };

  return <SignaturePortalClient token={token} data={data} />;
}
