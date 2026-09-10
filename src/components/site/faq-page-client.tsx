"use client";

import { ChevronDown } from "lucide-react";
import { useI18n } from "@/components/site/i18n-provider";
import { PageHeader } from "@/components/site/page-header";

export function FaqPageClient() {
  const { t } = useI18n();
  return (
    <>
      <PageHeader eyebrow={t.faqPage.eyebrow} title={t.faqPage.title} description={t.faqPage.desc} />
      <div className="mx-auto max-w-3xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="space-y-4">
          {t.faq.items.map((f, idx) => (
            <details key={idx} className="group rounded-2xl border border-border bg-card p-6">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold text-navy">
                {f.q}
                <ChevronDown className="rtl-flip h-5 w-5 shrink-0 text-muted-foreground transition-transform group-open:rotate-180" />
              </summary>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </>
  );
}
