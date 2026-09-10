"use client";

import Link from "next/link";
import { ArrowRight, ChevronDown, Star, PhoneCall } from "lucide-react";
import { advantages, services, bookingProcess } from "@/lib/content";
import { VehicleSearchForm } from "@/components/site/booking-form";
import { SectionHeading } from "@/components/ui/section-heading";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { useI18n } from "@/components/site/i18n-provider";
import { VehicleCard } from "@/components/site/vehicle-card";
import type { PublicVehicle } from "@/lib/types";

// ===================== FLEET PREVIEW (populaires) =====================
export function FleetPreview({ vehicles }: { vehicles: PublicVehicle[] }) {
  const { t } = useI18n();
  const popular = vehicles.filter((v) => ["available", "reserved"].includes(v.status)).slice(0, 3);
  return (
    <section className="py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <SectionHeading
            align="left"
            eyebrow={t.advantages.eyebrow}
            title={t.common.fleetPreviewTitle}
            description={t.common.fleetPreviewDesc}
          />
          <Link href="/vehicules" className="mb-2 inline-flex shrink-0 items-center gap-2 text-sm font-semibold text-navy transition-colors hover:text-[#ff2a36]">
            {t.nav.fleet} <ArrowRight className="rtl-flip h-4 w-4" />
          </Link>
        </div>
        {popular.length > 0 ? (
          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {popular.map((v) => (
              <VehicleCard key={v.id} vehicle={v} />
            ))}
          </div>
        ) : (
          <p className="mt-12 text-center text-muted-foreground">{t.common.noVehicle}</p>
        )}
      </div>
    </section>
  );
}

