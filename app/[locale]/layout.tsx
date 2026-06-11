import type { Metadata } from "next";
import { Inter, Space_Grotesk, IBM_Plex_Mono } from "next/font/google";
import { notFound } from "next/navigation";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ChatWidget from "@/components/ChatWidget";
import { getDict, isLocale, locales, type Locale } from "@/lib/i18n";
import { site } from "@/lib/site";
import "../globals.css";

const inter = Inter({
  subsets: ["latin", "latin-ext"],
  variable: "--font-body",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin", "latin-ext"],
  variable: "--font-heading",
  display: "swap",
});

const plexMono = IBM_Plex_Mono({
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500"],
  variable: "--font-plex-mono",
  display: "swap",
});

export const dynamicParams = false;

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const isRo = locale !== "en";
  return {
    metadataBase: new URL(site.url),
    title: {
      default: isRo
        ? "VITCAROIL — Distribuție de lubrifianți și accesorii auto, din 2009"
        : "VITCAROIL — Lubricants & automotive parts distribution, since 2009",
      template: "%s · VITCAROIL",
    },
    description: isRo
      ? "Uleiuri de motor și hidraulice, aditivi, filtre, piese de caroserie și consumabile. Promptitudine la prețuri concurențiale, pentru industrie, agricultură, service-uri auto și șoferi."
      : "Motor and hydraulic oils, additives, filters, body parts and consumables. Prompt service at competitive prices, for industry, agriculture, auto repair shops and drivers.",
    alternates: {
      languages: { ro: "/ro", en: "/en" },
    },
    openGraph: {
      siteName: "VITCAROIL",
      type: "website",
      locale: isRo ? "ro_RO" : "en_US",
    },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const dict = getDict(locale as Locale);

  return (
    <html lang={locale} className={`${inter.variable} ${spaceGrotesk.variable} ${plexMono.variable}`}>
      <body className="bg-white text-petrol-950 antialiased">
        <Header locale={locale} dict={{ nav: dict.nav, cta: dict.cta }} />
        <main>{children}</main>
        <Footer locale={locale} dict={dict} />
        <ChatWidget dict={dict.chat} />
      </body>
    </html>
  );
}
