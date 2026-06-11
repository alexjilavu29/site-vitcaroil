import Link from "next/link";
import Reveal from "@/components/Reveal";
import CategoryIcon from "@/components/CategoryIcon";
import { getDict, type Locale } from "@/lib/i18n";
import { site, whatsappLink } from "@/lib/site";
import { brands, categories } from "@/lib/products";
import { blogPosts } from "@/lib/blog";

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: Locale }>;
}) {
  const { locale } = await params;
  const dict = getDict(locale);
  const years = new Date().getFullYear() - site.foundedYear;

  const stats = [
    { value: `${years}+`, label: dict.hero.statYears },
    { value: "7", label: dict.hero.statBrands },
    { value: "6", label: dict.hero.statCategories },
    { value: "B2B + B2C", label: dict.hero.statClients },
  ];

  const specChips = ["5W-30", "ACEA C3", "ISO VG 46", "API SP", "0W-20", "HVLP", "VW 507.00", "E6/E9"];

  return (
    <>
      {/* ——— Hero ——— */}
      <section className="relative overflow-hidden bg-petrol-950 bg-flow text-white">
        <div className="absolute inset-0 bg-grid-dark" aria-hidden="true" />
        {/* picătură decorativă animată */}
        <div className="pointer-events-none absolute right-[8%] top-28 hidden lg:block" aria-hidden="true">
          <svg viewBox="0 0 220 260" className="h-[420px] w-auto animate-float opacity-90">
            <path
              d="M110 8 205 62v108l-95 54-95-54V62L110 8Z"
              fill="none"
              stroke="#c7a14a"
              strokeOpacity="0.5"
              strokeWidth="1.5"
            />
            <path
              d="M110 52c26 34 46 59 46 87a46 46 0 1 1-92 0c0-28 20-53 46-87Z"
              fill="url(#hero-drop)"
              stroke="#ddc076"
              strokeOpacity="0.6"
            />
            <path d="M89 142a23 23 0 0 0 14 24" stroke="#ddc076" strokeWidth="2.5" strokeLinecap="round" fill="none" />
            <defs>
              <linearGradient id="hero-drop" x1="70" y1="60" x2="150" y2="190">
                <stop stopColor="#2e7a6a" />
                <stop offset="1" stopColor="#082b25" />
              </linearGradient>
            </defs>
          </svg>
        </div>

        <div className="relative mx-auto max-w-7xl px-4 pb-20 pt-32 sm:px-6 lg:px-8 lg:pb-28 lg:pt-44">
          <Reveal>
            <p className="kicker inline-flex items-center gap-3 text-gold-400">
              <span className="h-px w-10 bg-gold-500/70" aria-hidden="true" />
              {dict.hero.kicker}
            </p>
          </Reveal>

          <Reveal delay={100}>
            <h1 className="font-display mt-6 max-w-4xl text-5xl font-bold leading-[1.04] sm:text-6xl lg:text-7xl">
              {dict.hero.title1}
              <br />
              <span className="text-sheen">{dict.hero.title2}</span>
            </h1>
          </Reveal>

          <Reveal delay={200}>
            <p className="mt-7 max-w-2xl text-lg leading-relaxed text-petrol-100/85">
              {dict.hero.subtitle}
            </p>
          </Reveal>

          <Reveal delay={300}>
            <div className="mt-9 flex flex-wrap items-center gap-4">
              <a
                href={site.phoneHref}
                className="inline-flex items-center gap-2 rounded-md bg-gold-500 px-7 py-3.5 text-base font-semibold text-petrol-950 shadow-lg shadow-gold-900/30 transition-all hover:-translate-y-0.5 hover:bg-gold-400"
              >
                {dict.cta.callNow} · {site.phone}
              </a>
              <a
                href={whatsappLink(dict.chat.defaultMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-md border border-petrol-300/40 px-7 py-3.5 text-base font-semibold text-white transition-all hover:-translate-y-0.5 hover:border-gold-400 hover:text-gold-300"
              >
                {dict.cta.requestQuote}
              </a>
            </div>
          </Reveal>

          <Reveal delay={400}>
            <p className="mt-10 max-w-xl border-l-2 border-gold-500/70 pl-4 text-base italic text-petrol-100/75">
              {dict.hero.quote}
              <span className="kicker mt-2 block not-italic text-gold-400/90">
                {dict.hero.quoteAttribution}
              </span>
            </p>
          </Reveal>

          {/* etichete tehnice plutitoare */}
          <div className="pointer-events-none absolute bottom-24 right-[6%] hidden flex-wrap gap-2 lg:flex lg:max-w-xs" aria-hidden="true">
            {specChips.map((chip, i) => (
              <span
                key={chip}
                className="kicker rounded-full border border-petrol-400/30 bg-petrol-900/60 px-3 py-1.5 !text-[0.6rem] text-petrol-200/70 backdrop-blur-sm"
                style={{ animation: `float 7s ease-in-out ${i * 0.6}s infinite` }}
              >
                {chip}
              </span>
            ))}
          </div>

          <Reveal delay={500}>
            <dl className="mt-16 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-petrol-700/60 bg-petrol-700/60 sm:grid-cols-4">
              {stats.map((s) => (
                <div key={s.label} className="bg-petrol-900/80 px-6 py-5 backdrop-blur-sm">
                  <dd className="font-display text-3xl font-bold text-gold-400">{s.value}</dd>
                  <dt className="mt-1 text-xs uppercase tracking-wider text-petrol-200/70">{s.label}</dt>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </section>

      {/* ——— Banda de branduri ——— */}
      <section className="border-y border-petrol-100 bg-petrol-50 py-10">
        <p className="kicker mb-6 text-center text-petrol-500">{dict.brandsStrip.kicker}</p>
        <div className="marquee overflow-hidden" aria-hidden="true">
          <div className="marquee-track flex w-max items-center gap-16 px-8">
            {[...brands, ...brands].map((b, i) => (
              <span
                key={`${b}-${i}`}
                className="font-display whitespace-nowrap text-2xl font-bold uppercase tracking-wide text-petrol-300 transition-colors hover:text-petrol-700"
              >
                {b}
              </span>
            ))}
          </div>
        </div>
        <p className="mt-6 px-4 text-center text-xs text-petrol-500/90">{dict.brandsStrip.note}</p>
      </section>

      {/* ——— Valori ——— */}
      <section className="bg-white bg-grid py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <p className="kicker text-gold-600">{dict.values.kicker}</p>
            <h2 className="font-display mt-3 max-w-2xl text-3xl font-bold text-petrol-950 sm:text-4xl">
              {dict.values.title}
            </h2>
          </Reveal>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {dict.values.items.map((item, i) => (
              <Reveal key={item.title} delay={i * 90}>
                <article className="group h-full rounded-xl border border-petrol-100 bg-white p-7 transition-all hover:-translate-y-1 hover:border-gold-400 hover:shadow-xl hover:shadow-petrol-900/10">
                  <span className="kicker text-petrol-300 transition-colors group-hover:text-gold-600">
                    /{String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="font-display mt-4 text-lg font-bold text-petrol-900">{item.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-petrol-700/80">{item.text}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ——— Categorii de produse ——— */}
      <section className="bg-petrol-950 bg-flow py-20 text-white lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <p className="kicker text-gold-400">{dict.categories.kicker}</p>
            <h2 className="font-display mt-3 max-w-2xl text-3xl font-bold sm:text-4xl">
              {dict.categories.title}
            </h2>
            <p className="mt-4 max-w-2xl text-petrol-100/75">{dict.categories.subtitle}</p>
          </Reveal>
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {categories.map((cat, i) => (
              <Reveal key={cat.id} delay={i * 70}>
                <Link
                  href={`/${locale}/produse?categorie=${cat.id}`}
                  className="group flex h-full flex-col rounded-xl border border-petrol-700/70 bg-petrol-900/60 p-7 backdrop-blur-sm transition-all hover:-translate-y-1 hover:border-gold-500/70 hover:bg-petrol-800/80"
                >
                  <span className="text-gold-400 transition-transform group-hover:scale-110">
                    <CategoryIcon category={cat.id} className="h-8 w-8" />
                  </span>
                  <h3 className="font-display mt-5 text-xl font-bold">{cat.label[locale]}</h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-petrol-200/75">
                    {cat.short[locale]}
                  </p>
                  <span className="kicker mt-5 inline-flex items-center gap-2 text-gold-400">
                    {dict.cta.seeProducts}
                    <ArrowIcon />
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ——— Parteneriate directe ——— */}
      <section className="bg-white py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <p className="kicker text-gold-600">{dict.partnerships.kicker}</p>
            <h2 className="font-display mt-3 max-w-2xl text-3xl font-bold text-petrol-950 sm:text-4xl">
              {dict.partnerships.title}
            </h2>
          </Reveal>
          <div className="mt-12 grid gap-6 lg:grid-cols-2">
            {[dict.partnerships.eni, dict.partnerships.hifi].map((p, i) => (
              <Reveal key={p.title} delay={i * 110}>
                <article className="relative h-full overflow-hidden rounded-xl bg-petrol-900 bg-flow p-8 text-white lg:p-10">
                  <span className="kicker text-gold-400">{dict.catalog.featured}</span>
                  <h3 className="font-display mt-4 text-2xl font-bold">{p.title}</h3>
                  <p className="mt-4 max-w-xl leading-relaxed text-petrol-100/80">{p.text}</p>
                  <Link
                    href={`/${locale}/produse`}
                    className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-gold-300 transition-colors hover:text-gold-200"
                  >
                    {dict.cta.seeProducts}
                    <ArrowIcon />
                  </Link>
                  <div
                    className="pointer-events-none absolute -bottom-10 -right-10 h-44 w-44 rounded-full border border-gold-500/20"
                    aria-hidden="true"
                  />
                  <div
                    className="pointer-events-none absolute -bottom-4 -right-4 h-24 w-24 rounded-full border border-gold-500/30"
                    aria-hidden="true"
                  />
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ——— Segmente B2B / B2C ——— */}
      <section className="bg-petrol-50 py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <p className="kicker text-gold-600">{dict.segments.kicker}</p>
            <h2 className="font-display mt-3 max-w-2xl text-3xl font-bold text-petrol-950 sm:text-4xl">
              {dict.segments.title}
            </h2>
          </Reveal>
          <div className="mt-12 grid gap-6 lg:grid-cols-2">
            {[dict.segments.b2b, dict.segments.b2c].map((seg, i) => (
              <Reveal key={seg.title} delay={i * 110}>
                <article className="h-full rounded-xl border border-petrol-100 bg-white p-8 lg:p-10">
                  <h3 className="font-display text-2xl font-bold text-petrol-950">{seg.title}</h3>
                  <p className="mt-3 leading-relaxed text-petrol-700/85">{seg.text}</p>
                  <ul className="mt-6 space-y-3">
                    {seg.bullets.map((b) => (
                      <li key={b} className="flex items-start gap-3 text-sm text-petrol-800">
                        <CheckIcon />
                        {b}
                      </li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ——— Cum lucrăm ——— */}
      <section className="bg-white py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <p className="kicker text-gold-600">{dict.steps.kicker}</p>
            <h2 className="font-display mt-3 max-w-2xl text-3xl font-bold text-petrol-950 sm:text-4xl">
              {dict.steps.title}
            </h2>
          </Reveal>
          <ol className="mt-12 grid gap-6 lg:grid-cols-3">
            {dict.steps.items.map((step, i) => (
              <Reveal key={step.title} delay={i * 110} as="li">
                <div className="relative h-full rounded-xl border border-petrol-100 p-8">
                  <span className="font-display absolute -top-5 left-7 inline-flex h-10 w-10 items-center justify-center rounded-full bg-petrol-900 text-base font-bold text-gold-400 ring-4 ring-white">
                    {i + 1}
                  </span>
                  <h3 className="font-display mt-3 text-lg font-bold text-petrol-900">{step.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-petrol-700/80">{step.text}</p>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* ——— Testimoniale ——— */}
      <section className="bg-petrol-950 bg-flow py-20 text-white lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <p className="kicker text-gold-400">{dict.testimonials.kicker}</p>
            <h2 className="font-display mt-3 max-w-2xl text-3xl font-bold sm:text-4xl">
              {dict.testimonials.title}
            </h2>
          </Reveal>
          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {dict.testimonials.items.map((t, i) => (
              <Reveal key={t.author} delay={i * 110}>
                <figure className="flex h-full flex-col rounded-xl border border-petrol-700/70 bg-petrol-900/60 p-8 backdrop-blur-sm">
                  <svg viewBox="0 0 24 24" fill="currentColor" className="h-7 w-7 text-gold-500/70" aria-hidden="true">
                    <path d="M10 7H6a3 3 0 0 0-3 3v4a3 3 0 0 0 3 3h2a1 1 0 0 1 1 1c0 1.5-1 2.3-2.6 2.9l.7 1.6C9.8 21.6 11 19.9 11 17v-8a2 2 0 0 0-1-2Zm11 0h-4a3 3 0 0 0-3 3v4a3 3 0 0 0 3 3h2a1 1 0 0 1 1 1c0 1.5-1 2.3-2.6 2.9l.7 1.6c2.7-.9 3.9-2.6 3.9-5.5v-8a2 2 0 0 0-1-2Z" />
                  </svg>
                  <blockquote className="mt-5 flex-1 leading-relaxed text-petrol-100/85">
                    {t.quote}
                  </blockquote>
                  <figcaption className="kicker mt-6 text-gold-400">{t.author}</figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ——— Blog ——— */}
      <section className="bg-white py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="kicker text-gold-600">{dict.blog.kicker}</p>
                <h2 className="font-display mt-3 text-3xl font-bold text-petrol-950 sm:text-4xl">
                  {dict.blog.title}
                </h2>
              </div>
              <Link
                href={`/${locale}/blog`}
                className="inline-flex items-center gap-2 text-sm font-semibold text-petrol-700 transition-colors hover:text-gold-600"
              >
                {dict.cta.allArticles}
                <ArrowIcon />
              </Link>
            </div>
          </Reveal>
          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {blogPosts.map((post, i) => (
              <Reveal key={post.slug} delay={i * 110}>
                <Link
                  href={`/${locale}/blog/${post.slug}`}
                  className="group flex h-full flex-col rounded-xl border border-petrol-100 p-7 transition-all hover:-translate-y-1 hover:border-gold-400 hover:shadow-xl hover:shadow-petrol-900/10"
                >
                  <span className="kicker text-petrol-400">
                    {formatDate(post.date, locale)} · {post.readingMinutes} {dict.blog.minRead}
                  </span>
                  <h3 className="font-display mt-4 text-lg font-bold leading-snug text-petrol-900 transition-colors group-hover:text-petrol-700">
                    {post.title[locale]}
                  </h3>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-petrol-700/80">
                    {post.excerpt[locale]}
                  </p>
                  <span className="kicker mt-5 inline-flex items-center gap-2 text-gold-600">
                    {dict.cta.readMore}
                    <ArrowIcon />
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ——— CTA final ——— */}
      <section className="relative overflow-hidden bg-petrol-900 bg-flow py-20 text-white lg:py-24">
        <div className="absolute inset-0 bg-grid-dark" aria-hidden="true" />
        <div className="relative mx-auto max-w-4xl px-4 text-center sm:px-6">
          <Reveal>
            <h2 className="font-display text-3xl font-bold sm:text-5xl">{dict.finalCta.title}</h2>
            <p className="mx-auto mt-5 max-w-2xl text-lg text-petrol-100/80">{dict.finalCta.text}</p>
            <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
              <a
                href={site.phoneHref}
                className="inline-flex items-center gap-2 rounded-md bg-gold-500 px-8 py-4 text-base font-semibold text-petrol-950 shadow-lg shadow-gold-900/30 transition-all hover:-translate-y-0.5 hover:bg-gold-400"
              >
                {dict.cta.callNow} · {site.phone}
              </a>
              <Link
                href={`/${locale}/contact`}
                className="inline-flex items-center gap-2 rounded-md border border-petrol-300/40 px-8 py-4 text-base font-semibold text-white transition-all hover:-translate-y-0.5 hover:border-gold-400 hover:text-gold-300"
              >
                {dict.cta.requestQuote}
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}

function ArrowIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-4 w-4" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14m-6-6 6 6-6 6" />
    </svg>
  );
}

function CheckIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      className="mt-0.5 h-4 w-4 shrink-0 text-gold-600"
      aria-hidden="true"
    >
      <path strokeLinecap="round" strokeLinejoin="round" d="m4.5 12.5 5 5 10-11" />
    </svg>
  );
}

function formatDate(iso: string, locale: Locale) {
  return new Date(iso).toLocaleDateString(locale === "ro" ? "ro-RO" : "en-GB", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}