// ===================== HERO =====================
export function Hero({ vehicles }: { vehicles: PublicVehicle[] }) {
  const { t } = useI18n();
  return (
    <section className="relative overflow-hidden bg-hero">
      {/* Image supercar en fond — plein cadre, opacité légère pour rester bien visible */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/hero-gtr-home.jpg"
        alt="Supercar GTR premium AHMED-RED-CARS à coucher de soleil"
        className="absolute inset-0 h-full w-full object-cover object-[50%_45%]"
        fetchPriority="high"
      />
      {/* Voiles très légers — lisibilité du texte sans masquer l'image */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#050506]/60 via-[#050506]/25 to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#050506]/70 via-transparent to-[#050506]/15" />

      {/* Halos néon (légers) */}
      <div className="absolute inset-0 opacity-25 [background-image:radial-gradient(circle_at_72%_55%,rgba(255,42,54,0.25),transparent_45%),radial-gradient(circle_at_90%_20%,rgba(255,42,54,0.15),transparent_40%)]" />
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#ff2a36]/70 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-[#ff2a36]/40 to-transparent" />

      <div className="relative mx-auto max-w-7xl px-4 pb-24 pt-36 sm:px-6 lg:px-8 lg:pt-44">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2">
          <div>
            <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-gold backdrop-blur">
              <span className="h-1.5 w-1.5 rounded-full bg-gold" />
              {t.hero.badge}
            </p>
            <h1 className="text-balance font-display text-4xl font-extrabold leading-tight text-white sm:text-5xl lg:text-[3.4rem]">
              {t.hero.title1}
              <span className="text-gradient-gold neon-red">{t.hero.title2}</span>
              {t.hero.title3}
              <span className="text-gradient-gold neon-red">{t.hero.title4}</span>
            </h1>
            <p className="mt-5 max-w-lg text-lg leading-relaxed text-white/70">
              {t.hero.subtitle}
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link href="/vehicules">
                <Button size="lg" variant="red">{t.common.discoverFleet}</Button>
              </Link>
              <a href="tel:+212661412759" className="inline-flex items-center gap-2 text-white/80 transition-colors hover:text-white">
                <PhoneCall className="h-5 w-5 text-gold" /> <span dir="ltr">+212 661 412759</span>
              </a>
            </div>
          </div>

          <div>
            <VehicleSearchForm vehicles={vehicles} />
          </div>
        </div>
      </div>
    </section>
  );
}

// ===================== STATS =====================
export function StatsBar() {
  const { t } = useI18n();
  const stats = [
    { value: "14+", label: t.stats.vehicles },
    { value: "6", label: t.stats.categories },
    { value: "20%", label: t.stats.tva },
    { value: "7j/7", label: t.stats.support },
  ];
  return (
    <div className="relative z-10 mx-auto -mt-12 max-w-5xl px-4 sm:px-6 lg:px-8">
      <div className="grid grid-cols-2 gap-6 rounded-3xl border border-border bg-card p-8 shadow-xl shadow-black/40 backdrop-blur sm:grid-cols-4">
        {stats.map((s) => (
          <div key={s.label} className="text-center">
            <div className="font-display text-3xl font-extrabold text-navy">{s.value}</div>
            <div className="mt-1 text-sm text-muted-foreground">{s.label}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ===================== ADVANTAGES =====================
export function AdvantagesSection() {
  const { t } = useI18n();
  return (
    <section className="py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow={t.advantages.eyebrow}
          title={t.advantages.title}
          description={t.advantages.desc}
        />
        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {t.advantages.items.map((a, idx) => {
            const Icon = advantages[idx]?.icon;
            return (
              <div key={idx} className="card-hover rounded-3xl border border-border bg-card p-7">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gold-soft text-navy">
                  {Icon && <Icon className="h-6 w-6" />}
                </div>
                <h3 className="mt-5 font-display text-lg font-bold text-navy">{a.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{a.desc}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

// ===================== SERVICES =====================
export function ServicesSection() {
  const { t } = useI18n();
  return (
    <section className="bg-[#0a0a0e] py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow={t.services.eyebrow}
          title={t.services.title}
          description={t.services.desc}
        />
        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {t.services.items.map((s, idx) => {
            const Icon = services[idx]?.icon;
            return (
              <div key={idx} className="rounded-3xl border border-border bg-background p-7 transition-colors hover:border-[#ff2a36]/50">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-navy text-white">
                  {Icon && <Icon className="h-6 w-6" />}
                </div>
                <h3 className="mt-5 font-display text-lg font-bold text-navy">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{s.desc}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

// ===================== PROCESS =====================
export function ProcessSection() {
  const { t } = useI18n();
  return (
    <section className="py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow={t.process.eyebrow}
          title={t.process.title}
          description={t.process.desc}
        />
        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {t.process.steps.map((p, i) => (
            <div key={i} className="relative rounded-3xl border border-border bg-card p-7">
              <span className="font-display text-5xl font-extrabold text-[#ff2a36]/30">{bookingProcess[i]?.step}</span>
              <h3 className="mt-3 font-display text-lg font-bold text-navy">{p.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{p.desc}</p>
              {i < t.process.steps.length - 1 && (
                <span className="absolute right-0 top-1/2 hidden -translate-y-1/2 text-[#ff2a36] lg:block">→</span>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ===================== TESTIMONIALS =====================
export function TestimonialsSection() {
  const { t } = useI18n();
  return (
    <section className="bg-[#0a0a0e] py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow={t.testimonials.eyebrow}
          title={t.testimonials.title}
          description={t.testimonials.desc}
        />
        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-3">
          {t.testimonials.items.map((tm, idx) => (
            <div key={idx} className="card-hover rounded-3xl border border-border bg-background p-8">
              <div className="flex gap-1">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-amber-400 text-amber-400" />
                ))}
              </div>
              <p className="mt-4 text-sm leading-relaxed text-muted-foreground">“{tm.quote}”</p>
              <div className="mt-6 flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-gradient-navy font-display font-bold text-white">
                  {tm.name.split(" ").map((w) => w[0]).join("")}
                </div>
                <div>
                  <div className="text-sm font-semibold text-navy">{tm.name}</div>
                  <div className="text-xs text-muted-foreground">{tm.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ===================== FAQ =====================
export function FaqSection() {
  const { t } = useI18n();
  return (
    <section className="py-24">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow={t.faq.eyebrow}
          title={t.faq.title}
          description={t.faq.desc}
        />
        <div className="mt-12 space-y-4">
          {t.faq.items.map((f, idx) => (
            <details key={idx} className="group rounded-2xl border border-border bg-card p-5">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold text-navy">
                {f.q}
                <ChevronDown className="h-5 w-5 shrink-0 text-muted-foreground transition-transform group-open:rotate-180" />
              </summary>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

// ===================== FINAL CTA =====================
export function FinalCta() {
  const { t } = useI18n();
  return (
    <section className="px-4 pb-24 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl overflow-hidden rounded-[2.5rem] bg-hero px-8 py-16 text-center sm:px-16">
        <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-gold">{t.finalCta.eyebrow}</p>
        <h2 className="text-balance font-display text-3xl font-extrabold text-white sm:text-4xl">
          {t.finalCta.title}
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-white/70">
          {t.finalCta.desc}
        </p>
        <Link href="/vehicules" className="mt-8 inline-block">
          <Button size="lg" variant="red">{t.finalCta.cta}</Button>
        </Link>
      </div>
    </section>
  );
}

// ===================== CONTACT =====================
export function ContactSection() {
  const { t } = useI18n();
  return (
    <section className="bg-[#0a0a0e] py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow={t.contact.eyebrow}
          title={t.contact.title}
          description={t.contact.desc}
        />
        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-2">
          <div className="rounded-3xl border border-border bg-background p-8">
            <h3 className="font-display text-lg font-bold text-navy">{t.contact.coordinates}</h3>
            <div className="mt-6 space-y-5 text-sm">
              <p className="flex items-start gap-3"><span className="font-semibold text-navy">{t.contact.address} :</span> 12 Bd Mohammed V, Casablanca</p>
              <p className="flex items-center gap-3"><span className="font-semibold text-navy">{t.contact.phone} :</span> <span dir="ltr">+212 661 412759</span></p>
              <p className="flex items-center gap-3"><span className="font-semibold text-navy">{t.contact.email} :</span> contact@ahmed-red-cars.ma</p>
              <p className="flex items-center gap-3"><span className="font-semibold text-navy">{t.contact.hours} :</span> 8h – 20h</p>
            </div>
            <Link href="/contact" className="mt-8 inline-block">
              <Button variant="secondary">{t.contact.send}</Button>
            </Link>
          </div>
          <div className="rounded-3xl border border-border bg-gradient-navy p-8 text-white">
            <h3 className="font-display text-lg font-bold">{t.contact.deliveryTitle}</h3>
            <p className="mt-3 text-sm leading-relaxed text-white/70">
              {t.contact.deliveryDesc}
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              {t.contact.zones.map((l) => (
                <span key={l} className="rounded-full bg-white/10 px-3 py-1 text-xs">{l}</span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
