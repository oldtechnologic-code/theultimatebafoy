"use client";

import Link from "next/link";
import { CheckCircle2, Calendar, MapPin, Car, Euro, Clock, Phone } from "lucide-react";
import { useI18n } from "@/components/site/i18n-provider";
import { formatMAD, formatDateShort } from "@/lib/format";
import { vehicleOptions } from "@/lib/content";
import { Button } from "@/components/ui/button";
import type { PublicReservation } from "@/lib/types";

export function ConfirmationClient({ reservation, reference }: { reservation: PublicReservation | null; reference: string }) {
  const { t } = useI18n();
  const selected = parseSelectedOptions(reservation?.options ?? null, t);

  return (
    <section className="bg-hero">
      <div className="mx-auto max-w-3xl px-4 pb-24 pt-36 sm:px-6 lg:px-8">
        <div className="rounded-[2rem] border border-[#ff2a36]/20 bg-[#0b0b0f] p-8 shadow-2xl shadow-black/50 backdrop-blur sm:p-12">
          <div className="flex flex-col items-center text-center">
            <div className="flex h-20 w-20 items-center justify-center rounded-full bg-emerald-500/15 border border-emerald-500/30 shadow-[0_0_30px_-6px_rgba(16,185,129,0.5)]">
              <CheckCircle2 className="h-11 w-11 text-emerald-400" />
            </div>
            <h1 className="mt-6 font-display text-3xl font-extrabold text-white">{t.confirmation.title}</h1>
            <p className="mt-3 max-w-md text-muted-foreground">
              {t.confirmation.lead}
            </p>
            <div className="mt-5 rounded-2xl border border-border bg-background px-6 py-3 font-mono text-lg font-bold text-[#ff2a36]">
              {reference}
            </div>
          </div>

          {reservation ? (
            <div className="mt-10 space-y-5">
              <h2 className="font-display text-lg font-bold text-white">{t.confirmation.summary}</h2>

              <div className="rounded-2xl border border-border p-5">
                <div className="flex items-center gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-navy text-white">
                    <Car className="h-6 w-6" />
                  </div>
                  <div>
                    <div className="font-display font-bold text-white">
                      {reservation.vehicle ? `${reservation.vehicle.brand} ${reservation.vehicle.model}` : t.confirmation.vehicle}
                    </div>
                    <div className="text-xs text-muted-foreground">
                      {reservation.vehicle ? `${reservation.vehicle.category.name} · ${reservation.vehicle.year}` : ""}
                    </div>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <Fact icon={Calendar} label={t.confirmation.depart} value={`${formatDateShort(reservation.startDate)}`} />
                <Fact icon={Clock} label={t.confirmation.retour} value={`${formatDateShort(reservation.endDate)}`} />
                <Fact icon={MapPin} label={t.confirmation.pickup} value={reservation.pickupLocation || "—"} />
                <Fact icon={MapPin} label={t.confirmation.dropoff} value={reservation.dropoffLocation || "—"} />
                <Fact icon={Car} label={t.confirmation.duration} value={`${reservation.days} ${reservation.days > 1 ? t.booking.days : t.booking.day}`} />
                <Fact icon={Euro} label={t.confirmation.totalTTC} value={formatMAD(reservation.totalTTC)} />
              </div>

              <PricingDetail reservation={reservation} selected={selected} t={t} />

              <div className="rounded-2xl border border-border bg-background p-5 text-sm text-muted-foreground">
                <p className="flex items-center gap-2">
                  <Phone className="h-4 w-4 text-[#ff2a36]" />
                  {t.confirmation.question} <span className="font-semibold text-white" dir="ltr">+212 661 412759</span>
                </p>
              </div>
            </div>
          ) : (
            <p className="mt-8 text-center text-sm text-muted-foreground">
              {t.confirmation.detailsUnavailable}
            </p>
          )}

          <div className="mt-10 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
            <Link href="/vehicules">
              <Button variant="secondary" className="w-full sm:w-auto">{t.confirmation.viewFleet}</Button>
            </Link>
            <Link href="/">
              <Button variant="red" className="w-full sm:w-auto">{t.confirmation.backHome}</Button>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

function Fact({ icon: Icon, label, value }: { icon: typeof Car; label: string; value: string }) {
  return (
    <div className="flex items-center gap-3 rounded-2xl border border-border p-4">
      <Icon className="h-5 w-5 shrink-0 text-[#ff2a36]" />
      <div>
        <div className="text-xs text-muted-foreground">{label}</div>
        <div className="text-sm font-semibold text-white">{value}</div>
      </div>
    </div>
  );
}

function parseSelectedOptions(optionsRaw: string | null, t: any): { id: string; label: string; totalHT: number }[] {
  if (!optionsRaw) return [];
  try {
    const parsed = JSON.parse(optionsRaw);
    if (parsed?.options && Array.isArray(parsed.options)) {
      return parsed.options.map((o: any) => ({
        id: o.id,
        label: o.label,
        totalHT: o.totalHT ?? 0,
      }));
    }
    if (Array.isArray(parsed.ids)) {
      return parsed.ids
        .map((id: string) => {
          const opt = vehicleOptions.find((o) => o.id === id);
          const label = t?.booking?.optionLabels?.[id] ?? opt?.label ?? id;
          return opt ? { id, label, totalHT: 0 } : null;
        })
        .filter(Boolean) as { id: string; label: string; totalHT: number }[];
    }
  } catch {
    /* ignore */
  }
  return [];
}

function PricingDetail({ reservation, selected, t }: { reservation: any; selected: { id: string; label: string; totalHT: number }[]; t: any }) {
  const optionsHT = (() => {
    try {
      const parsed = JSON.parse(reservation.options || "{}");
      return typeof parsed.optionsHT === "number" ? parsed.optionsHT : 0;
    } catch {
      return 0;
    }
  })();
  const vehicleHT = reservation.subtotalHT - optionsHT;

  return (
    <div className="rounded-2xl border border-border bg-background p-5 text-sm">
      <div className="flex justify-between py-1">
        <span className="text-muted-foreground">{t.confirmation.vehicle} ({reservation.days} {t.booking.day})</span>
        <span className="font-semibold text-white">{formatMAD(vehicleHT)}</span>
      </div>
      {selected.length > 0 && (
        <>
          {selected.map((o) => (
            <div key={o.id} className="flex justify-between py-1">
              <span className="text-muted-foreground">{o.label}</span>
              <span className="font-medium text-white">{formatMAD(o.totalHT)}</span>
            </div>
          ))}
          <div className="flex justify-between py-1 border-t border-border/60">
            <span className="text-muted-foreground">{t.confirmation.optionsHT}</span>
            <span className="font-medium text-white">{formatMAD(optionsHT)}</span>
          </div>
        </>
      )}
      <div className="flex justify-between py-1">
        <span className="text-muted-foreground">{t.confirmation.tva}</span>
        <span className="font-medium text-white">{formatMAD(reservation.tvaAmount)}</span>
      </div>
      <div className="flex justify-between py-2 border-t border-border">
        <span className="font-semibold text-white">{t.confirmation.totalTTC}</span>
        <span className="font-display text-lg font-extrabold text-[#ff2a36]">{formatMAD(reservation.totalTTC)}</span>
      </div>
    </div>
  );
}
