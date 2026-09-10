"use client";

import { MapPin, Phone, Mail, Clock, ExternalLink } from "lucide-react";
import { useI18n } from "@/components/site/i18n-provider";
import { ContactForm } from "@/components/site/contact-form";
import { WhatsAppQr } from "@/components/site/whatsapp-qr";
import { GoogleMapEmbed } from "@/components/site/google-map-embed";
import type { Agency } from "@/lib/types";

const DEFAULT_ADDRESS = "12 Bd Mohammed V";
const DEFAULT_CITY = "Casablanca";

function getAddress(agency?: Agency | null): string {
  const addr = agency?.address?.trim() || DEFAULT_ADDRESS;
  const city = agency?.city?.trim() || DEFAULT_CITY;
  return `${addr}, ${city}, Maroc`;
}

export function ContactPageClient({ agency }: { agency?: Agency | null }) {
  const { t } = useI18n();
  const address = getAddress(agency);
  const mapsQuery = address;
  return (
    <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-2">
        <div className="rounded-3xl border border-border bg-card p-8">
          <h2 className="font-display text-xl font-bold text-white">{t.contact.sectionTitle}</h2>
          <p className="mb-6 mt-2 text-sm text-muted-foreground">{t.contact.message}</p>
          <ContactForm />
        </div>

        <div className="space-y-6">
          <div className="rounded-3xl border border-border bg-gradient-navy p-8 text-white">
            <h2 className="font-display text-xl font-bold">{t.contact.coordinates}</h2>
            <div className="mt-6 space-y-5 text-sm">
              <p className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-gold" />
                <span>{address}</span>
              </p>
              <p className="flex items-center gap-3">
                <Phone className="h-5 w-5 shrink-0 text-gold" />
                <a href="tel:+212661412759" className="hover:text-white" dir="ltr">+212 661 412759</a>
              </p>
              <p className="flex items-center gap-3">
                <Mail className="h-5 w-5 shrink-0 text-gold" />
                <a href="mailto:contact@ahmed-red-cars.ma" className="hover:text-white">contact@ahmed-red-cars.ma</a>
              </p>
              <p className="flex items-center gap-3">
                <Clock className="h-5 w-5 shrink-0 text-gold" />
                <span>8h – 20h</span>
              </p>
            </div>
          </div>

          <div className="rounded-3xl border border-border bg-gradient-navy p-8 text-white">
            <div className="flex items-center justify-between">
              <h3 className="font-display text-lg font-bold">{t.contact.mapTitle}</h3>
              <a
                href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(mapsQuery)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-white/70 transition-colors hover:text-white"
              >
                {t.contact.openInMaps}
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
            <div className="mt-4">
              <GoogleMapEmbed query={mapsQuery} height={240} />
            </div>
          </div>

          <div className="rounded-3xl border border-border bg-card p-8">
            <h3 className="font-display text-lg font-bold text-white">{t.contact.deliveryTitle}</h3>
            <div className="mt-4 flex flex-wrap gap-2">
              {t.contact.zones.map((l) => (
                <span key={l} className="rounded-full bg-muted px-3 py-1 text-xs font-medium text-muted-foreground">{l}</span>
              ))}
            </div>
          </div>

          <div className="rounded-3xl border border-border bg-gradient-navy p-8 text-white">
            <h3 className="font-display text-lg font-bold">{t.contact.whatsappQr}</h3>
            <div className="mt-4 flex items-center gap-5">
              <WhatsAppQr />
              <div className="text-sm text-white/70">
                <a
                  href={`https://wa.me/212661412759`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-1 inline-flex items-center gap-2 rounded-full bg-[#25D366] px-4 py-2 text-sm font-semibold text-black transition-transform hover:scale-105"
                >
                  +212 661 412759
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
