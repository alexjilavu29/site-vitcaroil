import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getDict, locales, type Locale } from "@/lib/i18n";
import { blogPosts, getPost } from "@/lib/blog";
import { site } from "@/lib/site";

export const dynamicParams = false;

export function generateStaticParams() {
  return locales.flatMap((locale) => blogPosts.map((post) => ({ locale, slug: post.slug })));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: Locale; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  const post = getPost(slug);
  if (!post) return {};
  return {
    title: post.title[locale],
    description: post.excerpt[locale],
  };
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ locale: Locale; slug: string }>;
}) {
  const { locale, slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();
  const dict = getDict(locale);

  return (
    <>
      <section className="relative overflow-hidden bg-petrol-950 bg-flow text-white">
        <div className="absolute inset-0 bg-grid-dark" aria-hidden="true" />
        <div className="relative mx-auto max-w-3xl px-4 pb-14 pt-32 sm:px-6 lg:pb-16 lg:pt-40">
          <Link
            href={`/${locale}/blog`}
            className="kicker inline-flex items-center gap-2 text-gold-400 transition-colors hover:text-gold-300"
          >
            ← {dict.blog.backToBlog}
          </Link>
          <h1 className="font-display mt-6 text-3xl font-bold leading-tight sm:text-4xl lg:text-5xl">
            {post.title[locale]}
          </h1>
          <p className="kicker mt-6 text-petrol-200/70">
            {dict.blog.publishedOn}:{" "}
            {new Date(post.date).toLocaleDateString(locale === "ro" ? "ro-RO" : "en-GB", {
              year: "numeric",
              month: "long",
              day: "numeric",
            })}{" "}
            · {post.readingMinutes} {dict.blog.minRead}
          </p>
        </div>
      </section>

      <article className="bg-white py-14 lg:py-20">
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          <p className="border-l-2 border-gold-500 pl-5 text-lg leading-relaxed text-petrol-800">
            {post.excerpt[locale]}
          </p>
          {post.sections.map((section, i) => (
            <section key={i} className="mt-10">
              {section.heading && (
                <h2 className="font-display text-2xl font-bold text-petrol-950">
                  {section.heading[locale]}
                </h2>
              )}
              {section.paragraphs.map((p, j) => (
                <p key={j} className="mt-5 leading-relaxed text-petrol-800/90">
                  {p[locale]}
                </p>
              ))}
            </section>
          ))}

          <div className="mt-14 rounded-xl bg-petrol-950 bg-flow p-8 text-center text-white">
            <p className="font-display text-xl font-bold">{dict.blog.relatedCta}</p>
            <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
              <a
                href={site.phoneHref}
                className="rounded-md bg-gold-500 px-6 py-3 text-sm font-semibold text-petrol-950 transition-colors hover:bg-gold-400"
              >
                {dict.cta.callNow} · {site.phone}
              </a>
              <Link
                href={`/${locale}/compatibilitate`}
                className="rounded-md border border-petrol-300/40 px-6 py-3 text-sm font-semibold text-white transition-colors hover:border-gold-400 hover:text-gold-300"
              >
                {dict.cta.findOil}
              </Link>
            </div>
          </div>
        </div>
      </article>
    </>
  );
}
