"use client";

import { useI18n } from "@/components/site/i18n-provider";
import { cn } from "@/lib/utils";

export function LangSwitcher({ className }: { className?: string }) {
  const { locale, setLocale, t } = useI18n();

  return (
    <div
      className={cn(
        "inline-flex items-center rounded-full border border-[#ff2a36]/25 bg-black/30 p-0.5 backdrop-blur",
        className
      )}
      role="group"
      aria-label={t.common.a11yLangue}
    >
      <button
        type="button"
        onClick={() => setLocale("fr")}
        className={cn(
          "rounded-full px-3 py-1 text-xs font-semibold transition-colors",
          locale === "fr" ? "bg-[#ff2a36] text-white shadow-lg shadow-[#ff2a36]/30" : "text-white/60 hover:text-white"
        )}
      >
        FR
      </button>
      <button
        type="button"
        onClick={() => setLocale("ar")}
        className={cn(
          "rounded-full px-3 py-1 text-xs font-semibold transition-colors",
          locale === "ar" ? "bg-[#ff2a36] text-white shadow-lg shadow-[#ff2a36]/30" : "text-white/60 hover:text-white"
        )}
      >
        عربية
      </button>
    </div>
  );
}
