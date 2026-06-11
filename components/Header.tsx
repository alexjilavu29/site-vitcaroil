"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Logo from "./Logo";
import { site } from "@/lib/site";
import type { Dictionary, Locale } from "@/lib/i18n";

interface HeaderProps {
  locale: Locale;
  dict: Pick<Dictionary, "nav" | "cta">;
}

export default function Header({ locale, dict }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  const links = [
    { href: `/${locale}`, label: dict.nav.home },
    { href: `/${locale}/produse`, label: dict.nav.products },
    { href: `/${locale}/compatibilitate`, label: dict.nav.compatibility },
    { href: `/${locale}/servicii`, label: dict.nav.services },
    { href: `/${locale}/despre-noi`, label: dict.nav.about },
    { href: `/${locale}/blog`, label: dict.nav.blog },
    { href: `/${locale}/contact`, label: dict.nav.contact },
  ];

  const otherLocale: Locale = locale === "ro" ? "en" : "ro";
  const switchedPath = pathname.replace(new RegExp(`^/${locale}(?=/|$)`), `/${otherLocale}`);

  const isActive = (href: string) =>
    href === `/${locale}` ? pathname === href : pathname.startsWith(href);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled || menuOpen
          ? "bg-petrol-950/95 shadow-lg shadow-petrol-950/30 backdrop-blur-md"
          : "bg-gradient-to-b from-petrol-950/80 to-transparent"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:h-[72px] lg:px-8">
        <Link href={`/${locale}`} aria-label="VITCAROIL" className="shrink-0">
          <Logo variant="dark" />
        </Link>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Main">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className={`rounded-md px-3 py-2 text-sm font-medium transition-colors ${
                isActive(l.href)
                  ? "text-gold-300"
                  : "text-petrol-100/85 hover:text-white"
              }`}
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2.5">
          <Link
            href={switchedPath}
            hrefLang={otherLocale}
            className="kicker rounded-md border border-petrol-400/40 px-2.5 py-1.5 text-petrol-100/90 transition-colors hover:border-gold-400 hover:text-gold-300"
            aria-label={otherLocale === "en" ? "Switch to English" : "Comută la română"}
          >
            {otherLocale.toUpperCase()}
          </Link>
          <a
            href={site.phoneHref}
            className="hidden items-center gap-2 rounded-md bg-gold-500 px-4 py-2 text-sm font-semibold text-petrol-950 transition-colors hover:bg-gold-400 sm:inline-flex"
          >
            <PhoneIcon className="h-4 w-4" />
            {dict.cta.callNow}
          </a>
          <button
            type="button"
            onClick={() => setMenuOpen((v) => !v)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-md text-petrol-100 hover:text-gold-300 lg:hidden"
            aria-expanded={menuOpen}
            aria-label="Meniu"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-6 w-6">
              {menuOpen ? (
                <path strokeLinecap="round" d="M6 6l12 12M18 6L6 18" />
              ) : (
                <path strokeLinecap="round" d="M4 7h16M4 12h16M4 17h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav
          className="border-t border-petrol-800 bg-petrol-950/98 px-4 pb-6 pt-2 lg:hidden"
          aria-label="Mobile"
        >
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className={`block rounded-md px-3 py-3 text-base font-medium ${
                isActive(l.href) ? "text-gold-300" : "text-petrol-100/90 hover:text-white"
              }`}
            >
              {l.label}
            </Link>
          ))}
          <a
            href={site.phoneHref}
            className="mt-3 inline-flex w-full items-center justify-center gap-2 rounded-md bg-gold-500 px-4 py-3 text-sm font-semibold text-petrol-950"
          >
            <PhoneIcon className="h-4 w-4" />
            {dict.cta.callNow} · {site.phone}
          </a>
        </nav>
      )}
    </header>
  );
}

function PhoneIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={className}>
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M2.5 5.5C2.5 4.4 3.4 3.5 4.5 3.5h2.6c.5 0 .9.3 1 .8l1 3.4c.1.4 0 .8-.3 1.1L7.4 10.2a13 13 0 0 0 6.4 6.4l1.4-1.4c.3-.3.7-.4 1.1-.3l3.4 1c.5.1.8.5.8 1v2.6c0 1.1-.9 2-2 2A16.5 16.5 0 0 1 2.5 5.5Z"
      />
    </svg>
  );
}
