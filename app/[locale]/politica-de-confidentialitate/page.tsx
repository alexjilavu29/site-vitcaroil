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
  return { title: dict.legal.privacyTitle };
}

const content: Record<Locale, { heading: string; paragraphs: string[] }[]> = {
  ro: [
    {
      heading: "1. Operatorul de date",
      paragraphs: [
        `${site.legalName}, cu sediul social în ${site.headquarters}, CUI ${site.cui}, înregistrată la Registrul Comerțului sub nr. ${site.regCom} (denumită în continuare „VITCAROIL”), prelucrează datele cu caracter personal în conformitate cu Regulamentul (UE) 2016/679 (GDPR) și cu legislația națională aplicabilă.`,
      ],
    },
    {
      heading: "2. Ce date prelucrăm și cum",
      paragraphs: [
        "Acest site este unul de prezentare: nu utilizează conturi de utilizator, nu procesează plăți online și nu stochează datele introduse în formularul de cerere de ofertă. Cererea de ofertă se transmite direct prin aplicația dumneavoastră de WhatsApp sau email, către canalele noastre oficiale de contact.",
        "Atunci când ne contactați telefonic, prin WhatsApp sau email, prelucrăm datele pe care ni le furnizați voluntar (nume, date de contact, conținutul solicitării) exclusiv în scopul de a vă răspunde la solicitare și de a întocmi oferta cerută — temei juridic: demersuri precontractuale la cererea persoanei vizate (art. 6 alin. 1 lit. b GDPR).",
        "Pentru clienții care plasează comenzi, prelucrăm datele necesare facturării și livrării (date de identificare, adresă de livrare, date fiscale pentru persoane juridice) — temei juridic: executarea contractului și obligațiile legale de facturare și arhivare.",
      ],
    },
    {
      heading: "3. Destinatari și transferuri",
      paragraphs: [
        `Datele pot fi transmise, strict în măsura necesară, către: firma de curierat (${site.courier}) pentru livrarea comenzilor, furnizorii de servicii contabile și autoritățile publice, atunci când legea o impune. Nu vindem și nu închiriem datele dumneavoastră către terți și nu le transferăm în afara Spațiului Economic European.`,
      ],
    },
    {
      heading: "4. Durata de stocare",
      paragraphs: [
        "Datele aferente corespondenței comerciale se păstrează pe durata necesară soluționării solicitării și pe perioada colaborării. Documentele financiar-contabile se arhivează conform termenelor legale (în prezent, 5 ani pentru documentele justificative, conform Codului fiscal).",
      ],
    },
    {
      heading: "5. Drepturile dumneavoastră",
      paragraphs: [
        "Beneficiați de dreptul de acces, rectificare, ștergere, restricționare a prelucrării, portabilitate a datelor, opoziție, precum și de dreptul de a nu face obiectul unei decizii bazate exclusiv pe prelucrare automată. Pentru exercitarea acestor drepturi, ne puteți contacta la " +
          `${site.email} sau ${site.phone}.`,
        "Aveți, de asemenea, dreptul de a depune o plângere la Autoritatea Națională de Supraveghere a Prelucrării Datelor cu Caracter Personal (ANSPDCP) — www.dataprotection.ro.",
      ],
    },
    {
      heading: "6. Cookie-uri",
      paragraphs: [
        "Site-ul nu utilizează cookie-uri de marketing sau de urmărire. Pot fi utilizate exclusiv tehnologii strict necesare funcționării site-ului, care nu necesită consimțământ conform legislației în vigoare.",
      ],
    },
  ],
  en: [
    {
      heading: "1. Data controller",
      paragraphs: [
        `${site.legalName}, with its registered office at ${site.headquarters}, fiscal code ${site.cui}, registered with the Trade Register under no. ${site.regCom} (hereinafter "VITCAROIL"), processes personal data in accordance with Regulation (EU) 2016/679 (GDPR) and applicable national legislation.`,
      ],
    },
    {
      heading: "2. What data we process and how",
      paragraphs: [
        "This is a presentation website: it does not use user accounts, does not process online payments and does not store the data entered in the quote request form. The quote request is sent directly through your own WhatsApp or email application, to our official contact channels.",
        "When you contact us by phone, WhatsApp or email, we process the data you voluntarily provide (name, contact details, the content of your request) exclusively in order to respond to your request and prepare the requested offer — legal basis: pre-contractual steps at the data subject's request (art. 6(1)(b) GDPR).",
        "For clients placing orders, we process the data necessary for invoicing and delivery (identification data, delivery address, fiscal data for legal entities) — legal basis: contract performance and legal invoicing and archiving obligations.",
      ],
    },
    {
      heading: "3. Recipients and transfers",
      paragraphs: [
        `Data may be shared, strictly to the extent necessary, with: the courier company (${site.courier}) for order delivery, accounting service providers and public authorities where required by law. We do not sell or rent your data to third parties and do not transfer it outside the European Economic Area.`,
      ],
    },
    {
      heading: "4. Storage period",
      paragraphs: [
        "Commercial correspondence data is kept for the period necessary to resolve the request and for the duration of the collaboration. Financial-accounting documents are archived according to legal terms (currently 5 years for supporting documents, per the Fiscal Code).",
      ],
    },
    {
      heading: "5. Your rights",
      paragraphs: [
        `You have the right of access, rectification, erasure, restriction of processing, data portability, objection, as well as the right not to be subject to a decision based solely on automated processing. To exercise these rights, contact us at ${site.email} or ${site.phone}.`,
        "You also have the right to lodge a complaint with the Romanian National Supervisory Authority for Personal Data Processing (ANSPDCP) — www.dataprotection.ro.",
      ],
    },
    {
      heading: "6. Cookies",
      paragraphs: [
        "The site does not use marketing or tracking cookies. Only technologies strictly necessary for the operation of the site may be used, which do not require consent under current legislation.",
      ],
    },
  ],
};

export default async function PrivacyPage({
  params,
}: {
  params: Promise<{ locale: Locale }>;
}) {
  const { locale } = await params;
  const dict = getDict(locale);

  return (
    <>
      <PageHero kicker="GDPR" title={dict.legal.privacyTitle} />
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
