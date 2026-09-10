"use client";

import { useI18n } from "@/components/site/i18n-provider";
import { PageHeader } from "@/components/site/page-header";

export function ConditionsClient() {
  const { t } = useI18n();
  return (
    <>
      <PageHeader eyebrow={t.conditions.eyebrow} title={t.conditions.title} description={t.conditions.desc} />
      <div className="mx-auto max-w-4xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="space-y-6">
          {t.conditions.sections.map((s, idx) => (
            <div key={idx} className="rounded-3xl border border-border bg-card p-7">
              <h2 className="font-display text-lg font-bold text-navy">{s.title}</h2>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{s.body}</p>
            </div>
          ))}
        </div>
        <p className="mt-10 text-sm text-muted-foreground">{t.conditions.updated}</p>
      </div>
    </>
  );
}

export function PrivacyClient() {
  const { t } = useI18n();
  return (
    <>
      <PageHeader eyebrow={t.privacy.eyebrow} title={t.privacy.title} description={t.privacy.desc} />
      <div className="mx-auto max-w-4xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="space-y-6">
          {t.privacy.sections.map((s, idx) => (
            <div key={idx} className="rounded-3xl border border-border bg-card p-7">
              <h2 className="font-display text-lg font-bold text-navy">{s.title}</h2>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{s.body}</p>
            </div>
          ))}
        </div>
        <p className="mt-10 text-sm text-muted-foreground">{t.privacy.updated}</p>
      </div>
    </>
  );
}
