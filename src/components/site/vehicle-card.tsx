"use client";

import Link from "next/link";
import { Fuel, Settings2, Users, DoorOpen, ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { formatMAD, formatNumber } from "@/lib/format";
import { useI18n } from "@/components/site/i18n-provider";
import type { PublicVehicle } from "@/lib/types";
import { Badge } from "@/components/ui/badge";
import { vehicleSlug } from "@/lib/utils";

const FUEL_LABEL: Record<string, string> = {
  essence: "Essence",
  diesel: "Diesel",
  hybride: "Hybride",
  électrique: "Électrique",
  electric: "Électrique",
};
const TRANS_LABEL: Record<string, string> = {
  manuelle: "Manuelle",
  automatique: "Automatique",
};

function statusTone(status: string): "green" | "red" | "amber" | "blue" | "violet" {
  if (status === "available") return "green";
  if (status === "rented") return "blue";
  if (status === "maintenance") return "amber";
  if (status === "reserved") return "violet";
  return "red";
}

export function statusLabelFrom(status: string, t: any): string {
  const map: Record<string, string> = {
    available: t?.vehicleStatus?.available ?? "Disponible",
    rented: t?.vehicleStatus?.rented ?? "En location",
    maintenance: t?.vehicleStatus?.maintenance ?? "En maintenance",
    reserved: t?.vehicleStatus?.reserved ?? "Réservé",
  };
  return map[status] ?? t?.vehicleStatus?.out ?? "Hors service";
}

export function VehicleImage({
  vehicle,
  className,
  sizes,
}: {
  vehicle: PublicVehicle;
  className?: string;
  sizes?: string;
}) {
  // Photo réelle si : URL http(s), route interne (/api/public/vehicles/<id>/image
  // → base64 décodé côté serveur) ou data URL directe.
  const hasPhoto =
    !!vehicle.imageUrl &&
    (vehicle.imageUrl.startsWith("http") ||
      vehicle.imageUrl.startsWith("/") ||
      vehicle.imageUrl.startsWith("data:"));
  return (
    <div className={cn("relative overflow-hidden", className)}>
      {hasPhoto ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={vehicle.imageUrl!}
          alt={`${vehicle.brand} ${vehicle.model}`}
          loading="lazy"
          sizes={sizes}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
      ) : (
        <div className="relative flex h-full w-full items-center justify-center bg-gradient-navy">
          <div className="absolute inset-0 opacity-[0.16] [background-image:radial-gradient(circle_at_20%_20%,#ff2a36_0,transparent_50%),radial-gradient(circle_at_80%_60%,#ff2a36_0,transparent_45%)]" />
          <div className="relative flex flex-col items-center gap-2 text-white/85">
            <Fuel className="h-10 w-10 opacity-40" />
            <span className="font-display text-2xl font-extrabold tracking-wide">
              {vehicle.brand.charAt(0)}
              {vehicle.model.charAt(0)}
            </span>
          </div>
        </div>
      )}
    </div>
  );
}

export function VehicleCard({ vehicle }: { vehicle: PublicVehicle }) {
  const { t } = useI18n();
  const href = `/vehicules/${vehicleSlug(vehicle)}`;
  const bookable = vehicle.status === "available" || vehicle.status === "reserved";

  return (
    <div className="group card-hover flex flex-col overflow-hidden rounded-3xl border border-border bg-card">
      <div className="relative h-52 overflow-hidden">
        <VehicleImage vehicle={vehicle} className="h-full w-full" sizes="(max-width:768px) 100vw, 33vw" />
        <div className="absolute left-3 top-3">
          <Badge tone={statusTone(vehicle.status)}>{statusLabelFrom(vehicle.status, t)}</Badge>
        </div>
        <div className="absolute right-3 top-3 rounded-full bg-black/60 px-3 py-1 text-xs font-medium text-white backdrop-blur">
          {vehicle.category.name}
        </div>
        <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black/60 to-transparent" />
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#ff2a36]/70 to-transparent" />
        <div className="absolute bottom-3 left-3 flex items-center gap-1.5 text-white">
          <span className="font-display text-xl font-extrabold">
            {formatMAD(vehicle.category.basePriceDay)}
          </span>
          <span className="text-xs text-white/70">{t.common.perDay}</span>
        </div>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-start justify-between gap-2">
          <div>
            <h3 className="font-display text-lg font-bold text-navy">
              {vehicle.brand} {vehicle.model}
            </h3>
            <p className="mt-0.5 text-xs text-muted-foreground">
              {vehicle.year} · {vehicle.color || "—"} · {vehicle.plate}
            </p>
          </div>
        </div>

        <div className="mt-4 grid grid-cols-2 gap-2 text-xs text-muted-foreground">
          <div className="flex items-center gap-1.5">
            <Fuel className="h-3.5 w-3.5 text-[#ff2a36]" />
            <span>{FUEL_LABEL[vehicle.fuelType] || vehicle.fuelType}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Settings2 className="h-3.5 w-3.5 text-[#ff2a36]" />
            <span>{TRANS_LABEL[vehicle.transmission] || vehicle.transmission}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Users className="h-3.5 w-3.5 text-[#ff2a36]" />
            <span>{vehicle.seats} {t.vehicleDetail.seats}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <DoorOpen className="h-3.5 w-3.5 text-[#ff2a36]" />
            <span>{vehicle.doors} {t.vehicleDetail.doors}</span>
          </div>
        </div>

        <div className="mt-4 flex items-center justify-between border-t border-border pt-4">
          <span className="text-xs text-muted-foreground">{t.vehicleDetail.mileage} : {formatNumber(vehicle.mileage)} km</span>
          <Link
            href={href}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-navy transition-colors hover:text-[#ff2a36]"
          >
            {bookable ? t.common.reserve : t.common.seeDetails}
            <ArrowRight className="rtl-flip h-4 w-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}
