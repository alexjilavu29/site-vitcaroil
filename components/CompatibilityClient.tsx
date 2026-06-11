"use client";

import { useState } from "react";
import Link from "next/link";
import { compatEntries } from "@/lib/compatibility";
import { products } from "@/lib/products";
import { site, whatsappLink } from "@/lib/site";
import type { Dictionary, Locale } from "@/lib/i18n";

interface CompatibilityClientProps {
  locale: Locale;
  dict: Dictionary["compatibility"];
  catalogDict: Pick<Dictionary["catalog"], "askForIt" | "codeLabel">;
}

export default function CompatibilityClient({ locale, dict, catalogDict }: CompatibilityClientProps) {
  const [selectedId, setSelectedId] = useState<string>("");
  const entry = compatEntries.find((e) => e.id === selectedId);
  const matched = entry ? products.filter((p) => entry.productIds.includes(p.id)) : [];

  return (
    <div className="grid gap-8 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
      {/* ——— Selector ——— */}
      <div>
        <label className="block">
          <span className="kicker text-petrol-500">{dict.selectMake}</span>
          <select
            value={selectedId}
            onChange={(e) => setSelectedId(e.target.value)}
            className="mt-2 w-full rounded-lg border border-petrol-200 bg-white px-4 py-3.5 text-base text-petrol-950 focus:border-gold-500 focus:outline-none focus:ring-2 focus:ring-gold-400/40"
          >
            <option value="">—</option>
            {compatEntries.map((e) => (
              <option key={e.id} value={e.id}>
                {e.make[locale]}
              </option>
            ))}
          </select>
        </label>

        <ul className="mt-6 hidden flex-wrap gap-2 lg:flex">
          {compatEntries.map((e) => (
            <li key={e.id}>
              <button
                type="button"
                onClick={() => setSelectedId(e.id)}
                className={`rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors ${
                  selectedId === e.id
                    ? "border-gold-500 bg-gold-100 text-gold-800"
                    : "border-petrol-200 text-petrol-600 hover:border-gold-400 hover:text-gold-700"
                }`}
              >
                {e.make[locale]}
              </button>
            </li>
          ))}
        </ul>

        <div className="mt-8 rounded-xl bg-petrol-900 bg-flow p-6 text-white">
          <h2 className="font-display text-lg font-bold">{dict.ctaTitle}</h2>
          <p className="mt-2 text-sm leading-relaxed text-petrol-100/80">{dict.ctaText}</p>
          <div className="mt-4 flex flex-wrap gap-3">
            <a
              href={site.phoneHref}
              className="rounded-md bg-gold-500 px-4 py-2.5 text-sm font-semibold text-petrol-950 hover:bg-gold-400"
            >
              {site.phone}
            </a>
            <a
              href={whatsappLink(dict.ctaTitle)}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-md border border-petrol-300/40 px-4 py-2.5 text-sm font-semibold text-white hover:border-gold-400 hover:text-gold-300"
            >
              WhatsApp
            </a>
          </div>
        </div>
      </div>

      {/* ——— Rezultat ——— */}
      <div>
        {!entry ? (
          <div className="flex h-full min-h-64 items-center justify-center rounded-xl border border-dashed border-petrol-200 p-10 text-center">
            <p className="max-w-sm text-petrol-500">{dict.emptyState}</p>
          </div>
        ) : (
          <div className="rounded-xl border border-petrol-100 bg-white p-7 shadow-sm">
            <p className="kicker text-gold-600">{dict.recommendationFor}</p>
            <h2 className="font-display mt-1 text-2xl font-bold text-petrol-950">{entry.make[locale]}</h2>

            <dl className="mt-6 grid gap-5 sm:grid-cols-2">
              <div className="rounded-lg bg-petrol-950 p-5 text-white">
                <dt className="kicker text-gold-400">{dict.viscosity}</dt>
                <dd className="font-display mt-2 text-2xl font-bold">{entry.viscosity}</dd>
              </div>
              <div className="rounded-lg bg-petrol-50 p-5">
                <dt className="kicker text-petrol-500">{dict.specs}</dt>
                <dd className="mt-2 space-y-1 text-sm font-medium text-petrol-900">
                  {entry.specs.map((s) => (
                    <p key={s}>{s}</p>
                  ))}
                </dd>
              </div>
            </dl>

            <p className="mt-5 rounded-lg border-l-2 border-gold-500 bg-gold-50/70 p-4 text-sm leading-relaxed text-petrol-800">
              <span className="kicker block text-gold-700">{dict.note}</span>
              <span className="mt-1.5 block">{entry.note[locale]}</span>
            </p>

            <h3 className="kicker mt-8 text-petrol-500">{dict.matchingProducts}</h3>
            <ul className="mt-3 divide-y divide-petrol-100 border-y border-petrol-100">
              {matched.map((p) => (
                <li key={p.id} className="flex flex-wrap items-center justify-between gap-3 py-3.5">
                  <div>
                    <p className="kicker !text-[0.6rem] text-gold-600">{p.brand}</p>
                    <p className="font-display font-bold text-petrol-950">{p.name}</p>
                    <p className="font-mono text-xs text-petrol-500">
                      {catalogDict.codeLabel}: {p.code}
                    </p>
                  </div>
                  <a
                    href={whatsappLink(`${catalogDict.askForIt}: ${p.name} (${p.code})`)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-md bg-petrol-900 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-petrol-700"
                  >
                    {catalogDict.askForIt}
                  </a>
                </li>
              ))}
            </ul>
            <p className="mt-4 text-xs leading-relaxed text-petrol-500">{dict.disclaimer}</p>
            <Link
              href={`/${locale}/produse`}
              className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-petrol-700 hover:text-gold-600"
            >
              →&nbsp;{dict.matchingProducts}
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
