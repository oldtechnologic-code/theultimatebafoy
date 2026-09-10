"use client";

import { useState, useEffect, useMemo } from "react";
import { useRouter } from "next/navigation";
import { formatSlug, cn } from "@/lib/utils";
import { formatMAD } from "@/lib/format";
import { vehicleOptions } from "@/lib/content";
import { useI18n } from "@/components/site/i18n-provider";
import type { PublicVehicle, PricingResult } from "@/lib/types";
import { Button } from "@/components/ui/button";
import { Input, Select, FieldLabel } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";

function optionLabel(id: string, t: any): string {
  const opt = vehicleOptions.find((o) => o.id === id);
  return t?.booking?.optionLabels?.[id] ?? (opt ? opt.label : id);
}

// ---------- Petit utilitaire local (client-safe) ----------
function slug(vehicle: PublicVehicle) {
  return formatSlug(vehicle.brand, vehicle.model);
}

function buildISO(date: string, time: string) {
  return new Date(`${date}T${time}`).toISOString();
}

function addDays(date: Date, n: number): Date {
  const d = new Date(date);
  d.setDate(d.getDate() + n);
  return d;
}

function toDateInput(d: Date): string {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

// ============================================================
// FORMULAIRE RAPIDE — hero (recherche → page réservation)
// ============================================================
export function VehicleSearchForm({ vehicles }: { vehicles: PublicVehicle[] }) {
  const { t } = useI18n();
  const router = useRouter();
  const locations = t.booking.pickupLocations;
  const [vehicleId, setVehicleId] = useState(vehicles[0]?.id || "");
  const [startDate, setStartDate] = useState(toDateInput(new Date()));
  const [endDate, setEndDate] = useState(toDateInput(addDays(new Date(), 2)));
  const [startTime, setStartTime] = useState("09:00");
  const [endTime, setEndTime] = useState("09:00");
  const [pickup, setPickup] = useState(locations[0]);
  const [dropoff, setDropoff] = useState(locations[0]);

  const vehicle = vehicles.find((v) => v.id === vehicleId) || vehicles[0];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!vehicle) return;
    const params = new URLSearchParams({
      start: buildISO(startDate, startTime),
      end: buildISO(endDate, endTime),
      pickup: pickup,
      dropoff: dropoff,
    });
    router.push(`/reservation/${slug(vehicle)}?${params.toString()}`);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-3xl border border-[#ff2a36]/20 bg-black/50 p-4 shadow-2xl shadow-black/40 backdrop-blur-xl sm:p-6"
    >
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
        <div className="lg:col-span-3">
          <FieldLabel className="text-navy">{t.booking.vehicle}</FieldLabel>
          <Select value={vehicleId} onChange={(e) => setVehicleId(e.target.value)}>
            {vehicles.map((v) => (
              <option key={v.id} value={v.id}>
                {v.brand} {v.model} · {v.category.name} · {formatMAD(v.category.basePriceDay)}{t.common.jul}
              </option>
            ))}
          </Select>
        </div>

        <div>
          <FieldLabel>{t.booking.depart}</FieldLabel>
          <Input type="date" value={startDate} min={toDateInput(new Date())} onChange={(e) => setStartDate(e.target.value)} />
        </div>
        <div>
          <FieldLabel>{t.booking.startHour}</FieldLabel>
          <Input type="time" value={startTime} onChange={(e) => setStartTime(e.target.value)} />
        </div>
        <div>
          <FieldLabel>{t.booking.returnDate}</FieldLabel>
          <Input type="date" value={endDate} min={startDate} onChange={(e) => setEndDate(e.target.value)} />
        </div>
        <div>
          <FieldLabel>{t.booking.endHour}</FieldLabel>
          <Input type="time" value={endTime} onChange={(e) => setEndTime(e.target.value)} />
        </div>
        <div>
          <FieldLabel>{t.booking.pickup}</FieldLabel>
          <Select value={pickup} onChange={(e) => setPickup(e.target.value)}>
            {locations.map((l) => (
              <option key={l} value={l}>{l}</option>
            ))}
          </Select>
        </div>
        <div>
          <FieldLabel>{t.booking.dropoff}</FieldLabel>
          <Select value={dropoff} onChange={(e) => setDropoff(e.target.value)}>
            {locations.map((l) => (
              <option key={l} value={l}>{l}</option>
            ))}
          </Select>
        </div>
      </div>

      <Button type="submit" variant="red" size="lg" className="mt-4 w-full">
        {t.common.discoverFleet} & {t.nav.book}
      </Button>
    </form>
  );
}

