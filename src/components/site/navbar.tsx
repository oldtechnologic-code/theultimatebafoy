"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect, useMemo } from "react";
import { Menu, X, Phone } from "lucide-react";
import { cn } from "@/lib/utils";
import { useI18n } from "@/components/site/i18n-provider";
import { LangSwitcher } from "@/components/site/lang-switcher";
import type { Agency } from "@/lib/types";

const PHONE = process.env.NEXT_PUBLIC_CONTACT_PHONE || "+212 661 412759";

export function Navbar({ agency }: { agency?: Agency }) {
  const { t } = useI18n();
  const phone = agency?.phone || PHONE;
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const NAV_LINKS = useMemo(
    () => [
      { href: "/", label: t.nav.home },
      { href: "/vehicules", label: t.nav.fleet },
      { href: "/services", label: t.nav.services },
      { href: "/a-propos", label: t.nav.about },
      { href: "/contact", label: t.nav.contact },
    ],
    [t]
  );

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-300",
        scrolled ? "bg-black/75 backdrop-blur-xl border-b border-border shadow-lg shadow-black/40" : "bg-transparent"
      )}
    >
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-2.5">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/arc-logo.png" alt="AHMED-RED-CARS" className="h-12 w-12 rounded-xl object-cover shadow-lg shadow-black/40" />
          <div className="flex flex-col leading-none">
            <span
              className={cn(
                "font-display text-lg font-extrabold tracking-tight",
                scrolled ? "text-navy" : "text-white"
              )}
            >
              AHMED-RED-CARS
            </span>
            <span
              className={cn(
                "text-[10px] font-medium uppercase tracking-[0.2em]",
                scrolled ? "text-muted-foreground" : "text-white/60"
              )}
            >
              {t.common.locationPremium}
            </span>
          </div>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden items-center gap-1 lg:flex">
          {NAV_LINKS.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className={cn(
                "rounded-full px-4 py-2 text-sm font-medium transition-colors",
                isActive(l.href)
                  ? scrolled
                    ? "text-navy"
                    : "text-white"
                  : scrolled
                    ? "text-muted-foreground hover:text-navy"
                    : "text-white/70 hover:text-white"
              )}
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <LangSwitcher />
          <a
            href={`tel:${phone}`}
            className="flex items-center gap-2 text-sm font-semibold text-muted-foreground transition-colors hover:text-navy"
            dir="ltr"
          >
            <Phone className="h-4 w-4" />
            {phone}
          </a>
          <Link
            href="/vehicules"
            className="inline-flex h-9 items-center justify-center gap-2 rounded-full bg-gradient-red px-5 text-sm font-semibold text-white shadow-lg shadow-red-600/20 transition-all hover:opacity-95"
          >
            {t.nav.book}
          </Link>
        </div>

        {/* Mobile toggle */}
        <button
          className={cn(
            "rounded-lg p-2 lg:hidden",
            scrolled ? "text-navy" : "text-white"
          )}
          onClick={() => setOpen((v) => !v)}
          aria-label={t.common.a11yMenu}
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="border-t border-border bg-[#0a0a0d] shadow-xl lg:hidden">
          <div className="border-b border-border px-4 py-3">
            <LangSwitcher />
          </div>
          <nav className="flex flex-col gap-1 p-4">
            {NAV_LINKS.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className={cn(
                  "rounded-xl px-4 py-3 text-base font-medium transition-colors",
                  isActive(l.href) ? "bg-muted text-navy" : "text-muted-foreground hover:bg-muted"
                )}
              >
                {l.label}
              </Link>
            ))}
            <Link
              href="/vehicules"
              className="mt-2 inline-flex h-14 w-full items-center justify-center rounded-full bg-gradient-red text-base font-semibold text-white transition-all hover:opacity-95"
            >
              {t.nav.book}
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
