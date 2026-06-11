"use client";

import { useMemo, useState, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import CategoryIcon from "./CategoryIcon";
import { categories, products, brands, type CategoryId, type Product } from "@/lib/products";
import { site, whatsappLink } from "@/lib/site";
import type { Dictionary, Locale } from "@/lib/i18n";

interface CatalogClientProps {
  locale: Locale;
  dict: Dictionary["catalog"];
}

const MAX_COMPARE = 3;

export default function CatalogClient({ locale, dict }: CatalogClientProps) {
  const searchParams = useSearchParams();
  const initialCategory = searchParams.get("categorie") as CategoryId | null;

  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<CategoryId | "all">(
    initialCategory && categories.some((c) => c.id === initialCategory) ? initialCategory : "all"
  );
  const [brand, setBrand] = useState<string>("all");
  const [viscosity, setViscosity] = useState<string>("all");
  const [compareIds, setCompareIds] = useState<string[]>([]);
  const [compareOpen, setCompareOpen] = useState(false);

  // blochează scroll-ul paginii cât timp comparația este deschisă
  useEffect(() => {
    document.body.style.overflow = compareOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [compareOpen]);

  const viscosities = useMemo(() => {
    const set = new Set<string>();
    for (const p of products) if (p.viscosity) set.add(p.viscosity);
    return [...set].sort();
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return products.filter((p) => {
      if (category !== "all" && p.category !== category) return false;
      if (brand !== "all" && p.brand !== brand) return false;
      if (viscosity !== "all" && p.viscosity !== viscosity) return false;
      if (!q) return true;
      const haystack = [
        p.name,
        p.code,
        p.brand,
        p.viscosity ?? "",
        ...p.specs,
        ...p.tags,
        p.desc[locale],
      ]
        .join(" ")
        .toLowerCase();
      return q.split(/\s+/).every((term) => haystack.includes(term));
    });
  }, [query, category, brand, viscosity, locale]);

  const compared = products.filter((p) => compareIds.includes(p.id));

  const toggleCompare = (id: string) => {
    setCompareIds((ids) =>
      ids.includes(id) ? ids.filter((x) => x !== id) : ids.length >= MAX_COMPARE ? ids : [...ids, id]
    );
  };

  const resetFilters = () => {
    setQuery("");
    setCategory("all");
    setBrand("all");
    setViscosity("all");
  };

  const selectClass =
    "rounded-md border border-petrol-200 bg-white px-3 py-2.5 text-sm text-petrol-900 focus:border-gold-500 focus:outline-none focus:ring-2 focus:ring-gold-400/40";

  return (
    <div>
      {/* ——— Căutare & filtre ——— */}
      <div className="rounded-xl border border-petrol-100 bg-petrol-50/60 p-5 sm:p-6">
        <div className="relative">
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-petrol-400"
            aria-hidden="true"
          >
            <circle cx="11" cy="11" r="7" />
            <path strokeLinecap="round" d="m20 20-3.5-3.5" />
          </svg>
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={dict.searchPlaceholder}
            className="w-full rounded-lg border border-petrol-200 bg-white py-3.5 pl-12 pr-4 text-base text-petrol-950 placeholder:text-petrol-400 focus:border-gold-500 focus:outline-none focus:ring-2 focus:ring-gold-400/40"
            aria-label={dict.searchPlaceholder}
          />
        </div>

        <div className="mt-4 grid gap-3 sm:grid-cols-3">
          <label className="flex flex-col gap-1.5">
            <span className="kicker text-petrol-500">{dict.filterCategory}</span>
            <select value={category} onChange={(e) => setCategory(e.target.value as CategoryId | "all")} className={selectClass}>
              <option value="all">{dict.all}</option>
              {categories.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.label[locale]}
                </option>
              ))}
            </select>
          </label>
          <label className="flex flex-col gap-1.5">
            <span className="kicker text-petrol-500">{dict.filterBrand}</span>
            <select value={brand} onChange={(e) => setBrand(e.target.value)} className={selectClass}>
              <option value="all">{dict.all}</option>
              {brands.map((b) => (
                <option key={b} value={b}>
                  {b}
                </option>
              ))}
            </select>
          </label>
          <label className="flex flex-col gap-1.5">
            <span className="kicker text-petrol-500">{dict.filterViscosity}</span>
            <select value={viscosity} onChange={(e) => setViscosity(e.target.value)} className={selectClass}>
              <option value="all">{dict.all}</option>
              {viscosities.map((v) => (
                <option key={v} value={v}>
                  {v}
                </option>
              ))}
            </select>
          </label>
        </div>

        <div className="mt-4 flex items-center justify-between gap-4">
          <p className="text-sm text-petrol-600">
            <strong className="font-display text-petrol-900">{filtered.length}</strong> {dict.results}
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="text-sm font-medium text-petrol-500 underline-offset-4 hover:text-gold-600 hover:underline"
          >
            {dict.clearFilters}
          </button>
        </div>
      </div>

      {/* ——— Grila de produse ——— */}
      {filtered.length === 0 ? (
        <div className="mt-10 rounded-xl border border-dashed border-petrol-200 p-12 text-center">
          <p className="font-display text-lg font-bold text-petrol-900">{dict.noResults}</p>
          <p className="mx-auto mt-2 max-w-xl text-sm text-petrol-600">{dict.noResultsHint}</p>
          <a
            href={site.phoneHref}
            className="mt-6 inline-flex rounded-md bg-gold-500 px-6 py-3 text-sm font-semibold text-petrol-950 hover:bg-gold-400"
          >
            {site.phone}
          </a>
        </div>
      ) : (
        <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((p) => (
            <li key={p.id}>
              <ProductCard
                product={p}
                locale={locale}
                dict={dict}
                compared={compareIds.includes(p.id)}
                compareDisabled={!compareIds.includes(p.id) && compareIds.length >= MAX_COMPARE}
                onToggleCompare={() => toggleCompare(p.id)}
              />
            </li>
          ))}
        </ul>
      )}

      {/* ——— Bara de comparație ——— */}
      {compareIds.length > 0 && (
        <div className="fixed inset-x-0 bottom-0 z-40 border-t border-petrol-800 bg-petrol-950/95 px-4 py-4 backdrop-blur-md">
          <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3">
            <p className="text-sm text-petrol-100">
              <span className="font-display font-bold text-gold-400">{compareIds.length}</span> / {MAX_COMPARE}{" "}
              {dict.comparing.toLowerCase()}
            </p>
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setCompareIds([])}
                className="text-sm text-petrol-300 hover:text-white"
              >
                {dict.compareClear}
              </button>
              <button
                type="button"
                onClick={() => setCompareOpen(true)}
                disabled={compareIds.length < 2}
                className="rounded-md bg-gold-500 px-5 py-2.5 text-sm font-semibold text-petrol-950 transition-colors hover:bg-gold-400 disabled:cursor-not-allowed disabled:opacity-50"
              >
                {dict.compareOpen}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ——— Dialog comparație ——— */}
      {compareOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-petrol-950/70 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label={dict.compareTitle}
          onClick={(e) => {
            if (e.target === e.currentTarget) setCompareOpen(false);
          }}
        >
          <div className="max-h-[88vh] w-full max-w-4xl overflow-auto rounded-2xl bg-white shadow-2xl">
            <div className="sticky top-0 flex items-center justify-between border-b border-petrol-100 bg-white px-6 py-4">
              <h2 className="font-display text-xl font-bold text-petrol-950">{dict.compareTitle}</h2>
              <button
                type="button"
                onClick={() => setCompareOpen(false)}
                className="rounded-md p-2 text-petrol-500 hover:bg-petrol-50 hover:text-petrol-900"
                aria-label={dict.close}
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-5 w-5">
                  <path strokeLinecap="round" d="M6 6l12 12M18 6L6 18" />
                </svg>
              </button>
            </div>
            {compared.length < 2 ? (
              <p className="p-8 text-petrol-600">{dict.compareEmpty}</p>
            ) : (
              <div className="overflow-x-auto p-6">
                <table className="w-full min-w-[560px] border-collapse text-sm">
                  <thead>
                    <tr>
                      <th className="w-32 p-3 text-left align-bottom" aria-hidden="true" />
                      {compared.map((p) => (
                        <th key={p.id} className="p-3 text-left align-bottom">
                          <span className="kicker block text-gold-600">{p.brand}</span>
                          <span className="font-display mt-1 block text-base font-bold text-petrol-950">
                            {p.name}
                          </span>
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="[&_td]:border-t [&_td]:border-petrol-100 [&_td]:p-3 [&_td]:align-top [&_th]:border-t [&_th]:border-petrol-100 [&_th]:p-3">
                    <CompareRow label={dict.codeLabel} values={compared.map((p) => p.code)} mono />
                    <CompareRow
                      label={dict.categoryLabel}
                      values={compared.map((p) => categories.find((c) => c.id === p.category)!.label[locale])}
                    />
                    <CompareRow label={dict.viscosityLabel} values={compared.map((p) => p.viscosity ?? "—")} />
                    <CompareRow label={dict.specLabel} values={compared.map((p) => p.specs.join(" · "))} />
                    <CompareRow label={dict.packsLabel} values={compared.map((p) => p.packs.join(", "))} />
                    <tr>
                      <th aria-hidden="true" />
                      {compared.map((p) => (
                        <td key={p.id}>
                          <a
                            href={whatsappLink(`${dict.askForIt}: ${p.name} (${p.code})`)}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex rounded-md bg-petrol-900 px-4 py-2 text-xs font-semibold text-white hover:bg-petrol-800"
                          >
                            {dict.askForIt}
                          </a>
                        </td>
                      ))}
                    </tr>
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

function CompareRow({ label, values, mono }: { label: string; values: string[]; mono?: boolean }) {
  return (
    <tr>
      <th className="kicker text-left !text-[0.62rem] text-petrol-400">{label}</th>
      {values.map((v, i) => (
        <td key={i} className={`text-petrol-800 ${mono ? "font-mono text-xs" : ""}`}>
          {v}
        </td>
      ))}
    </tr>
  );
}

function ProductCard({
  product: p,
  locale,
  dict,
  compared,
  compareDisabled,
  onToggleCompare,
}: {
  product: Product;
  locale: Locale;
  dict: Dictionary["catalog"];
  compared: boolean;
  compareDisabled: boolean;
  onToggleCompare: () => void;
}) {
  return (
    <article
      className={`group flex h-full flex-col rounded-xl border bg-white p-6 transition-all hover:-translate-y-1 hover:shadow-xl hover:shadow-petrol-900/10 ${
        compared ? "border-gold-500 ring-1 ring-gold-400/50" : "border-petrol-100 hover:border-gold-400"
      }`}
    >
      <div className="flex items-start justify-between gap-3">
        <span className="text-petrol-500">
          <CategoryIcon category={p.category} className="h-7 w-7" />
        </span>
        <div className="flex flex-col items-end gap-1.5">
          {p.featured && (
            <span className="kicker rounded-full bg-gold-100 px-2.5 py-1 !text-[0.58rem] text-gold-700">
              {dict.featured}
            </span>
          )}
          {p.viscosity && (
            <span className="kicker rounded-full bg-petrol-900 px-2.5 py-1 !text-[0.58rem] text-gold-300">
              {p.viscosity}
            </span>
          )}
        </div>
      </div>

      <p className="kicker mt-4 text-gold-600">{p.brand}</p>
      <h3 className="font-display mt-1 text-lg font-bold leading-snug text-petrol-950">{p.name}</h3>
      <p className="mt-2 flex-1 text-sm leading-relaxed text-petrol-700/80">{p.desc[locale]}</p>

      <dl className="mt-4 space-y-1.5 border-t border-petrol-100 pt-4 text-xs text-petrol-600">
        <div className="flex gap-2">
          <dt className="kicker w-20 shrink-0 !text-[0.58rem] text-petrol-400">{dict.codeLabel}</dt>
          <dd className="font-mono">{p.code}</dd>
        </div>
        <div className="flex gap-2">
          <dt className="kicker w-20 shrink-0 !text-[0.58rem] text-petrol-400">{dict.specLabel}</dt>
          <dd>{p.specs.join(" · ")}</dd>
        </div>
        <div className="flex gap-2">
          <dt className="kicker w-20 shrink-0 !text-[0.58rem] text-petrol-400">{dict.packsLabel}</dt>
          <dd>{p.packs.join(", ")}</dd>
        </div>
      </dl>

      <div className="mt-5 flex items-center justify-between gap-3">
        <a
          href={whatsappLink(`${dict.askForIt}: ${p.name} (${p.code})`)}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex rounded-md bg-petrol-900 px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-petrol-700"
        >
          {dict.askForIt}
        </a>
        <label
          className={`flex items-center gap-2 text-xs font-medium ${
            compareDisabled ? "cursor-not-allowed text-petrol-300" : "cursor-pointer text-petrol-600 hover:text-gold-600"
          }`}
        >
          <input
            type="checkbox"
            checked={compared}
            disabled={compareDisabled}
            onChange={onToggleCompare}
            className="h-4 w-4 accent-[#c7a14a]"
          />
          {dict.compare}
        </label>
      </div>
    </article>
  );
}
