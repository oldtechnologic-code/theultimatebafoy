"use client";

import { useState, useMemo } from "react";
import { Filter, X } from "lucide-react";
import { formatMAD } from "@/lib/format";
import { useI18n } from "@/components/site/i18n-provider";
import type { PublicVehicle, VehicleCategory } from "@/lib/types";
import { VehicleCard } from "@/components/site/vehicle-card";
import { Select, Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

const TRANSMISSIONS = ["", "manuelle", "automatique"];
const FUELS = ["", "essence", "diesel", "hybride", "électrique"];
const SORTS = [
  { value: "default", labelKey: "defaultSort" as const },
  { value: "price_asc", labelKey: "priceAsc" as const },
  { value: "price_desc", labelKey: "priceDesc" as const },
  { value: "year_desc", labelKey: "newest" as const },
  { value: "year_asc", labelKey: "oldest" as const },
] as const;

export function FleetExplorer({ vehicles, categories }: { vehicles: PublicVehicle[]; categories: VehicleCategory[] }) {
  const { t } = useI18n();
  const [category, setCategory] = useState("");
  const [transmission, setTransmission] = useState("");
  const [fuel, setFuel] = useState("");
  const [seats, setSeats] = useState(0);
  const [maxPrice, setMaxPrice] = useState(0);
  const [sort, setSort] = useState("default");
  const [showFilters, setShowFilters] = useState(false);

  const filtered = useMemo(() => {
    let list = [...vehicles];
    if (category) list = list.filter((v) => v.category.name === category);
    if (transmission) list = list.filter((v) => v.transmission === transmission);
    if (fuel) list = list.filter((v) => v.fuelType === fuel);
    if (seats > 0) list = list.filter((v) => v.seats >= seats);
    if (maxPrice > 0) list = list.filter((v) => v.category.basePriceDay <= maxPrice);
    if (sort === "price_asc") list.sort((a, b) => a.category.basePriceDay - b.category.basePriceDay);
    else if (sort === "price_desc") list.sort((a, b) => b.category.basePriceDay - a.category.basePriceDay);
    else if (sort === "year_desc") list.sort((a, b) => b.year - a.year);
    else if (sort === "year_asc") list.sort((a, b) => a.year - b.year);
    return list;
  }, [vehicles, category, transmission, fuel, seats, maxPrice, sort]);

  const hasFilters = category || transmission || fuel || seats > 0 || maxPrice > 0;

  const reset = () => {
    setCategory("");
    setTransmission("");
    setFuel("");
    setSeats(0);
    setMaxPrice(0);
    setSort("default");
  };

  return (
    <div>
      {/* Barre de filtres */}
      <div className="rounded-3xl border border-border bg-card p-5">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Filter className="h-5 w-5 text-[#ff2a36]" />
            <span className="font-display font-bold text-navy">{t.fleet.filters}</span>
            {hasFilters && (
              <button onClick={reset} className="ml-2 text-xs font-medium text-muted-foreground underline hover:text-navy">
                {t.fleet.reset}
              </button>
            )}
          </div>
          <button
            className="lg:hidden"
            onClick={() => setShowFilters((v) => !v)}
            aria-label={t.fleet.filters}
          >
            {showFilters ? <X className="h-5 w-5" /> : <Filter className="h-5 w-5" />}
          </button>
        </div>

        <div className={cn("mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5", !showFilters && "hidden lg:grid")}>
          <div>
            <label className="mb-1 block text-xs font-semibold text-muted-foreground">{t.fleet.category}</label>
            <Select value={category} onChange={(e) => setCategory(e.target.value)}>
              <option value="">{t.fleet.all}</option>
              {categories.map((c) => (
                <option key={c.id} value={c.name}>{c.name}</option>
              ))}
            </Select>
          </div>
          <div>
            <label className="mb-1 block text-xs font-semibold text-muted-foreground">{t.fleet.transmission}</label>
            <Select value={transmission} onChange={(e) => setTransmission(e.target.value)}>
              <option value="">{t.fleet.allTrans}</option>
              {TRANSMISSIONS.filter(Boolean).map((tr) => (
                <option key={tr} value={tr}>{tr === "manuelle" ? t.fleet.manual : t.fleet.automatic}</option>
              ))}
            </Select>
          </div>
          <div>
            <label className="mb-1 block text-xs font-semibold text-muted-foreground">{t.fleet.fuel}</label>
            <Select value={fuel} onChange={(e) => setFuel(e.target.value)}>
              <option value="">{t.fleet.allFuel}</option>
              {FUELS.filter(Boolean).map((f) => (
                <option key={f} value={f}>{f.charAt(0).toUpperCase() + f.slice(1)}</option>
              ))}
            </Select>
          </div>
          <div>
            <label className="mb-1 block text-xs font-semibold text-muted-foreground">{t.fleet.seats}</label>
            <Select value={seats} onChange={(e) => setSeats(Number(e.target.value))}>
              <option value={0}>{t.fleet.allSeats}</option>
              {[2, 4, 5, 7].map((s) => <option key={s} value={s}>{s} {t.vehicleDetail.seats}</option>)}
            </Select>
          </div>
          <div>
            <label className="mb-1 block text-xs font-semibold text-muted-foreground">{t.fleet.maxPrice}</label>
            <Input type="number" value={maxPrice || ""} placeholder="MAD" onChange={(e) => setMaxPrice(Number(e.target.value))} />
          </div>
        </div>
      </div>

      {/* Résultats */}
      <div className="mt-6 flex items-center justify-between">
        <p className="text-sm text-muted-foreground">
          {filtered.length} {t.fleet.results}
        </p>
        <div className="flex items-center gap-2 text-sm">
          <span className="text-muted-foreground">{t.fleet.sort} :</span>
          <Select value={sort} onChange={(e) => setSort(e.target.value)} className="w-auto">
            {SORTS.map((s) => (
              <option key={s.value} value={s.value}>{t.fleet[s.labelKey]}</option>
            ))}
          </Select>
        </div>
      </div>

      {filtered.length > 0 ? (
        <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((v) => (
            <VehicleCard key={v.id} vehicle={v} />
          ))}
        </div>
      ) : (
        <div className="mt-12 rounded-3xl border border-dashed border-border bg-card p-16 text-center">
          <p className="font-display text-lg font-bold text-navy">{t.fleet.noResult}</p>
          <p className="mt-2 text-sm text-muted-foreground">{t.fleet.noResultDesc}</p>
          <button onClick={reset} className="mt-6 text-sm font-semibold text-[#ff2a36] underline">
            {t.fleet.reset}
          </button>
        </div>
      )}
    </div>
  );
}
