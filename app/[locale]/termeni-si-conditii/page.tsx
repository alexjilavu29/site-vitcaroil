import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import { getDict, type Locale } from "@/lib/i18n";
import { site } from "@/lib/site";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: Locale }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const dict = getDict(locale);
  return { title: dict.legal.termsTitle };
}

const content: Record<Locale, { heading: string; paragraphs: string[] }[]> = {
  ro: [
    {
      heading: "1. Informații generale",
      paragraphs: [
        `Acest site este operat de ${site.legalName}, cu sediul social în ${site.headquarters}, punct de lucru în ${site.workpoint}, CUI ${site.cui}, înregistrată la Registrul Comerțului sub nr. ${site.regCom}. Utilizarea site-ului implică acceptarea prezentelor termeni și condiții.`,
      ],
    },
    {
      heading: "2. Caracterul informativ al conținutului",
      paragraphs: [
        "Site-ul are exclusiv rol de prezentare. Catalogul de produse, specificațiile tehnice, recomandările calculatorului de compatibilitate și articolele de blog au caracter informativ și orientativ; ele nu constituie ofertă fermă în sensul legii și nu înlocuiesc recomandările producătorului autovehiculului sau utilajului dumneavoastră.",
        "Prețurile se comunică exclusiv pe bază de ofertă, în funcție de cantitate și de condițiile de livrare. Stocul și gama de produse se actualizează permanent în funcție de vânzări și cerințe.",
      ],
    },
    {
      heading: "3. Comenzi, plată și livrare",
      paragraphs: [
        "Comenzile se plasează telefonic, prin WhatsApp sau email. Pentru persoane fizice se emite bon fiscal; pentru persoane juridice se emite factură, cu plată la termen sau prin bilet la ordin, conform condițiilor agreate între părți.",
        `Livrarea se efectuează direct, cu autovehiculele din dotare, sau prin firma de curierat ${site.courier}, cu transportul inclus în preț, conform ofertei comunicate.`,
      ],
    },
    {
      heading: "4. Garanții și retur",
      paragraphs: [
        "Produsele comercializate beneficiază de garanția producătorului. Pentru consumatori (persoane fizice) se aplică drepturile prevăzute de legislația privind protecția consumatorilor, inclusiv dreptul de retragere în condițiile legii pentru contractele la distanță, acolo unde este aplicabil. Pentru detalii privind procedura de retur, contactați-ne la datele afișate pe site.",
      ],
    },
    {
      heading: "5. Proprietate intelectuală",
      paragraphs: [
        "Conținutul site-ului (texte, grafică, logo, structură) aparține VITCAROIL și nu poate fi reprodus fără acord scris. Mărcile comerciale menționate (ENI, REPSOL, CASTROL, HEXOL, VALVOLINE, ENEOS, HIFI Filter etc.) aparțin titularilor respectivi și sunt utilizate exclusiv în scop de identificare a produselor distribuite.",
      ],
    },
    {
      heading: "6. Limitarea răspunderii și legea aplicabilă",
      paragraphs: [
        "VITCAROIL depune toate diligențele pentru acuratețea informațiilor publicate, însă nu răspunde pentru eventuale erori de redactare sau pentru deciziile luate exclusiv pe baza informațiilor orientative din site. Prezentele termeni și condiții sunt guvernate de legea română; eventualele litigii se soluționează pe cale amiabilă sau, în lipsă, de instanțele competente.",
        "Consumatorii pot apela și la mecanismul de soluționare alternativă a litigiilor (SAL/ANPC) sau la platforma europeană de soluționare online a litigiilor (SOL).",
      ],
    },
  ],
  en: [
    {
      heading: "1. General information",
      paragraphs: [
        `This website is operated by ${site.legalName}, with its registered office at ${site.headquarters}, working point at ${site.workpoint}, fiscal code ${site.cui}, registered with the Trade Register under no. ${site.regCom}. Use of the website implies acceptance of these terms and conditions.`,
      ],
    },
    {
      heading: "2. Informative nature of the content",
      paragraphs: [
        "The website serves presentation purposes only. The product catalogue, technical specifications, compatibility calculator recommendations and blog articles are informative and indicative; they do not constitute a binding offer in the legal sense and do not replace the recommendations of your vehicle or machinery manufacturer.",
        "Prices are communicated exclusively by quotation, depending on quantity and delivery terms. Stock and product range are continuously updated according to sales and demand.",
      ],
    },
    {
      heading: "3. Orders, payment and delivery",
      paragraphs: [
        "Orders are placed by phone, WhatsApp or email. Individuals receive a fiscal receipt; legal entities receive an invoice, with payment terms or promissory note, as agreed between the parties.",
        `Delivery is carried out directly, with our own vehicles, or via the courier company ${site.courier}, with transport included in the price, as per the communicated offer.`,
      ],
    },
    {
      heading: "4. Warranty and returns",
      paragraphs: [
        "The products sold carry the manufacturer's warranty. For consumers (individuals), the rights provided by consumer protection legislation apply, including the right of withdrawal under the law for distance contracts, where applicable. For details on the return procedure, contact us using the details displayed on the site.",
      ],
    },
    {
      heading: "5. Intellectual property",
      paragraphs: [
        "The content of the site (texts, graphics, logo, structure) belongs to VITCAROIL and may not be reproduced without written consent. The trademarks mentioned (ENI, REPSOL, CASTROL, HEXOL, VALVOLINE, ENEOS, HIFI Filter etc.) belong to their respective owners and are used exclusively to identify the distributed products.",
      ],
    },
    {
      heading: "6. Limitation of liability and applicable law",
      paragraphs: [
        "VITCAROIL takes all care to ensure the accuracy of the published information, but is not liable for any editorial errors or for decisions taken exclusively on the basis of the indicative information on the site. These terms and conditions are governed by Romanian law; any disputes shall be settled amicably or, failing that, by the competent courts.",
        "Consumers may also use the alternative dispute resolution mechanism (SAL/ANPC) or the European online dispute resolution platform (ODR).",
      ],
    },
  ],
};

export default async function TermsPage({
  params,
}: {
  params: Promise<{ locale: Locale }>;
}) {
  const { locale } = await params;
  const dict = getDict(locale);

  return (
    <>
      <PageHero kicker={locale === "ro" ? "Informații legale" : "Legal information"} title={dict.legal.termsTitle} />
      <section className="bg-white py-14 lg:py-20">
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          <p className="kicker text-petrol-400">
            {dict.legal.lastUpdated}: 2026-06-11
          </p>
          {content[locale].map((section) => (
            <section key={section.heading} className="mt-10">
              <h2 className="font-display text-xl font-bold text-petrol-950">{section.heading}</h2>
              {section.paragraphs.map((p, i) => (
                <p key={i} className="mt-4 text-sm leading-relaxed text-petrol-800/90">
                  {p}
                </p>
              ))}
            </section>
          ))}
        </div>
      </section>
    </>
  );
}
