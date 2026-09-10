"use client";

import { createContext, useContext, useEffect, useState, useMemo, useCallback } from "react";
import { dictionaries, type Locale, type Dictionary } from "@/lib/messages";

const COOKIE = "arc_lang";

interface I18nContextValue {
  locale: Locale;
  dir: "ltr" | "rtl";
  t: Dictionary;
  setLocale: (l: Locale) => void;
  toggle: () => void;
}

const I18nContext = createContext<I18nContextValue | null>(null);

function readCookie(l: string | null): Locale {
  return l === "ar" ? "ar" : "fr";
}

export function I18nProvider({ children }: { children: React.ReactNode }) {
  // À l'hydratation, initialise en français (identique au SSR) pour éviter tout
  // mismatch React. La langue mémorisée est ensuite lue depuis le cookie au montage.
  const [locale, setLocaleState] = useState<Locale>("fr");

  // Restaure la langue mémorisée (cookie) une fois monté côté client.
  useEffect(() => {
    const stored = readCookie(document.cookie.match(new RegExp(`${COOKIE}=([^;]+)`))?.[1] ?? null);
    setLocaleState(stored);
  }, []);

  // Applique dir/lang sur <html> + persiste le cookie
  useEffect(() => {
    const dir = locale === "ar" ? "rtl" : "ltr";
    document.documentElement.lang = locale;
    document.documentElement.dir = dir;
    document.cookie = `${COOKIE}=${locale}; path=/; max-age=31536000; SameSite=Lax`;
  }, [locale]);

  const setLocale = useCallback((l: Locale) => setLocaleState(l), []);
  const toggle = useCallback(
    () => setLocaleState((p) => (p === "fr" ? "ar" : "fr")),
    []
  );

  const value = useMemo<I18nContextValue>(
    () => ({
      locale,
      dir: locale === "ar" ? "rtl" : "ltr",
      t: dictionaries[locale],
      setLocale,
      toggle,
    }),
    [locale, setLocale, toggle]
  );

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n(): I18nContextValue {
  const ctx = useContext(I18nContext);
  if (!ctx) throw new Error("useI18n must be used within I18nProvider");
  return ctx;
}
