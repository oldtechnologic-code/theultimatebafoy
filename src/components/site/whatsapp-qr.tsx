"use client";

import { QRCodeSVG } from "qrcode.react";
import { useI18n } from "@/components/site/i18n-provider";

const PHONE = process.env.NEXT_PUBLIC_WHATSAPP || "+212661412759";

export function WhatsAppQr({ size = 116, className }: { size?: number; className?: string }) {
  const { t } = useI18n();
  const number = PHONE.replace(/[^0-9]/g, "");
  const href = `https://wa.me/${number}`;

  return (
    <div className={className}>
      <div className="inline-block rounded-2xl bg-white p-3 shadow-xl shadow-black/40 ring-1 ring-white/20">
        <QRCodeSVG value={href} size={size} bgColor="#ffffff" fgColor="#060608" level="M" />
      </div>
      <p className="mt-3 text-sm leading-relaxed text-white/70">{t.contact.whatsappScan}</p>
    </div>
  );
}
