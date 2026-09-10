"use client";

import Link from "next/link";
import { ChevronLeft } from "lucide-react";
import { useI18n } from "@/components/site/i18n-provider";
import { vehicleSlug } from "@/lib/utils";
import { formatMAD } from "@/lib/format";
import { VehicleImage } from "@/components/site/vehicle-card";
import type { PublicVehicle } from "@/lib/types";

export function ReservationHero({ vehicle }: { vehicle: PublicVehicle }) {
  const { t } = useI18n();
  return (
    <div className="relative overflow-hidden bg-hero">
      {/* Image GTR coucher de soleil en fond — plein cadre, voile léger pour la lisibilité */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/hero-gtr.jpg"
        alt="Supercar GTR premium AHMED-RED-CARS à coucher de soleil"
        className="absolute inset-0 h-full w-full object-cover object-center"
        fetchPriority="high"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-[#050506]/70 via-[#050506]/35 to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#050506]/75 via-transparent to-[#050506]/20" />

      <div className="relative mx-auto max-w-7xl px-4 pb-10 pt-36 sm:px-6 lg:px-8">
        <Link href={`/vehicules/${vehicleSlug(vehicle)}`} className="mb-6 inline-flex items-center gap-1.5 text-sm text-white/70 transition-colors hover:text-white">
          <ChevronLeft className="rtl-flip h-4 w-4" /> {t.common.back}
        </Link>
        <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="mb-2 text-xs font-semibold uppercase tracking-[0.18em] text-gold">{t.booking.eyebrow}</p>
            <h1 className="font-display text-3xl font-extrabold text-white sm:text-4xl">
              {t.booking.title} · {vehicle.brand} {vehicle.model}
            </h1>
            <p className="mt-2 text-white/70">{vehicle.category.name} · {vehicle.year} · {formatMAD(vehicle.category.basePriceDay)}{t.common.perDay}</p>
          </div>
          <div className="hidden w-56 shrink-0 overflow-hidden rounded-2xl border border-white/10 sm:block">
            <VehicleImage vehicle={vehicle} className="aspect-[16/10] w-full" sizes="224px" />
          </div>
        </div>
      </div>
    </div>
  );
}
