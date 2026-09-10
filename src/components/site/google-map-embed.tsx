"use client";

const DEFAULT_QUERY = "12 Bd Mohammed V, Casablanca, Maroc";

export function GoogleMapEmbed({ query, className, height = 300 }: { query?: string; className?: string; height?: number }) {
  const address = query || process.env.NEXT_PUBLIC_ADDRESS || DEFAULT_QUERY;
  const embedUrl = `https://www.google.com/maps?q=${encodeURIComponent(address)}&output=embed`;
  const linkUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`;

  return (
    <div className={className}>
      <div
        className="relative overflow-hidden rounded-2xl border border-border bg-black/40 shadow-xl shadow-black/40"
        style={{ height }}
      >
        <iframe
          src={embedUrl}
          title="Google Maps — AHMED-RED-CARS"
          className="h-full w-full"
          style={{ border: 0 }}
          loading="lazy"
          allowFullScreen
          referrerPolicy="no-referrer-when-downgrade"
          aria-label="Google Maps"
        />
      </div>
    </div>
  );
}
