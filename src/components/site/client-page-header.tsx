"use client";

import { useI18n } from "@/components/site/i18n-provider";

type Page = "fleet" | "booking" | "detail" | "contact" | "about" | "services" | "faq";

export function ClientPageHeader({
  page,
  title,
  description,
  eyebrow,
}: {
  page: Page;
  title?: string;
  description?: string;
  eyebrow?: string;
}) {
  const { t } = useI18n();
  let e = eyebrow ?? "";
  let ti = title ?? "";
  let de = description ?? "";
  if (page === "fleet") {
    e = t.fleet.eyebrow;
    ti = t.fleet.title;
    de = t.fleet.desc;
  } else if (page === "booking") {
    e = t.booking.eyebrow;
    ti = t.booking.title;
    de = t.booking.subt;
  } else if (page === "detail") {
    e = t.vehicleDetail.vehicleOf;
    ti = title ?? "";
    de = description ?? "";
  } else if (page === "contact") {
    e = t.contact.eyebrow;
    ti = t.contact.title;
    de = t.contact.desc;
  } else if (page === "faq") {
    e = t.faq.eyebrow;
    ti = t.faq.title;
    de = t.faq.desc;
  }

  return (
    <section className="bg-hero">
      <div className="mx-auto max-w-7xl px-4 pb-16 pt-36 sm:px-6 lg:px-8">
        <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-gold">{e}</p>
        <h1 className="text-balance font-display text-4xl font-extrabold text-white sm:text-5xl">{ti}</h1>
        {de && <p className="mt-4 max-w-xl text-lg text-white/70">{de}</p>}
      </div>
    </section>
  );
}
