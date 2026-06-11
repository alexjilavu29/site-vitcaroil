import Link from "next/link";
import Logo from "./Logo";
import { site } from "@/lib/site";
import type { Dictionary, Locale } from "@/lib/i18n";

interface FooterProps {
  locale: Locale;
  dict: Dictionary;
}

export default function Footer({ locale, dict }: FooterProps) {
  const f = dict.footer;
  const year = new Date().getFullYear();

  const navLinks = [
    { href: `/${locale}/produse`, label: dict.nav.products },
    { href: `/${locale}/compatibilitate`, label: dict.nav.compatibility },
    { href: `/${locale}/servicii`, label: dict.nav.services },
    { href: `/${locale}/despre-noi`, label: dict.nav.about },
    { href: `/${locale}/blog`, label: dict.nav.blog },
    { href: `/${locale}/contact`, label: dict.nav.contact },
  ];

  return (
    <footer className="bg-petrol-950 bg-grid-dark text-petrol-100">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div className="max-w-xs">
            <Logo variant="dark" />
            <p className="mt-4 text-sm leading-relaxed text-petrol-200/80">{f.description}</p>
            <a
              href={site.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-center gap-2 text-sm text-gold-300 transition-colors hover:text-gold-200"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-4 w-4">
                <rect x="3" y="3" width="18" height="18" rx="5" />
                <circle cx="12" cy="12" r="4" />
                <circle cx="17.2" cy="6.8" r="0.6" fill="currentColor" stroke="none" />
              </svg>
              Instagram
            </a>
          </div>

          <div>
            <h3 className="kicker text-gold-400">{f.navTitle}</h3>
            <ul className="mt-4 space-y-2.5">
              {navLinks.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="text-sm text-petrol-100/85 transition-colors hover:text-gold-300">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="kicker text-gold-400">{f.contactTitle}</h3>
            <ul className="mt-4 space-y-2.5 text-sm text-petrol-100/85">
              <li>
                <a href={site.phoneHref} className="transition-colors hover:text-gold-300">
                  {site.phone}
                </a>
              </li>
              <li>
                <a href={`mailto:${site.email}`} className="transition-colors hover:text-gold-300">
                  {site.email}
                </a>
              </li>
              <li>{dict.contact.hqLabel}: {site.headquarters}</li>
              <li>{dict.contact.wpLabel}: {site.workpoint}</li>
              <li>
                {dict.contact.scheduleLabel}: {site.scheduleDays[locale]}, {site.schedule}
              </li>
            </ul>
          </div>

          <div>
            <h3 className="kicker text-gold-400">{f.legalTitle}</h3>
            <ul className="mt-4 space-y-2.5 text-sm text-petrol-100/85">
              <li>
                <Link href={`/${locale}/termeni-si-conditii`} className="transition-colors hover:text-gold-300">
                  {f.terms}
                </Link>
              </li>
              <li>
                <Link href={`/${locale}/politica-de-confidentialitate`} className="transition-colors hover:text-gold-300">
                  {f.privacy}
                </Link>
              </li>
              <li>
                <a
                  href="https://anpc.ro/ce-este-sal/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-gold-300"
                >
                  {f.anpcSal}
                </a>
              </li>
              <li>
                <a
                  href="https://anpc.ro"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-gold-300"
                >
                  {f.anpc}
                </a>
              </li>
            </ul>
            <p className="mt-5 text-xs leading-relaxed text-petrol-300/70">
              {f.companyData}: {site.legalName} · CUI {site.cui} · {site.regCom}
            </p>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-petrol-800 pt-6 text-xs text-petrol-300/70 sm:flex-row">
          <p>
            © {year} {site.legalName} {f.rights}
          </p>
          <p className="kicker !text-[0.62rem] text-petrol-400/60">est. {site.foundedYear}</p>
        </div>
      </div>
    </footer>
  );
}
