import type { Locale } from "./i18n";

export type CategoryId =
  | "motor-oils"
  | "hydraulic-oils"
  | "additives"
  | "filters"
  | "body-parts"
  | "consumables";

export interface Category {
  id: CategoryId;
  label: Record<Locale, string>;
  short: Record<Locale, string>;
}

export const categories: Category[] = [
  {
    id: "motor-oils",
    label: { ro: "Uleiuri de motor", en: "Motor oils" },
    short: {
      ro: "Pentru autoturisme, vehicule comerciale și utilaje — de la full synthetic la mineral.",
      en: "For cars, commercial vehicles and machinery — from full synthetic to mineral.",
    },
  },
  {
    id: "hydraulic-oils",
    label: { ro: "Uleiuri hidraulice", en: "Hydraulic oils" },
    short: {
      ro: "HLP și HVLP pentru industrie și agricultură, în ambalaje de la 20 L la butoi.",
      en: "HLP and HVLP for industry and agriculture, in packs from 20 L to drums.",
    },
  },
  {
    id: "additives",
    label: { ro: "Aditivi ulei", en: "Oil additives" },
    short: {
      ro: "Tratamente pentru ulei și combustibil, pentru protecție și curățare.",
      en: "Oil and fuel treatments, for protection and cleaning.",
    },
  },
  {
    id: "filters",
    label: { ro: "Filtre", en: "Filters" },
    short: {
      ro: "Filtre de ulei, aer, combustibil și hidraulice — partener direct HIFI Filter.",
      en: "Oil, air, fuel and hydraulic filters — direct HIFI Filter partner.",
    },
  },
  {
    id: "body-parts",
    label: { ro: "Piese de caroserie", en: "Body parts" },
    short: {
      ro: "Elemente de caroserie și optică auto, disponibile la comandă specială.",
      en: "Body panels and automotive lighting, available on special order.",
    },
  },
  {
    id: "consumables",
    label: { ro: "Consumabile", en: "Consumables" },
    short: {
      ro: "Antigel, AdBlue, lichid de parbriz, vaseline și spray-uri tehnice.",
      en: "Antifreeze, AdBlue, screen wash, greases and technical sprays.",
    },
  },
];

export interface Product {
  id: string;
  code: string;
  name: string;
  brand: string;
  category: CategoryId;
  viscosity?: string;
  specs: string[];
  packs: string[];
  featured?: boolean;
  desc: Record<Locale, string>;
  /** etichete pentru căutare și pentru calculatorul de compatibilitate */
  tags: string[];
}

