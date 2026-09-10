import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getVehicleBySlug } from "@/lib/repo";
import { buildMetadata } from "@/lib/seo";
import { BookingForm } from "@/components/site/booking-form";
import { ReservationHero } from "@/components/site/reservation-hero";
import { formatMAD } from "@/lib/format";

type Params = Promise<{ slug: string }>;

// ISR 60 s : fiche synchronisée avec la base de gestion (photo, statut, prix).
export const revalidate = 60;
type Search = Promise<{ start?: string; end?: string; pickup?: string; dropoff?: string }>;

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { slug } = await params;
  const vehicle = await getVehicleBySlug(slug);
  if (!vehicle) return buildMetadata({ title: "Réserver", description: "" });
  return buildMetadata({
    title: `Réserver ${vehicle.brand} ${vehicle.model}`,
    description: `Réservez en ligne votre ${vehicle.brand} ${vehicle.model} (${vehicle.year}) chez AHMED-RED-CARS. ${formatMAD(vehicle.category.basePriceDay)}/jour HT.`,
    path: `/reservation/${slug}`,
  });
}

export default async function ReservationPage({ params, searchParams }: { params: Params; searchParams: Search }) {
  const { slug } = await params;
  const sp = await searchParams;
  const vehicle = await getVehicleBySlug(slug);
  if (!vehicle) notFound();

  const preset = {
    start: sp.start,
    end: sp.end,
    pickup: sp.pickup,
    dropoff: sp.dropoff,
  };

  return (
    <>
      <ReservationHero vehicle={vehicle} />
      <div className="mx-auto max-w-4xl px-4 py-14 sm:px-6 lg:px-8">
        <BookingForm vehicle={vehicle} preset={preset} />
      </div>
    </>
  );
}
