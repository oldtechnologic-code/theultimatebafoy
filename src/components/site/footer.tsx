"use client";

import Link from "next/link";
import { MapPin, Phone, Mail, Clock } from "lucide-react";
import { useI18n } from "@/components/site/i18n-provider";
import { WhatsAppQr } from "@/components/site/whatsapp-qr";
import type { Agency } from "@/lib/types";

const SITE_NAME = "AHMED-RED-CARS";
const PHONE = process.env.NEXT_PUBLIC_CONTACT_PHONE || "+212 661 412759";
const EMAIL = process.env.NEXT_PUBLIC_CONTACT_EMAIL || "contact@ahmed-red-cars.ma";
const ADDRESS = process.env.NEXT_PUBLIC_ADDRESS || "12 Bd Mohammed V, Casablanca";

export function Footer({ agency }: { agency?: Agency | null }) {
  const { t } = useI18n();
  const phone = agency?.phone || PHONE;
  const email = agency?.email || EMAIL;
  const address = agency ? `${agency.address}, ${agency.city}` : ADDRESS;
  const name = agency?.name || SITE_NAME;

  const vehicleLinks = t.common.categories.map((c) => ({ href: "/vehicules", label: c }));

  const companyLinks = [
    { href: "/a-propos", label: t.nav.about },
    { href: "/services", label: t.nav.services },
    { href: "/contact", label: t.nav.contact },
    { href: "/conditions", label: t.common.cgv },
    { href: "/confidentialite", label: t.common.privacy },
  ];

  return (
    <footer className="border-t border-[#ff2a36]/20 bg-gradient-navy text-white">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        {/* Top */}
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <div className="flex items-center gap-2.5">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/arc-logo.png" alt="AHMED-RED-CARS" className="h-12 w-12 rounded-xl object-cover shadow-lg shadow-black/40" />
              <div className="flex flex-col">
                <span className="font-display text-lg font-extrabold tracking-tight">{name}</span>
                <span className="text-[10px] uppercase tracking-[0.2em] text-white/50">{t.common.locationPremium}</span>
              </div>
            </div>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-white/60">
              {t.hero.subtitle}
            </p>
            <div className="mt-5 max-w-xs">
              <p className="text-xs font-semibold uppercase tracking-wider text-white/80">{t.contact.whatsappQr}</p>
              <WhatsAppQr size={96} className="mt-3" />
            </div>
          </div>

          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-white/80">{t.nav.fleet}</h4>
            <ul className="mt-4 space-y-2.5">
              {vehicleLinks.map((l, i) => (
                <li key={i}>
                  <Link href={l.href} className="text-sm text-white/60 transition-colors hover:text-white">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-white/80">{t.common.company}</h4>
            <ul className="mt-4 space-y-2.5">
              {companyLinks.map((l, i) => (
                <li key={i}>
                  <Link href={l.href} className="text-sm text-white/60 transition-colors hover:text-white">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-white/80">{t.contact.coordinates}</h4>
            <ul className="mt-4 space-y-3 text-sm text-white/60">
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                <span>{address}</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-4 w-4 shrink-0 text-gold" />
                <a href={`tel:${phone}`} className="transition-colors hover:text-white" dir="ltr">{phone}</a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-4 w-4 shrink-0 text-gold" />
                <a href={`mailto:${email}`} className="transition-colors hover:text-white">{email}</a>
              </li>
              <li className="flex items-center gap-3">
                <Clock className="h-4 w-4 shrink-0 text-gold" />
                <span>8h – 20h</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 sm:flex-row">
          <p className="text-xs text-white/40">
            © {new Date().getFullYear()} {name}. {t.common.allRights}
          </p>
          <div className="flex items-center gap-6 text-xs text-white/40">
            <Link href="/conditions" className="transition-colors hover:text-white">{t.common.cgv}</Link>
            <Link href="/confidentialite" className="transition-colors hover:text-white">{t.common.privacy}</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
