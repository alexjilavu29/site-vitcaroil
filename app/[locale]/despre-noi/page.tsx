import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import { LogoMark } from "@/components/Logo";
import { getDict, type Locale } from "@/lib/i18n";
import { site } from "@/lib/site";
import { brands } from "@/lib/products";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: Locale }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const dict = getDict(locale);
  return {
    title: dict.about.title,
    description: dict.about.story1,
  };
}

export default async function AboutPage({
  params,
}: {
  params: Promise<{ locale: Locale }>;
}) {
  const { locale } = await params;
  const dict = getDict(locale);
  const a = dict.about;
  const years = new Date().getFullYear() - site.foundedYear;

  return (
    <>
      <PageHero kicker={a.kicker} title={a.title} />

      {/* ——— Povestea ——— */}
      <section className="bg-white py-16 lg:py-24">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-[3fr_2fr] lg:px-8">
          <Reveal>
            <div>
              <h2 className="font-display text-3xl font-bold text-petrol-950 sm:text-4xl">
                {a.storyTitle}
              </h2>
              <div className="mt-6 space-y-5 leading-relaxed text-petrol-800/90">
                <p>{a.story1}</p>
                <p>{a.story2}</p>
                <p className="border-l-2 border-gold-500 pl-4 font-display text-xl font-bold text-petrol-900">
                  {a.story3}
                </p>
              </div>
            </div>
          </Reveal>
          <Reveal delay={150}>
            <div className="flex flex-col items-center justify-center rounded-2xl bg-petrol-950 bg-flow p-10 text-center text-white">
              <LogoMark className="h-24 w-24 animate-float" />
              <p className="font-display mt-8 text-6xl font-bold text-gold-400">{years}+</p>
              <p className="kicker mt-2 text-petrol-200/80">{dict.hero.statYears}</p>
              <p className="kicker mt-8 text-petrol-300/60">est. {site.foundedYear}</p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ——— Valori ——— */}
      <section className="bg-petrol-50 py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <h2 className="font-display text-3xl font-bold text-petrol-950 sm:text-4xl">
              {a.valuesTitle}
            </h2>
          </Reveal>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {a.values.map((v, i) => (
              <Reveal key={v.title} delay={i * 90}>
                <article className="h-full rounded-xl border border-petrol-100 bg-white p-7">
                  <span className="kicker text-gold-600">/{String(i + 1).padStart(2, "0")}</span>
                  <h3 className="font-display mt-3 text-lg font-bold text-petrol-950">{v.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-petrol-700/80">{v.text}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ——— Branduri ——— */}
      <section className="bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <h2 className="font-display text-3xl font-bold text-petrol-950 sm:text-4xl">
              {a.brandsTitle}
            </h2>
            <p className="mt-4 max-w-3xl leading-relaxed text-petrol-800/90">{a.brandsText}</p>
          </Reveal>
          <Reveal delay={120}>
            <ul className="mt-8 flex flex-wrap gap-3">
              {brands.map((b) => (
                <li
                  key={b}
                  className="font-display rounded-full border border-petrol-200 px-5 py-2.5 text-sm font-bold uppercase tracking-wide text-petrol-700"
                >
                  {b}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      {/* ——— Locații ——— */}
      <section className="bg-petrol-950 bg-flow py-16 text-white lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <h2 className="font-display text-3xl font-bold sm:text-4xl">{a.locationsTitle}</h2>
          </Reveal>
          <div className="mt-10 grid gap-6 sm:grid-cols-3">
            <Reveal delay={0}>
              <div className="h-full rounded-xl border border-petrol-700/70 bg-petrol-900/60 p-7">
                <p className="kicker text-gold-400">{a.hqLabel}</p>
                <p className="font-display mt-3 text-lg font-bold">{site.headquarters}</p>
              </div>
            </Reveal>
            <Reveal delay={90}>
              <div className="h-full rounded-xl border border-petrol-700/70 bg-petrol-900/60 p-7">
                <p className="kicker text-gold-400">{a.wpLabel}</p>
                <p className="font-display mt-3 text-lg font-bold">{site.workpoint}</p>
              </div>
            </Reveal>
            <Reveal delay={180}>
              <div className="h-full rounded-xl border border-petrol-700/70 bg-petrol-900/60 p-7">
                <p className="kicker text-gold-400">{a.scheduleLabel}</p>
                <p className="font-display mt-3 text-lg font-bold">
                  {site.scheduleDays[locale]}
                  <br />
                  {site.schedule}
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
