import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import { getDict, type Locale } from "@/lib/i18n";
import { site } from "@/lib/site";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: Locale }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const dict = getDict(locale);
  return {
    title: dict.services.title,
    description: dict.services.intro,
  };
}

const serviceIcons = [
  // livrare
  <path key="0" strokeLinecap="round" strokeLinejoin="round" d="M3 7h11v9H3zM14 10h4l3 3v3h-7M5.5 19a1.8 1.8 0 1 0 0-3.6 1.8 1.8 0 0 0 0 3.6Zm11 0a1.8 1.8 0 1 0 0-3.6 1.8 1.8 0 0 0 0 3.6ZM3 7V5" />,
  // consiliere
  <path key="1" strokeLinecap="round" strokeLinejoin="round" d="M12 3a6 6 0 0 1 3.5 10.9c-.6.5-1 1.1-1 1.8V17h-5v-1.3c0-.7-.4-1.3-1-1.8A6 6 0 0 1 12 3ZM9.5 20.5h5M11 17v-3.5l-1.5-1.5M13 17v-3.5l1.5-1.5" />,
  // comenzi speciale
  <path key="2" strokeLinecap="round" strokeLinejoin="round" d="M21 11.5V7.8L12 3 3 7.8v8.4L12 21l4-2.1M12 12 3 7.8M12 12l9-4.2M12 12v9M18.5 14v3M17 15.5h3" />,
  // cantitati mari
  <path key="3" strokeLinecap="round" strokeLinejoin="round" d="M4 20V10m5.3 10V4m5.4 16v-8m5.3 8V7M2.5 20h19" />,
  // garantie
  <path key="4" strokeLinecap="round" strokeLinejoin="round" d="M12 3 5 6v5c0 4.4 3 8.4 7 10 4-1.6 7-5.6 7-10V6l-7-3Zm-3 9 2.2 2.2L15.5 10" />,
  // stoc
  <path key="5" strokeLinecap="round" strokeLinejoin="round" d="M4 8.5 12 4l8 4.5v7L12 20l-8-4.5v-7ZM12 13 4 8.5M12 13l8-4.5M12 13v7" />,
];

export default async function ServicesPage({
  params,
}: {
  params: Promise<{ locale: Locale }>;
}) {
  const { locale } = await params;
  const dict = getDict(locale);
  const s = dict.services;

  return (
    <>
      <PageHero kicker={s.kicker} title={s.title} intro={s.intro} />

      <section className="bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {s.items.map((item, i) => (
              <Reveal key={item.title} delay={(i % 3) * 90}>
                <article className="group h-full rounded-xl border border-petrol-100 p-7 transition-all hover:-translate-y-1 hover:border-gold-400 hover:shadow-xl hover:shadow-petrol-900/10">
                  <span className="inline-flex h-12 w-12 items-center justify-center rounded-lg bg-petrol-950 text-gold-400">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" className="h-6 w-6" aria-hidden="true">
                      {serviceIcons[i]}
                    </svg>
                  </span>
                  <h2 className="font-display mt-5 text-lg font-bold text-petrol-950">{item.title}</h2>
                  <p className="mt-3 text-sm leading-relaxed text-petrol-700/80">{item.text}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ——— FAQ ——— */}
      <section className="bg-petrol-50 py-16 lg:py-24">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <p className="kicker text-gold-600">{s.faqKicker}</p>
            <h2 className="font-display mt-3 text-3xl font-bold text-petrol-950 sm:text-4xl">
              {s.faqTitle}
            </h2>
          </Reveal>
          <div className="mt-10 space-y-3">
            {s.faq.map((item, i) => (
              <Reveal key={item.q} delay={i * 60}>
                <details className="group rounded-xl border border-petrol-100 bg-white open:border-gold-400 open:shadow-md">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-6 py-5 font-semibold text-petrol-950 [&::-webkit-details-marker]:hidden">
                    {item.q}
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      className="h-5 w-5 shrink-0 text-gold-600 transition-transform group-open:rotate-45"
                      aria-hidden="true"
                    >
                      <path strokeLinecap="round" d="M12 5v14M5 12h14" />
                    </svg>
                  </summary>
                  <p className="px-6 pb-6 text-sm leading-relaxed text-petrol-700/85">{item.a}</p>
                </details>
              </Reveal>
            ))}
          </div>

          <Reveal>
            <div className="mt-12 rounded-xl bg-petrol-950 bg-flow p-8 text-center text-white">
              <h3 className="font-display text-2xl font-bold">{dict.finalCta.title}</h3>
              <p className="mx-auto mt-3 max-w-xl text-petrol-100/80">{dict.finalCta.text}</p>
              <a
                href={site.phoneHref}
                className="mt-6 inline-flex rounded-md bg-gold-500 px-7 py-3.5 font-semibold text-petrol-950 transition-colors hover:bg-gold-400"
              >
                {dict.cta.callNow} · {site.phone}
              </a>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
