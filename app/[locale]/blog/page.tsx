import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import { getDict, type Locale } from "@/lib/i18n";
import { blogPosts } from "@/lib/blog";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: Locale }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const dict = getDict(locale);
  return {
    title: dict.blog.title,
    description: dict.blog.intro,
  };
}

export default async function BlogPage({
  params,
}: {
  params: Promise<{ locale: Locale }>;
}) {
  const { locale } = await params;
  const dict = getDict(locale);
  const sorted = [...blogPosts].sort((a, b) => b.date.localeCompare(a.date));

  return (
    <>
      <PageHero kicker={dict.blog.kicker} title={dict.blog.title} intro={dict.blog.intro} />
      <section className="bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 lg:grid-cols-3">
            {sorted.map((post, i) => (
              <Reveal key={post.slug} delay={i * 90}>
                <Link
                  href={`/${locale}/blog/${post.slug}`}
                  className="group flex h-full flex-col rounded-xl border border-petrol-100 p-7 transition-all hover:-translate-y-1 hover:border-gold-400 hover:shadow-xl hover:shadow-petrol-900/10"
                >
                  <span className="kicker text-petrol-400">
                    {new Date(post.date).toLocaleDateString(locale === "ro" ? "ro-RO" : "en-GB", {
                      year: "numeric",
                      month: "short",
                      day: "numeric",
                    })}{" "}
                    · {post.readingMinutes} {dict.blog.minRead}
                  </span>
                  <h2 className="font-display mt-4 text-xl font-bold leading-snug text-petrol-950 transition-colors group-hover:text-petrol-700">
                    {post.title[locale]}
                  </h2>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-petrol-700/80">
                    {post.excerpt[locale]}
                  </p>
                  <span className="kicker mt-5 inline-flex items-center gap-2 text-gold-600">
                    {dict.cta.readMore} →
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
