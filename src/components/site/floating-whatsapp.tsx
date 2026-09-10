"use client";

import { useI18n } from "@/components/site/i18n-provider";

const PHONE = process.env.NEXT_PUBLIC_WHATSAPP || "+212661412759";

export function FloatingWhatsApp({ phone }: { phone?: string }) {
  const { t } = useI18n();
  const number = (phone || PHONE).replace(/[^0-9]/g, "");
  const href = `https://wa.me/${number}?text=${encodeURIComponent(t.common.whatsappMsg)}`;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={t.common.a11yWhatsapp}
      className="fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-[#25D366] to-[#128C7E] text-white shadow-xl shadow-black/40 ring-2 ring-white/10 transition-transform hover:scale-110"
    >
      <svg viewBox="0 0 32 32" className="h-7 w-7 fill-current" aria-hidden="true">
        <path d="M16.04 3C9.32 3 3.84 8.48 3.84 15.2c0 2.16.57 4.26 1.65 6.12L4 28l6.86-1.44c1.8.99 3.83 1.52 5.9 1.53h.01c6.72 0 12.2-5.48 12.2-12.2C29 8.48 22.76 3 16.04 3zm0 22.35h-.01c-1.83 0-3.62-.49-5.18-1.42l-.37-.22-4.07 1.07 1.09-3.97-.24-.39a10.1 10.1 0 0 1-1.55-5.42c0-5.59 4.55-10.14 10.15-10.14 2.71 0 5.25 1.06 7.17 2.98a10.07 10.07 0 0 1 2.97 7.18c0 5.59-4.55 10.33-10.14 10.33zm5.56-7.58c-.31-.16-1.83-.9-2.11-1.01-.28-.11-.49-.16-.69.16-.2.31-.79 1.01-.97 1.22-.18.2-.36.23-.67.08-.31-.16-1.3-.48-2.48-1.53-.92-.82-1.54-1.83-1.72-2.14-.18-.31-.02-.48.14-.63.14-.14.31-.36.46-.54.15-.18.2-.31.31-.52.1-.2.05-.38-.03-.54-.08-.16-.69-1.67-.95-2.29-.25-.6-.51-.52-.69-.53h-.59c-.2 0-.53.08-.81.38-.28.31-1.06 1.04-1.06 2.54s1.09 2.94 1.24 3.15c.15.2 2.14 3.27 5.19 4.59.72.31 1.29.5 1.73.64.73.23 1.39.2 1.91.12.58-.09 1.83-.75 2.09-1.48.26-.72.26-1.35.18-1.48-.08-.12-.28-.2-.59-.36z" />
      </svg>
    </a>
  );
}
