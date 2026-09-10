"use client";

import Link from "next/link";
import { Fuel, Settings2, Users, DoorOpen, Calendar, ShieldCheck, Check } from "lucide-react";
import { useI18n } from "@/components/site/i18n-provider";
import { vehicleSlug } from "@/lib/utils";
import { formatMAD, formatNumber } from "@/lib/format";
import { VehicleImage } from "@/components/site/vehicle-card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import type { PublicVehicle } from "@/lib/types";

const FUEL: Record<string, string> = { essence: "Essence", diesel: "Diesel", hybride: "Hybride", électrique: "Électrique" };
const TRANS: Record<string, string> = { manuelle: "Manuelle", automatique: "Automatique" };

export function VehicleDetailClient({ vehicle }: { vehicle: PublicVehicle }) {
  const { t } = useI18n();
  const slug = vehicleSlug(vehicle);

  const specs = [
    { label: t.vehicleDetail.fuel, value: FUEL[vehicle.fuelType] || vehicle.fuelType, icon: Fuel },
    { label: t.vehicleDetail.transmission, value: TRANS[vehicle.transmission] || vehicle.transmission, icon: Settings2 },
    { label: t.vehicleDetail.seats, value: `${vehicle.seats}`, icon: Users },
    { label: t.vehicleDetail.doors, value: `${vehicle.doors}`, icon: DoorOpen },
    { label: t.vehicleDetail.year, value: `${vehicle.year}`, icon: Calendar },
    { label: t.vehicleDetail.mileage, value: `${formatNumber(vehicle.mileage)} km`, icon: Calendar },
  ];

  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-[1.4fr_1fr]">
        {/* Galerie */}
        <div>
          <div className="overflow-hidden rounded-3xl border border-border">
            <VehicleImage vehicle={vehicle} className="aspect-[16/10] w-full" />
          </div>
          <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3">
            {[1, 2, 3].map((i) => (
              <div key={i} className="overflow-hidden rounded-2xl border border-border">
                <VehicleImage vehicle={vehicle} className="aspect-[16/11] w-full" />
              </div>
            ))}
          </div>

          {vehicle.description && (
            <div className="mt-8 rounded-3xl border border-border bg-card p-7">
              <h3 className="font-display text-lg font-bold text-navy">{t.vehicleDetail.about}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{vehicle.description}</p>
            </div>
          )}

          <div className="mt-8 rounded-3xl border border-border bg-card p-7">
            <h3 className="font-display text-lg font-bold text-navy">{t.vehicleDetail.equip}</h3>
            <div className="mt-4 grid grid-cols-2 gap-3 text-sm text-muted-foreground sm:grid-cols-3">
              {t.vehicleDetail.equipList.map((f) => (
                <span key={f} className="flex items-center gap-2">
                  <Check className="h-4 w-4 text-emerald-500" /> {f}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Infos + réservation */}
        <div className="lg:sticky lg:top-28 lg:self-start">
          <div className="rounded-3xl border border-border bg-card p-7">
            <div className="flex items-start justify-between gap-3">
              <div>
                <h2 className="font-display text-2xl font-extrabold text-navy">{vehicle.brand} {vehicle.model}</h2>
                <p className="mt-1 text-sm text-muted-foreground">{vehicle.year} · {vehicle.color || "—"} · {vehicle.plate}</p>
              </div>
              <Badge tone={vehicle.status === "available" ? "green" : vehicle.status === "rented" ? "blue" : vehicle.status === "maintenance" ? "amber" : "red"}>
                {t.vehicleStatus[vehicle.status as keyof typeof t.vehicleStatus] ?? t.vehicleStatus.out}
              </Badge>
            </div>

            <div className="mt-5 grid grid-cols-2 gap-3">
              {specs.map((s) => (
                <div key={s.label} className="flex items-center gap-3 rounded-2xl border border-border bg-background p-3">
                  <s.icon className="h-5 w-5 text-[#ff2a36]" />
                  <div>
                    <div className="text-xs text-muted-foreground">{s.label}</div>
                    <div className="text-sm font-semibold text-navy">{s.value}</div>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-6 rounded-2xl border border-[#ff2a36]/20 bg-background p-5">
              <div className="flex items-end justify-between">
                <div>
                  <div className="text-xs text-muted-foreground">{t.vehicleDetail.tarif}</div>
                  <div className="font-display text-3xl font-extrabold text-[#ff2a36] neon-red">{formatMAD(vehicle.category.basePriceDay)}</div>
                  <div className="text-xs text-muted-foreground">{t.vehicleDetail.perDayHT}</div>
                </div>
                <div className="text-right text-xs text-muted-foreground">
                  <div>{t.vehicleDetail.days3to6}</div>
                  <div className="font-semibold text-navy">{vehicle.category.price3to6Days ? formatMAD(vehicle.category.price3to6Days) : "—"} {t.common.jul}</div>
                  <div className="mt-1">{t.vehicleDetail.days7}</div>
                  <div className="font-semibold text-navy">{vehicle.category.price7plusDays ? formatMAD(vehicle.category.price7plusDays) : "—"} {t.common.jul}</div>
                </div>
              </div>
            </div>

            <Link href={`/reservation/${slug}`} className="mt-6 block">
              <Button variant="red" size="lg" className="w-full">{t.vehicleDetail.bookThis}</Button>
            </Link>
          </div>

          <div className="mt-6 rounded-3xl border border-border bg-card p-7">
            <h3 className="flex items-center gap-2 font-display text-lg font-bold text-navy">
              <ShieldCheck className="h-5 w-5 text-[#ff2a36]" /> {t.vehicleDetail.terms}
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-muted-foreground">
              {t.vehicleDetail.termsList.map((item, idx) => (
                <li key={idx} className="flex gap-2"><Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" /> {item}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
