"use client";

import { Target, Eye, Award, ShieldCheck, Users, Car } from "lucide-react";
import { useI18n } from "@/components/site/i18n-provider";
import { PageHeader } from "@/components/site/page-header";
import { SectionHeading } from "@/components/ui/section-heading";

const valueIcons = [Target, Eye, Award];
const stepIcons = [Users, Car, ShieldCheck];

export function AboutClient() {
  const { t } = useI18n();
  return (
    <>
      <PageHeader eyebrow={t.about.eyebrow} title={t.about.title} description={t.about.desc} />

      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow={t.about.sectionEyebrow}
            title={t.about.sectionTitle}
            description={t.about.sectionDesc}
          />
          <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-3">
            {t.about.values.map((v, idx) => {
              const Icon = valueIcons[idx];
              return (
                <div key={idx} className="rounded-3xl border border-border bg-card p-8">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gold-soft text-navy">
                    {Icon && <Icon className="h-6 w-6" />}
                  </div>
                  <h3 className="mt-5 font-display text-lg font-bold text-navy">{v.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{v.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-[#0a0a0e] py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading eyebrow={t.about.stepsEyebrow} title={t.about.stepsTitle} />
          <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-3">
            {t.about.steps.map((s, idx) => {
              const Icon = stepIcons[idx];
              return (
                <div key={idx} className="rounded-3xl border border-border bg-background p-8">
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
    </>
  );
}
