import type { Metadata } from "next";
import { getReservationByReference } from "@/lib/repo";
import { buildMetadata } from "@/lib/seo";
import { ConfirmationClient } from "@/components/site/confirmation-client";

type Params = Promise<{ reference: string }>;

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { reference } = await params;
  return buildMetadata({
    title: `Réservation ${reference}`,
    description: "Votre demande de réservation a été enregistrée. Merci !",
    path: `/reservation/confirme/${reference}`,
    noIndex: true,
  });
}

export default async function ConfirmationPage({ params }: { params: Params }) {
  const { reference } = await params;
  const reservation = await getReservationByReference(reference);

  return <ConfirmationClient reservation={reservation} reference={reference} />;
}
