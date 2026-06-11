import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import CompatibilityClient from "@/components/CompatibilityClient";
import { getDict, type Locale } from "@/lib/i18n";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: Locale }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const dict = getDict(locale);
  return {
    title: dict.compatibility.title,
    description: dict.compatibility.intro,
  };
}

export default async function CompatibilityPage({
  params,
}: {
  params: Promise<{ locale: Locale }>;
}) {
  const { locale } = await params;
  const dict = getDict(locale);

  return (
    <>
      <PageHero
        kicker={dict.compatibility.kicker}
        title={dict.compatibility.title}
        intro={dict.compatibility.intro}
      />
      <section className="bg-white py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <CompatibilityClient
            locale={locale}
            dict={dict.compatibility}
            catalogDict={{ askForIt: dict.catalog.askForIt, codeLabel: dict.catalog.codeLabel }}
          />
        </div>
      </section>
    </>
  );
}