// ============================================================
// FORMULAIRES COMPLET — page réservation
// ============================================================
export function BookingForm({
  vehicle,
  preset,
}: {
  vehicle: PublicVehicle;
  preset?: { start?: string; end?: string; pickup?: string; dropoff?: string };
}) {
  const { t } = useI18n();
  const router = useRouter();
  const locations = t.booking.pickupLocations;
  const [startDate, setStartDate] = useState(toDateInput(new Date()));
  const [endDate, setEndDate] = useState(toDateInput(addDays(new Date(), 2)));
  const [startTime, setStartTime] = useState("09:00");
  const [endTime, setEndTime] = useState("09:00");
  const [pickup, setPickup] = useState(preset?.pickup || (t.booking.pickupLocations[0] ?? ""));
  const [dropoff, setDropoff] = useState(preset?.dropoff || (t.booking.pickupLocations[0] ?? ""));

  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [cin, setCin] = useState("");
  const [passport, setPassport] = useState("");
  const [license, setLicense] = useState("");
  const [licenseCountry, setLicenseCountry] = useState("Maroc");
  const [nationality, setNationality] = useState("Marocaine");
  const [address, setAddress] = useState("");
  const [city, setCity] = useState("");
  const [options, setOptions] = useState<string[]>([]);
  const [message, setMessage] = useState("");

  const [checking, setChecking] = useState(false);
  const [price, setPrice] = useState<PricingResult | null>(null);
  const [available, setAvailable] = useState<boolean | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Appliquer les paramètres d'URL (pré-remplissage depuis la recherche rapide)
  useEffect(() => {
    if (preset?.start) {
      const d = new Date(preset.start);
      setStartDate(toDateInput(d));
      setStartTime(`${String(d.getHours()).padStart(2, "0")}:${String(d.getMinutes()).padStart(2, "0")}`);
    }
    if (preset?.end) {
      const d = new Date(preset.end);
      setEndDate(toDateInput(d));
      setEndTime(`${String(d.getHours()).padStart(2, "0")}:${String(d.getMinutes()).padStart(2, "0")}`);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [preset?.start, preset?.end, preset?.pickup, preset?.dropoff]);

  const startISO = useMemo(() => buildISO(startDate, startTime), [startDate, startTime]);
  const endISO = useMemo(() => buildISO(endDate, endTime), [endDate, endTime]);
  const datesValid = useMemo(() => endDate > startDate || (endDate === startDate && endTime > startTime), [startDate, endDate, startTime, endTime]);

  useEffect(() => {
    if (!vehicle) return;
    let cancelled = false;
    setChecking(true);
    const opts = options.join(",");
    const timer = setTimeout(async () => {
      try {
        const res = await fetch(
          `/api/public/availability?vehicleId=${vehicle.id}&startDate=${encodeURIComponent(startISO)}&endDate=${encodeURIComponent(endISO)}&options=${encodeURIComponent(opts)}`
        );
        if (res.ok) {
          const data = await res.json();
          if (!cancelled) {
            setPrice(data.pricing);
            setAvailable(data.available);
          }
        }
      } catch {
        if (!cancelled) { setAvailable(null); setPrice(null); }
      } finally {
        if (!cancelled) setChecking(false);
      }
    }, 300);
    return () => { cancelled = true; clearTimeout(timer); };
  }, [vehicle, startISO, endISO, options]);

  const toggleOption = (o: string) => {
    setOptions((prev) => (prev.includes(o) ? prev.filter((x) => x !== o) : [...prev, o]));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    if (!datesValid) {
      setError(t.booking.errorDates);
      return;
    }
    setSubmitting(true);
    try {
      const res = await fetch("/api/public/reservations", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          vehicleId: vehicle.id,
          startDate: startISO,
          endDate: endISO,
          pickupLocation: pickup,
          dropoffLocation: dropoff,
          firstName,
          lastName,
          phone,
          email,
          cin: cin || undefined,
          passportNumber: passport || undefined,
          licenseNumber: license || undefined,
          licenseCountry,
          nationality,
          address,
          city,
          options,
          message,
        }),
      });
      const data = await res.json();
      if (res.ok && data.reservation) {
        router.push(`/reservation/confirme/${data.reservation.reference}`);
      } else if (res.status === 409) {
        setError(data.error || "Ce véhicule n'est pas disponible sur cette période.");
      } else {
        setError(data.error || "Une erreur est survenue. Réessayez.");
      }
    } catch {
      setError("Erreur de connexion. Réessayez.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      {/* Étape 1 : période */}
      <section>
        <StepLabel n={1} title={t.booking.period} />
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <FieldLabel>{t.booking.startDate}</FieldLabel>
            <Input type="date" value={startDate} min={toDateInput(new Date())} onChange={(e) => setStartDate(e.target.value)} />
          </div>
          <div>
            <FieldLabel>{t.booking.startTime}</FieldLabel>
            <Input type="time" value={startTime} onChange={(e) => setStartTime(e.target.value)} />
          </div>
          <div>
            <FieldLabel>{t.booking.endDate}</FieldLabel>
            <Input type="date" value={endDate} min={startDate} onChange={(e) => setEndDate(e.target.value)} />
          </div>
          <div>
            <FieldLabel>{t.booking.endTime}</FieldLabel>
            <Input type="time" value={endTime} onChange={(e) => setEndTime(e.target.value)} />
          </div>
        </div>
        <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <FieldLabel>{t.booking.pickup}</FieldLabel>
            <Select value={pickup} onChange={(e) => setPickup(e.target.value)}>
              {locations.map((l) => <option key={l} value={l}>{l}</option>)}
            </Select>
          </div>
          <div>
            <FieldLabel>{t.booking.dropoff}</FieldLabel>
            <Select value={dropoff} onChange={(e) => setDropoff(e.target.value)}>
              {locations.map((l) => <option key={l} value={l}>{l}</option>)}
            </Select>
          </div>
        </div>

        {/* Résumé tarif */}
        <div className="mt-5 rounded-2xl border border-border bg-muted p-5">
          {checking ? (
            <div className="flex items-center gap-3 text-sm text-muted-foreground">
              <span className="h-4 w-4 animate-spin rounded-full border-2 border-[#ff2a36] border-t-transparent" />
              {t.booking.checkAvail}
            </div>
          ) : available === false ? (
            <div className="flex items-center gap-2 text-sm font-semibold text-red-400">
              <Badge tone="red">{t.booking.unavailable}</Badge> {t.booking.unavailableMsg}
            </div>
          ) : price ? (
            <div className="space-y-2 text-sm">
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                <div><div className="text-muted-foreground">{t.booking.duration}</div><div className="font-semibold">{price.days} {price.days > 1 ? t.booking.days : t.booking.day}</div></div>
                <div><div className="text-muted-foreground">{t.booking.vehicleHT}</div><div className="font-semibold">{formatMAD(price.subtotalHT)}</div></div>
                <div><div className="text-muted-foreground">{t.booking.optionsHT}</div><div className="font-semibold">{formatMAD(price.optionsHT)}</div></div>
                <div><div className="text-muted-foreground">{t.booking.tva}</div><div className="font-semibold">{formatMAD(price.tvaAmount)}</div></div>
              </div>
              {options.length > 0 && (
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {options.map((o) => (
                    <span key={o} className="rounded-full bg-white/10 px-2.5 py-0.5 text-xs text-muted-foreground border border-[#ff2a36]/20">
                      {optionLabel(o, t)}
                    </span>
                  ))}
                </div>
              )}
              <div className="flex items-center justify-between rounded-xl bg-white/5 border border-[#ff2a36]/20 px-4 py-3">
                <span className="font-semibold">{t.booking.totalTTC}</span>
                <span className="font-display text-xl font-extrabold text-[#ff2a36]">{formatMAD(price.totalTTC)}</span>
              </div>
              <div className="text-xs text-muted-foreground">
                {t.booking.estimatedDeposit} : {formatMAD(price.depositAmount)} {t.booking.returned}
              </div>
            </div>
          ) : null}
        </div>
      </section>

      {/* Étape 2 : options */}
      <section>
        <StepLabel n={2} title={t.booking.options} optional />
        <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
          {vehicleOptions.map((o) => (
            <button
              type="button"
              key={o.id}
              onClick={() => toggleOption(o.id)}
              className={cn(
                "flex items-center justify-between rounded-2xl border px-4 py-3 text-left text-sm font-medium transition-colors",
                options.includes(o.id)
                  ? "border-[#ff2a36] bg-[#ff2a36] text-white shadow-lg shadow-[#ff2a36]/30 glow-red"
                  : "border-border bg-card text-muted-foreground hover:border-[#ff2a36]/40"
              )}
            >
              <span>{optionLabel(o.id, t)}</span>
              <span className={cn("text-xs", options.includes(o.id) ? "text-white/70" : "text-muted-foreground")}>
                +{formatMAD(o.pricePerDayHT)}{t.common.jul}
              </span>
            </button>
          ))}
        </div>
      </section>

      {/* Étape 3 : informations client */}
      <section>
        <StepLabel n={3} title={t.booking.yourInfo} />
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <FieldLabel>{t.booking.firstName}</FieldLabel>
            <Input value={firstName} onChange={(e) => setFirstName(e.target.value)} required placeholder="Youssef" />
          </div>
          <div>
            <FieldLabel>{t.booking.lastName}</FieldLabel>
            <Input value={lastName} onChange={(e) => setLastName(e.target.value)} required placeholder="El Amrani" />
          </div>
          <div>
            <FieldLabel>{t.booking.phone}</FieldLabel>
            <Input value={phone} onChange={(e) => setPhone(e.target.value)} required placeholder="+212 6 61 23 45 67" />
          </div>
          <div>
            <FieldLabel>{t.booking.email}</FieldLabel>
            <Input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="vous@email.com" />
          </div>
          <div>
            <FieldLabel>{t.booking.cin}</FieldLabel>
            <Input value={cin} onChange={(e) => setCin(e.target.value)} placeholder={t.booking.cinPh} />
          </div>
          <div>
            <FieldLabel>{t.booking.passport}</FieldLabel>
            <Input value={passport} onChange={(e) => setPassport(e.target.value)} placeholder={t.booking.passportPh} />
          </div>
          <div>
            <FieldLabel>{t.booking.license}</FieldLabel>
            <Input value={license} onChange={(e) => setLicense(e.target.value)} placeholder={t.booking.licensePh} />
          </div>
          <div>
            <FieldLabel>{t.booking.licenseCountry}</FieldLabel>
            <Input value={licenseCountry} onChange={(e) => setLicenseCountry(e.target.value)} />
          </div>
          <div>
            <FieldLabel>{t.booking.nationality}</FieldLabel>
            <Input value={nationality} onChange={(e) => setNationality(e.target.value)} />
          </div>
          <div>
            <FieldLabel>{t.booking.city}</FieldLabel>
            <Input value={city} onChange={(e) => setCity(e.target.value)} placeholder={t.booking.cityPh} />
          </div>
          <div className="sm:col-span-2">
            <FieldLabel>{t.booking.address}</FieldLabel>
            <Input value={address} onChange={(e) => setAddress(e.target.value)} placeholder={t.booking.addressPh} />
          </div>
          <div className="sm:col-span-2">
            <FieldLabel>{t.booking.message}</FieldLabel>
            <Input value={message} onChange={(e) => setMessage(e.target.value)} placeholder={t.booking.messagePh} />
          </div>
        </div>
      </section>

      {error && (
        <div className="rounded-2xl border border-[#ff2a36]/30 bg-[#ff2a36]/10 p-4 text-sm font-medium text-[#ff5a63]">
          {error}
        </div>
      )}

      <Button
        type="submit"
        variant="red"
        size="lg"
        disabled={submitting || available === false}
        className="w-full"
      >
        {submitting ? t.booking.sending : available === false ? t.booking.unavailable : t.booking.confirm}
      </Button>
      {available === false && (
        <p className="text-center text-sm text-muted-foreground">{t.booking.unavailableMsg}</p>
      )}
    </form>
  );
}

function StepLabel({ n, title, optional }: { n: number; title: string; optional?: boolean }) {
  const { t } = useI18n();
  return (
    <div className="mb-4 flex items-center gap-3">
      <span className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-navy font-display text-sm font-bold text-white">
        {n}
      </span>
      <div>
        <h3 className="font-display text-lg font-bold text-navy">{title}</h3>
        {optional && <p className="text-xs text-muted-foreground">{t.booking.optional}</p>}
      </div>
    </div>
  );
}