export const products: Product[] = [
  // ——— Uleiuri de motor ———
  {
    id: "eni-isint-5w30",
    code: "VIT-ENI-5301",
    name: "Eni i-Sint 5W-30",
    brand: "ENI",
    category: "motor-oils",
    viscosity: "5W-30",
    specs: ["ACEA C3", "API SN", "MB 229.51", "BMW LL-04", "VW 505.00/505.01"],
    packs: ["1 L", "4 L", "5 L", "60 L", "205 L"],
    featured: true,
    desc: {
      ro: "Ulei sintetic mid-SAPS pentru motoare benzină și diesel cu filtru de particule. Contract direct cu producătorul — Enilive Austria GmbH Viena.",
      en: "Mid-SAPS synthetic oil for petrol and diesel engines with particulate filter. Direct manufacturer contract — Enilive Austria GmbH Vienna.",
    },
    tags: ["dpf", "c3", "vw", "bmw", "mercedes", "diesel", "benzina"],
  },
  {
    id: "eni-isint-tech-0w30",
    code: "VIT-ENI-0302",
    name: "Eni i-Sint Tech 0W-30",
    brand: "ENI",
    category: "motor-oils",
    viscosity: "0W-30",
    specs: ["ACEA C2", "API SN", "PSA B71 2290"],
    packs: ["1 L", "5 L", "60 L"],
    featured: true,
    desc: {
      ro: "Ulei full synthetic de înaltă performanță, cu economie de combustibil, recomandat pentru motorizări moderne PSA și nu numai.",
      en: "High-performance full synthetic oil with fuel economy benefits, recommended for modern PSA engines and beyond.",
    },
    tags: ["c2", "psa", "peugeot", "citroen", "fuel economy"],
  },
  {
    id: "eni-isigma-10w40",
    code: "VIT-ENI-1043",
    name: "Eni i-Sigma Top MS 10W-40",
    brand: "ENI",
    category: "motor-oils",
    viscosity: "10W-40",
    specs: ["ACEA E6/E7", "API CI-4", "MB 228.51", "MAN M3477"],
    packs: ["20 L", "60 L", "205 L"],
    featured: true,
    desc: {
      ro: "Ulei semisintetic low-SAPS pentru vehicule comerciale grele și flote cu sisteme de post-tratare a gazelor (DPF/SCR).",
      en: "Low-SAPS semi-synthetic oil for heavy commercial vehicles and fleets with exhaust after-treatment systems (DPF/SCR).",
    },
    tags: ["camion", "truck", "flota", "e6", "e7", "man", "utilaje"],
  },
  {
    id: "repsol-elite-5w40",
    code: "VIT-REP-5404",
    name: "Repsol Elite Evolution 5W-40",
    brand: "REPSOL",
    category: "motor-oils",
    viscosity: "5W-40",
    specs: ["ACEA A3/B4", "API SN/CF", "VW 502.00/505.00", "MB 229.5"],
    packs: ["1 L", "4 L", "5 L", "208 L"],
    desc: {
      ro: "Ulei 100% sintetic pentru motoare benzină și diesel de înaltă performanță, cu protecție excelentă la pornirea la rece.",
      en: "100% synthetic oil for high-performance petrol and diesel engines, with excellent cold-start protection.",
    },
    tags: ["a3", "b4", "vw", "mercedes", "benzina", "diesel"],
  },
  {
    id: "repsol-giant-10w40",
    code: "VIT-REP-1045",
    name: "Repsol Giant 9630 LS-LL 10W-40",
    brand: "REPSOL",
    category: "motor-oils",
    viscosity: "10W-40",
    specs: ["ACEA E6/E9", "API CK-4", "Volvo VDS-4.5", "Scania Low Ash"],
    packs: ["20 L", "208 L"],
    desc: {
      ro: "Ulei low-SAPS long-life pentru camioane și utilaje grele, cu intervale de schimb extinse și protecție a sistemelor DPF.",
      en: "Low-SAPS long-life oil for trucks and heavy machinery, with extended drain intervals and DPF system protection.",
    },
    tags: ["camion", "truck", "flota", "volvo", "scania", "utilaje", "agricultura"],
  },
  {
    id: "castrol-edge-5w30",
    code: "VIT-CAS-5306",
    name: "Castrol EDGE 5W-30 LL",
    brand: "CASTROL",
    category: "motor-oils",
    viscosity: "5W-30",
    specs: ["ACEA C3", "VW 504.00/507.00", "MB 229.51", "BMW LL-04"],
    packs: ["1 L", "4 L", "5 L"],
    desc: {
      ro: "Ulei full synthetic cu tehnologie Fluid Titanium, dedicat motorizărilor VAG cu intervale long-life și filtru de particule.",
      en: "Full synthetic oil with Fluid Titanium technology, dedicated to VAG long-life engines with particulate filters.",
    },
    tags: ["vw", "audi", "skoda", "seat", "long life", "dpf", "c3"],
  },
  {
    id: "castrol-magnatec-10w40",
    code: "VIT-CAS-1047",
    name: "Castrol Magnatec 10W-40 A3/B4",
    brand: "CASTROL",
    category: "motor-oils",
    viscosity: "10W-40",
    specs: ["ACEA A3/B4", "API SN", "VW 501.01/505.00", "MB 226.5"],
    packs: ["1 L", "4 L"],
    desc: {
      ro: "Ulei semisintetic cu molecule inteligente care aderă la suprafețele motorului, pentru protecție la pornire pe motorizări mai vechi.",
      en: "Semi-synthetic oil with intelligent molecules that cling to engine surfaces, protecting older engines at start-up.",
    },
    tags: ["a3", "b4", "motoare vechi", "benzina", "diesel"],
  },
  {
    id: "hexol-synline-5w40",
    code: "VIT-HEX-5408",
    name: "Hexol Synline UltraDiesel 5W-40",
    brand: "HEXOL",
    category: "motor-oils",
    viscosity: "5W-40",
    specs: ["ACEA A3/B4", "API CF", "VW 502.00/505.00"],
    packs: ["1 L", "4 L", "5 L", "20 L", "208 L"],
    desc: {
      ro: "Ulei sintetic românesc cu raport calitate-preț excelent, potrivit pentru parcuri auto diverse și exploatare intensă.",
      en: "Romanian synthetic oil with an excellent quality-price ratio, suited to mixed fleets and intensive use.",
    },
    tags: ["diesel", "flota", "pret", "a3", "b4"],
  },
  {
    id: "hexol-15w40",
    code: "VIT-HEX-1549",
    name: "Hexol Super Diesel 15W-40",
    brand: "HEXOL",
    category: "motor-oils",
    viscosity: "15W-40",
    specs: ["ACEA A3/B3/E2", "API CG-4/SJ"],
    packs: ["4 L", "5 L", "20 L", "208 L"],
    desc: {
      ro: "Ulei mineral multigrad pentru motoare diesel aspirate sau turbo, foarte solicitat pentru utilaje agricole și industriale.",
      en: "Multigrade mineral oil for naturally aspirated or turbo diesel engines, in high demand for agricultural and industrial machinery.",
    },
    tags: ["tractor", "agricultura", "utilaje", "mineral", "diesel"],
  },
  {
    id: "valvoline-maxlife-10w40",
    code: "VIT-VAL-1040",
    name: "Valvoline MaxLife 10W-40",
    brand: "VALVOLINE",
    category: "motor-oils",
    viscosity: "10W-40",
    specs: ["ACEA A3/B4", "API SN/CF", "MB 229.1", "VW 501.01/505.00"],
    packs: ["1 L", "4 L", "5 L"],
    desc: {
      ro: "Formulat special pentru motoare cu rulaj de peste 100.000 km: agenți de reîmprospătare a garniturilor și protecție anti-uzură.",
      en: "Specially formulated for engines past 100,000 km: seal conditioners and anti-wear protection.",
    },
    tags: ["rulaj mare", "high mileage", "motoare vechi"],
  },
  {
    id: "valvoline-synpower-5w30",
    code: "VIT-VAL-5301",
    name: "Valvoline SynPower FE 5W-30",
    brand: "VALVOLINE",
    category: "motor-oils",
    viscosity: "5W-30",
    specs: ["ACEA A5/B5", "API SL/CF", "Ford WSS-M2C913-C/D"],
    packs: ["1 L", "4 L", "5 L"],
    desc: {
      ro: "Ulei full synthetic cu economie de combustibil, recomandat în special pentru motorizările Ford și aplicații A5/B5.",
      en: "Full synthetic fuel-economy oil, especially recommended for Ford engines and A5/B5 applications.",
    },
    tags: ["ford", "a5", "b5", "fuel economy"],
  },
  {
    id: "eneos-premium-0w20",
    code: "VIT-ENS-0202",
    name: "ENEOS Premium Ultra 0W-20",
    brand: "ENEOS",
    category: "motor-oils",
    viscosity: "0W-20",
    specs: ["API SP", "ILSAC GF-6A"],
    packs: ["1 L", "4 L"],
    desc: {
      ro: "Ulei japonez full synthetic de ultimă generație pentru motorizări asiatice moderne și hibride: Toyota, Honda, Mazda, Suzuki.",
      en: "Latest-generation Japanese full synthetic oil for modern Asian and hybrid engines: Toyota, Honda, Mazda, Suzuki.",
    },
    tags: ["toyota", "honda", "mazda", "hibrid", "asiatic", "japonez"],
  },
  {
    id: "eneos-hyper-5w30",
    code: "VIT-ENS-5303",
    name: "ENEOS Hyper 5W-30",
    brand: "ENEOS",
    category: "motor-oils",
    viscosity: "5W-30",
    specs: ["ACEA C2/C3", "API SN"],
    packs: ["1 L", "4 L"],
    desc: {
      ro: "Ulei full synthetic compatibil DPF pentru autoturisme asiatice și europene, cu stabilitate termică ridicată.",
      en: "DPF-compatible full synthetic oil for Asian and European cars, with high thermal stability.",
    },
    tags: ["hyundai", "kia", "nissan", "dpf", "c2", "c3"],
  },

  // ——— Uleiuri hidraulice ———
  {
    id: "eni-oso-46",
    code: "VIT-ENI-H461",
    name: "Eni OSO 46",
    brand: "ENI",
    category: "hydraulic-oils",
    viscosity: "ISO VG 46",
    specs: ["DIN 51524-2 HLP", "ISO 11158 HM", "Denison HF-0/HF-2"],
    packs: ["20 L", "60 L", "205 L"],
    featured: true,
    desc: {
      ro: "Ulei hidraulic HLP anti-uzură pentru instalații industriale și utilaje — produsul nostru vedetă pe segmentul hidraulic, livrat direct de la producător.",
      en: "HLP anti-wear hydraulic oil for industrial systems and machinery — our flagship hydraulic product, supplied straight from the manufacturer.",
    },
    tags: ["hlp", "industrie", "utilaje", "excavator", "hidraulic"],
  },
  {
    id: "eni-arnica-46",
    code: "VIT-ENI-H462",
    name: "Eni Arnica 46",
    brand: "ENI",
    category: "hydraulic-oils",
    viscosity: "ISO VG 46",
    specs: ["DIN 51524-3 HVLP", "ISO 11158 HV"],
    packs: ["20 L", "205 L"],
    featured: true,
    desc: {
      ro: "Ulei hidraulic HVLP cu indice de vâscozitate ridicat, pentru utilaje care lucrează în exterior, la variații mari de temperatură — ideal în agricultură și construcții.",
      en: "High viscosity-index HVLP hydraulic oil for machinery operating outdoors under wide temperature swings — ideal in agriculture and construction.",
    },
    tags: ["hvlp", "agricultura", "constructii", "tractor", "iarna", "hidraulic"],
  },
  {
    id: "hexol-hlp-46",
    code: "VIT-HEX-H463",
    name: "Hexol HLP 46",
    brand: "HEXOL",
    category: "hydraulic-oils",
    viscosity: "ISO VG 46",
    specs: ["DIN 51524-2 HLP"],
    packs: ["10 L", "20 L", "208 L"],
    desc: {
      ro: "Ulei hidraulic HLP la preț concurențial, pentru instalații hidraulice uzuale din industrie și ateliere.",
      en: "Competitively priced HLP hydraulic oil for common hydraulic systems in industry and workshops.",
    },
    tags: ["hlp", "industrie", "pret", "hidraulic"],
  },
  {
    id: "repsol-telex-hvlp-46",
    code: "VIT-REP-H464",
    name: "Repsol Telex HVLP 46",
    brand: "REPSOL",
    category: "hydraulic-oils",
    viscosity: "ISO VG 46",
    specs: ["DIN 51524-3 HVLP", "Denison HF-0"],
    packs: ["20 L", "208 L"],
    desc: {
      ro: "Ulei hidraulic premium cu indice de vâscozitate ridicat pentru echipamente solicitate, cu filtrabilitate excelentă.",
      en: "Premium high viscosity-index hydraulic oil for demanding equipment, with excellent filterability.",
    },
    tags: ["hvlp", "industrie", "utilaje", "hidraulic"],
  },

  // ——— Aditivi ———
  {
    id: "aditiv-ulei-antiuzura",
    code: "VIT-ADT-0011",
    name: "Aditiv ulei anti-uzură",
    brand: "Diverse branduri",
    category: "additives",
    specs: ["Tratament anti-fricțiune", "Compatibil benzină & diesel"],
    packs: ["250 ml", "300 ml"],
    desc: {
      ro: "Tratament pentru reducerea fricțiunii și a uzurii motorului. Branduri disponibile în funcție de stoc — cereți o recomandare.",
      en: "Treatment for reducing engine friction and wear. Brands available depending on stock — ask for a recommendation.",
    },
    tags: ["tratament", "protectie", "motor"],
  },
  {
    id: "aditiv-curatare-motor",
    code: "VIT-ADT-0012",
    name: "Aditiv curățare motor (engine flush)",
    brand: "Diverse branduri",
    category: "additives",
    specs: ["Curățare înainte de schimbul de ulei", "Benzină & diesel"],
    packs: ["300 ml", "500 ml"],
    desc: {
      ro: "Soluție de curățare internă a motorului, utilizată înainte de schimbul de ulei pentru eliminarea depunerilor.",
      en: "Internal engine cleaning solution, used before the oil change to remove deposits.",
    },
    tags: ["flush", "curatare", "schimb ulei"],
  },

  // ——— Filtre ———
  {
    id: "hifi-filtre-ulei",
    code: "VIT-HIF-FO21",
    name: "HIFI Filter — filtre de ulei",
    brand: "HIFI Filter",
    category: "filters",
    specs: ["Gama SO", "Auto, camioane, utilaje agricole și industriale"],
    packs: ["La bucată", "Set flotă"],
    featured: true,
    desc: {
      ro: "Filtre de ulei pentru orice aplicație — identificăm referința corectă după codul piesei sau după utilaj. Partener direct HIFI Filter.",
      en: "Oil filters for any application — we identify the correct reference by part code or machinery. Direct HIFI Filter partner.",
    },
    tags: ["filtru ulei", "so", "utilaje", "camion", "auto"],
  },
  {
    id: "hifi-filtre-aer",
    code: "VIT-HIF-FA22",
    name: "HIFI Filter — filtre de aer",
    brand: "HIFI Filter",
    category: "filters",
    specs: ["Gama SA", "Auto, agricol, industrial"],
    packs: ["La bucată", "Set flotă"],
    featured: true,
    desc: {
      ro: "Filtre de aer cu eficiență ridicată de reținere, pentru autovehicule și utilaje care lucrează în medii cu praf.",
      en: "High-efficiency air filters for vehicles and machinery operating in dusty environments.",
    },
    tags: ["filtru aer", "sa", "agricultura", "praf"],
  },
  {
    id: "hifi-filtre-combustibil",
    code: "VIT-HIF-FC23",
    name: "HIFI Filter — filtre de combustibil",
    brand: "HIFI Filter",
    category: "filters",
    specs: ["Gama SN", "Diesel & benzină, separatoare de apă"],
    packs: ["La bucată", "Set flotă"],
    desc: {
      ro: "Filtre de combustibil și separatoare de apă pentru protecția sistemelor de injecție moderne.",
      en: "Fuel filters and water separators protecting modern injection systems.",
    },
    tags: ["filtru combustibil", "sn", "diesel", "injectie"],
  },
  {
    id: "hifi-filtre-hidraulice",
    code: "VIT-HIF-FH24",
    name: "HIFI Filter — filtre hidraulice",
    brand: "HIFI Filter",
    category: "filters",
    specs: ["Gama SH", "Instalații hidraulice industriale și mobile"],
    packs: ["La bucată", "Set utilaj"],
    featured: true,
    desc: {
      ro: "Filtre hidraulice de presiune, retur și aspirație — completarea firească a gamei noastre de uleiuri hidraulice.",
      en: "Pressure, return and suction hydraulic filters — the natural complement to our hydraulic oil range.",
    },
    tags: ["filtru hidraulic", "sh", "industrie", "utilaje"],
  },

  // ——— Piese de caroserie ———
  {
    id: "piese-caroserie",
    code: "VIT-CAR-0031",
    name: "Elemente de caroserie",
    brand: "Diverse branduri",
    category: "body-parts",
    specs: ["Aripi, bări, capote, grile", "La comandă specială"],
    packs: ["La bucată"],
    desc: {
      ro: "Elemente de caroserie pentru o gamă largă de autoturisme, aduse la comandă specială. Spuneți-ne marca, modelul și anul — ne ocupăm noi de rest.",
      en: "Body panels for a wide range of cars, sourced on special order. Tell us the make, model and year — we handle the rest.",
    },
    tags: ["aripa", "bara", "capota", "caroserie", "comanda speciala"],
  },
  {
    id: "optica-auto",
    code: "VIT-CAR-0032",
    name: "Optică auto",
    brand: "Diverse branduri",
    category: "body-parts",
    specs: ["Faruri, stopuri, lămpi semnalizare", "La comandă specială"],
    packs: ["La bucată"],
    desc: {
      ro: "Faruri și stopuri cu certificare de calitate, disponibile la comandă specială, cu termen de livrare comunicat ferm.",
      en: "Quality-certified headlights and tail lights, available on special order, with a firm communicated delivery time.",
    },
    tags: ["far", "stop", "lampa", "optica"],
  },

  // ——— Consumabile ———
  {
    id: "antigel-concentrat",
    code: "VIT-CON-0041",
    name: "Antigel concentrat G12/G13",
    brand: "Diverse branduri",
    category: "consumables",
    specs: ["Concentrat sau gata preparat", "Protecție până la −38 °C"],
    packs: ["1 L", "5 L", "20 L", "60 L"],
    desc: {
      ro: "Antigel pe bază de etilenglicol cu inhibitori organici (OAT), pentru autoturisme și utilaje.",
      en: "Ethylene-glycol antifreeze with organic inhibitors (OAT), for cars and machinery.",
    },
    tags: ["antigel", "racire", "iarna", "g12"],
  },
  {
    id: "adblue",
    code: "VIT-CON-0042",
    name: "AdBlue®",
    brand: "Diverse branduri",
    category: "consumables",
    specs: ["ISO 22241", "Pentru sisteme SCR"],
    packs: ["10 L", "20 L", "210 L", "IBC 1000 L"],
    desc: {
      ro: "Soluție AdBlue conformă ISO 22241 pentru autoturisme diesel, camioane și utilaje agricole cu sistem SCR — inclusiv în vrac pentru flote.",
      en: "ISO 22241-compliant AdBlue for diesel cars, trucks and agricultural machinery with SCR systems — including bulk supply for fleets.",
    },
    tags: ["adblue", "scr", "diesel", "flota", "vrac"],
  },
  {
    id: "lichid-parbriz",
    code: "VIT-CON-0043",
    name: "Lichid de parbriz (vară / iarnă)",
    brand: "Diverse branduri",
    category: "consumables",
    specs: ["Vară: degresant insecte", "Iarnă: până la −21 °C"],
    packs: ["2 L", "5 L", "25 L"],
    desc: {
      ro: "Lichid de spălare parbriz pentru toate sezoanele, disponibil și în ambalaje mari pentru parcuri auto.",
      en: "All-season windscreen washer fluid, also available in large packs for fleets.",
    },
    tags: ["parbriz", "iarna", "vara"],
  },
  {
    id: "vaselina-spray",
    code: "VIT-CON-0044",
    name: "Vaseline tehnice & spray-uri",
    brand: "Diverse branduri",
    category: "consumables",
    specs: ["Vaselină litiu / cupru / grafit", "Spray-uri degripante și de contact"],
    packs: ["400 g", "4,5 kg", "spray 400 ml"],
    desc: {
      ro: "Unsori multifuncționale și spray-uri tehnice pentru întreținerea auto și industrială.",
      en: "Multi-purpose greases and technical sprays for automotive and industrial maintenance.",
    },
    tags: ["vaselina", "spray", "degripant", "intretinere"],
  },
];

export const brands = [
  "ENI",
  "REPSOL",
  "CASTROL",
  "HEXOL",
  "VALVOLINE",
  "ENEOS",
  "HIFI Filter",
] as const;

export function getCategory(id: CategoryId): Category {
  return categories.find((c) => c.id === id)!;
}
