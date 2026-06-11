import type { Locale } from "./i18n";

export interface BlogPost {
  slug: string;
  date: string;
  readingMinutes: number;
  title: Record<Locale, string>;
  excerpt: Record<Locale, string>;
  /** secțiuni: titlu opțional + paragrafe */
  sections: { heading?: Record<Locale, string>; paragraphs: Record<Locale, string>[] }[];
}

export const blogPosts: BlogPost[] = [
  {
    slug: "cum-alegeti-uleiul-de-motor-potrivit",
    date: "2026-05-12",
    readingMinutes: 6,
    title: {
      ro: "Cum alegeți uleiul de motor potrivit: ghid tehnic pe scurt",
      en: "How to choose the right motor oil: a short technical guide",
    },
    excerpt: {
      ro: "Vâscozitate SAE, clase ACEA și API, aprobări de producător — ce înseamnă fiecare și cum le citiți corect, ca să alegeți exact uleiul care se pretează motorului dumneavoastră.",
      en: "SAE viscosity, ACEA and API classes, manufacturer approvals — what each one means and how to read them correctly, so you choose exactly the oil suited to your engine.",
    },
    sections: [
      {
        paragraphs: [
          {
            ro: "Cea mai frecventă întrebare pe care o primim este: „Care este tipul de ulei care se pretează cel mai bine necesității mele?” Răspunsul corect nu pleacă de la brand, ci de la trei elemente tehnice: vâscozitatea SAE, clasa de performanță și aprobarea producătorului autovehiculului.",
            en: "The most frequent question we receive is: “Which oil type is best suited to my needs?” The correct answer does not start from a brand, but from three technical elements: SAE viscosity, the performance class and the vehicle manufacturer's approval.",
          },
        ],
      },
      {
        heading: { ro: "1. Vâscozitatea SAE (ex. 5W-30)", en: "1. SAE viscosity (e.g. 5W-30)" },
        paragraphs: [
          {
            ro: "Prima cifră, urmată de „W” (winter), descrie comportamentul la rece: cu cât este mai mică, cu atât uleiul curge mai ușor la pornirea de iarnă. A doua cifră descrie vâscozitatea la temperatura de funcționare. Un 5W-30 protejează bine la pornire și păstrează filmul de ulei la cald — de aceea este una dintre cele mai răspândite clase pentru autoturismele moderne.",
            en: "The first number, followed by “W” (winter), describes cold behaviour: the lower it is, the more easily the oil flows at winter start-up. The second number describes viscosity at operating temperature. A 5W-30 protects well at start-up and maintains the oil film when hot — which is why it is one of the most common grades for modern cars.",
          },
          {
            ro: "Important: nu alegeți o vâscozitate „mai groasă” doar pentru că motorul are rulaj mare. Motoarele moderne au toleranțe strânse și pompe de ulei dimensionate pentru clasa prescrisă de producător.",
            en: "Important: do not pick a “thicker” viscosity just because the engine has high mileage. Modern engines have tight tolerances and oil pumps sized for the grade prescribed by the manufacturer.",
          },
        ],
      },
      {
        heading: { ro: "2. Clasele ACEA și API", en: "2. ACEA and API classes" },
        paragraphs: [
          {
            ro: "Clasele ACEA (Europa) și API (SUA) descriu nivelul de performanță. Pentru autoturisme, literele care contează cel mai des sunt ACEA A/B (motoare fără filtru de particule) și ACEA C — uleiuri low-SAPS, obligatorii pentru motoarele cu DPF sau GPF. Un C3, de exemplu, are conținut redus de cenușă sulfatată, fosfor și sulf, protejând filtrul de particule.",
            en: "ACEA (Europe) and API (US) classes describe the performance level. For passenger cars, the letters that matter most often are ACEA A/B (engines without particulate filter) and ACEA C — low-SAPS oils, mandatory for engines with DPF or GPF. A C3, for instance, has reduced sulphated ash, phosphorus and sulphur content, protecting the particulate filter.",
          },
          {
            ro: "Folosirea unui ulei A3/B4 clasic într-un motor cu DPF înfundă filtrul în timp — o greșeală costisitoare pe care o vedem des și pe care o puteți evita cu o simplă întrebare adresată nouă.",
            en: "Using a classic A3/B4 oil in an engine with a DPF clogs the filter over time — a costly mistake we see often, and one you can avoid simply by asking us.",
          },
        ],
      },
      {
        heading: { ro: "3. Aprobarea producătorului (OEM)", en: "3. The manufacturer (OEM) approval" },
        paragraphs: [
          {
            ro: "Criteriul decisiv: norme precum VW 504.00/507.00, MB 229.51, BMW LL-04, RN17 sau dexos2 sunt teste suplimentare impuse de constructorii auto. Dacă manualul mașinii cere o normă, uleiul ales trebuie să o dețină — nu doar „să corespundă”. În catalogul nostru, aprobările sunt afișate la fiecare produs.",
            en: "The decisive criterion: norms such as VW 504.00/507.00, MB 229.51, BMW LL-04, RN17 or dexos2 are additional tests imposed by car manufacturers. If your car's manual requires a norm, the chosen oil must hold it — not merely “meet” it. In our catalogue, approvals are displayed on every product.",
          },
          {
            ro: "Nu găsiți norma în manual sau nu sunteți siguri? Folosiți calculatorul nostru de compatibilitate pentru o recomandare orientativă sau sunați-ne — consilierea tehnică este inclusă în preț.",
            en: "Can't find the norm in the manual, or not sure? Use our compatibility calculator for an indicative recommendation, or call us — technical advice is included in the price.",
          },
        ],
      },
    ],
  },
  {
    slug: "intervale-de-schimb-ulei",
    date: "2026-04-02",
    readingMinutes: 5,
    title: {
      ro: "Intervale de schimb ulei: ce recomandăm și de ce",
      en: "Oil change intervals: what we recommend and why",
    },
    excerpt: {
      ro: "Long-life sau interval fix? Kilometri sau luni? Cum stabiliți corect intervalul de schimb în funcție de regimul real de exploatare — pentru autoturisme, flote și utilaje.",
      en: "Long-life or fixed interval? Kilometres or months? How to set the change interval correctly based on real operating conditions — for cars, fleets and machinery.",
    },
    sections: [
      {
        paragraphs: [
          {
            ro: "Intervalul de schimb din manual este calculat pentru condiții „normale” de exploatare. Realitatea românească — trafic urban intens, drumuri scurte, praf, remorcare — încadrează majoritatea autovehiculelor la regim „sever”, pentru care producătorii înșiși recomandă înjumătățirea intervalului.",
            en: "The change interval in the manual is calculated for “normal” operating conditions. Real-world use — heavy urban traffic, short trips, dust, towing — places most vehicles under the “severe” regime, for which manufacturers themselves recommend halving the interval.",
          },
        ],
      },
      {
        heading: { ro: "Reperele practice pe care le recomandăm", en: "The practical benchmarks we recommend" },
        paragraphs: [
          {
            ro: "Pentru autoturisme cu ulei convențional sau semisintetic: 8.000–10.000 km sau 12 luni, oricare survine prima. Pentru uleiuri full synthetic cu aprobare long-life, în regim preponderent extraurban: 15.000 km. Pentru regim urban sever, taxi sau livrări: 7.500 km chiar și cu ulei premium.",
            en: "For cars running conventional or semi-synthetic oil: 8,000–10,000 km or 12 months, whichever comes first. For full synthetic oils with a long-life approval, in mostly extra-urban use: 15,000 km. For severe urban use, taxi or delivery work: 7,500 km even with premium oil.",
          },
          {
            ro: "Pentru utilaje agricole și industriale, contează orele de funcționare, nu kilometrii: tipic 250–500 ore pentru motor, conform cărții tehnice, și analize periodice de ulei pentru circuitele hidraulice mari, unde schimbul complet este costisitor.",
            en: "For agricultural and industrial machinery, operating hours matter, not kilometres: typically 250–500 hours for the engine, per the technical manual, plus periodic oil analyses for large hydraulic circuits, where a full change is costly.",
          },
        ],
      },
      {
        heading: { ro: "De ce contează și luni, nu doar kilometri", en: "Why months matter, not just kilometres" },
        paragraphs: [
          {
            ro: "Uleiul îmbătrânește și static: oxidare, condens, diluție cu combustibil la drumuri scurte. Un autoturism care rulează 5.000 km pe an are nevoie de schimb anual, chiar dacă „nu a atins” intervalul de kilometri. La fel, schimbați întotdeauna filtrul de ulei odată cu uleiul — un filtru colmatat deschide supapa de bypass și lasă uleiul nefiltrat în motor.",
            en: "Oil also ages statically: oxidation, condensation, fuel dilution on short trips. A car driving 5,000 km a year needs an annual change even if it “hasn't reached” the kilometre interval. Likewise, always replace the oil filter together with the oil — a clogged filter opens the bypass valve and lets unfiltered oil into the engine.",
          },
          {
            ro: "La VITCAROIL găsiți uleiul și filtrul potrivit din aceeași comandă — inclusiv referințe HIFI Filter identificate după codul piesei sau după utilaj.",
            en: "At VITCAROIL you get the right oil and filter in the same order — including HIFI Filter references identified by part code or by machinery.",
          },
        ],
      },
    ],
  },
  {
    slug: "uleiuri-hidraulice-hlp-vs-hvlp",
    date: "2026-03-10",
    readingMinutes: 5,
    title: {
      ro: "Uleiuri hidraulice HLP vs HVLP: ce alegeți în industrie și agricultură",
      en: "HLP vs HVLP hydraulic oils: what to choose in industry and agriculture",
    },
    excerpt: {
      ro: "Diferența dintre HLP și HVLP decide cât de bine lucrează utilajul iarna și cât durează pompa hidraulică. Ghid practic de selecție, cu clasele ISO VG explicate.",
      en: "The difference between HLP and HVLP decides how well your machinery works in winter and how long the hydraulic pump lasts. A practical selection guide, with ISO VG classes explained.",
    },
    sections: [
      {
        paragraphs: [
          {
            ro: "Pentru clienții noștri din industrie și agricultură, uleiul hidraulic este la fel de important ca cel de motor — și ales adesea mai superficial. Două litere fac diferența: HLP și HVLP, definite de standardul DIN 51524.",
            en: "For our clients in industry and agriculture, hydraulic oil is just as important as engine oil — and often chosen more superficially. Two letters make the difference: HLP and HVLP, defined by the DIN 51524 standard.",
          },
        ],
      },
      {
        heading: { ro: "HLP — standardul pentru instalații în interior", en: "HLP — the standard for indoor systems" },
        paragraphs: [
          {
            ro: "HLP (DIN 51524-2) conține aditivi anti-uzură, anti-coroziune și anti-oxidare. Este alegerea corectă pentru prese, mașini-unelte și instalații care lucrează în hală, la temperatură relativ constantă. Clasa ISO VG (32, 46, 68) se alege după recomandarea producătorului pompei — VG 46 fiind cea mai uzuală.",
            en: "HLP (DIN 51524-2) contains anti-wear, anti-corrosion and anti-oxidation additives. It is the right choice for presses, machine tools and systems operating indoors at relatively constant temperatures. The ISO VG class (32, 46, 68) is chosen per the pump manufacturer's recommendation — VG 46 being the most common.",
          },
        ],
      },
      {
        heading: { ro: "HVLP — pentru utilaje care lucrează afară", en: "HVLP — for machinery working outdoors" },
        paragraphs: [
          {
            ro: "HVLP (DIN 51524-3) adaugă un indice de vâscozitate ridicat: uleiul rămâne suficient de fluid la −20 °C și suficient de „gros” la +80 °C. Pentru tractoare, combine, excavatoare și orice utilaj care pornește iarna în frig și lucrează vara în plin soare, HVLP nu este un moft, ci o asigurare pentru pompă și distribuitoare.",
            en: "HVLP (DIN 51524-3) adds a high viscosity index: the oil stays fluid enough at −20 °C and “thick” enough at +80 °C. For tractors, combines, excavators and any machinery that starts cold in winter and works in full summer sun, HVLP is not a luxury but insurance for the pump and valves.",
          },
          {
            ro: "Regulă practică: utilaj în hală → HLP; utilaj în câmp sau pe șantier → HVLP. Și în ambele cazuri: filtrare corespunzătoare — completăm orice livrare de ulei hidraulic cu filtrele HIFI potrivite (presiune, retur, aspirație).",
            en: "Rule of thumb: machinery indoors → HLP; machinery in the field or on site → HVLP. And in both cases: proper filtration — we complement any hydraulic oil delivery with the right HIFI filters (pressure, return, suction).",
          },
          {
            ro: "Aveți un parc mixt de utilaje? Cereți o ofertă: livrăm de la bidoane de 20 L până la butoaie de 205 L, cu transportul inclus în preț, direct la sediul dumneavoastră.",
            en: "Running a mixed machinery fleet? Request a quote: we deliver from 20 L drums up to 205 L barrels, transport included in the price, straight to your premises.",
          },
        ],
      },
    ],
  },
];

export function getPost(slug: string) {
  return blogPosts.find((p) => p.slug === slug);
}
