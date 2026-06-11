import { Suspense } from "react";
import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import CatalogClient from "@/components/CatalogClient";
import { getDict, type Locale } from "@/lib/i18n";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: Locale }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const dict = getDict(locale);
  return {
    title: dict.catalog.title,
    description: dict.catalog.intro,
  };
}

export default async function ProductsPage({
  params,
}: {
  params: Promise<{ locale: Locale }>;
}) {
  const { locale } = await params;
  const dict = getDict(locale);

  return (
    <>
      <PageHero kicker={dict.catalog.kicker} title={dict.catalog.title} intro={dict.catalog.intro} />
      <section className="bg-white py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Suspense>
            <CatalogClient locale={locale} dict={dict.catalog} />
          </Suspense>
        </div>
      </section>
    </>
  );
}
