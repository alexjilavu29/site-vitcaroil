import type { Locale } from "./i18n";

export interface CompatEntry {
  id: string;
  make: Record<Locale, string>;
  viscosity: string;
  specs: string[];
  note: Record<Locale, string>;
  /** id-urile produselor recomandate din lib/products.ts */
  productIds: string[];
}

/**
 * Recomandări orientative pe baza specificațiilor uzuale ale producătorilor.
 * Recomandarea exactă depinde de motorizare, an și condiții de exploatare —
 * de aceea fiecare rezultat trimite către consilierea tehnică.
 */
export const compatEntries: CompatEntry[] = [
  {
    id: "vw-group",
    make: { ro: "Volkswagen / Audi / Škoda / SEAT", en: "Volkswagen / Audi / Škoda / SEAT" },
    viscosity: "5W-30",
    specs: ["VW 504.00 / 507.00 (long-life)", "VW 502.00 / 505.00 (motorizări mai vechi)"],
    note: {
      ro: "Pentru motorizările cu intervale long-life și DPF se impune norma VW 504.00/507.00; pentru cele mai vechi este suficientă 502.00/505.00.",
      en: "Long-life engines with DPF require the VW 504.00/507.00 norm; older engines only need 502.00/505.00.",
    },
    productIds: ["castrol-edge-5w30", "eni-isint-5w30", "repsol-elite-5w40"],
  },
  {
    id: "bmw",
    make: { ro: "BMW / MINI", en: "BMW / MINI" },
    viscosity: "5W-30 / 0W-30",
    specs: ["BMW Longlife-04", "ACEA C3"],
    note: {
      ro: "Motorizările diesel cu filtru de particule necesită obligatoriu aprobarea LL-04 (low-SAPS).",
      en: "Diesel engines with particulate filters strictly require the LL-04 (low-SAPS) approval.",
    },
    productIds: ["eni-isint-5w30", "castrol-edge-5w30"],
  },
  {
    id: "mercedes",
    make: { ro: "Mercedes-Benz", en: "Mercedes-Benz" },
    viscosity: "5W-30 / 5W-40",
    specs: ["MB 229.51 / 229.52 (DPF)", "MB 229.5 (fără DPF)"],
    note: {
      ro: "Verificați fișa MB Betriebsstoff-Vorschriften a motorizării; pentru DPF folosiți exclusiv 229.51/229.52.",
      en: "Check the engine's MB Betriebsstoff-Vorschriften sheet; with DPF use exclusively 229.51/229.52.",
    },
    productIds: ["eni-isint-5w30", "repsol-elite-5w40"],
  },
  {
    id: "renault-dacia",
    make: { ro: "Renault / Dacia", en: "Renault / Dacia" },
    viscosity: "5W-30",
    specs: ["RN 0700 (benzină)", "RN 0710 / RN17 (diesel)"],
    note: {
      ro: "Motorizările diesel dCi cu DPF de generație recentă cer norma RN17 — întrebați-ne înainte de schimb.",
      en: "Recent-generation dCi diesels with DPF require the RN17 norm — ask us before changing the oil.",
    },
    productIds: ["eni-isint-5w30", "eneos-hyper-5w30"],
  },
  {
    id: "ford",
    make: { ro: "Ford", en: "Ford" },
    viscosity: "5W-30 / 5W-20",
    specs: ["Ford WSS-M2C913-C/D", "WSS-M2C948-B (EcoBoost 1.0)"],
    note: {
      ro: "Motoarele EcoBoost 1.0 folosesc 5W-20 (M2C948-B); restul gamei merge în general pe 5W-30 A5/B5.",
      en: "1.0 EcoBoost engines use 5W-20 (M2C948-B); the rest of the range generally runs 5W-30 A5/B5.",
    },
    productIds: ["valvoline-synpower-5w30"],
  },
  {
    id: "opel",
    make: { ro: "Opel", en: "Opel" },
    viscosity: "5W-30 / 0W-20",
    specs: ["dexos2", "dexos1 Gen2 (benzină recentă)"],
    note: {
      ro: "Modelele după 2010 cer în general dexos2; benzinarele recente pot cere dexos1 Gen2 0W-20.",
      en: "Post-2010 models generally require dexos2; recent petrol engines may require dexos1 Gen2 0W-20.",
    },
    productIds: ["eni-isint-5w30", "eneos-hyper-5w30"],
  },
  {
    id: "psa",
    make: { ro: "Peugeot / Citroën / DS", en: "Peugeot / Citroën / DS" },
    viscosity: "0W-30 / 5W-30",
    specs: ["PSA B71 2290 (ACEA C2)", "PSA B71 2312 (0W-30)"],
    note: {
      ro: "Motorizările PureTech și BlueHDi cer uleiuri C2 cu aprobare PSA — vâscozitatea exactă depinde de an.",
      en: "PureTech and BlueHDi engines require C2 oils with PSA approval — the exact viscosity depends on the year.",
    },
    productIds: ["eni-isint-tech-0w30", "eneos-hyper-5w30"],
  },
  {
    id: "toyota",
    make: { ro: "Toyota / Lexus", en: "Toyota / Lexus" },
    viscosity: "0W-20 / 5W-30",
    specs: ["API SP / ILSAC GF-6", "ACEA C2 (diesel)"],
    note: {
      ro: "Hibridele și benzinarele recente folosesc 0W-20 sau chiar 0W-16; diesel-urile europene merg pe C2 5W-30.",
      en: "Recent hybrids and petrol engines use 0W-20 or even 0W-16; European diesels run C2 5W-30.",
    },
    productIds: ["eneos-premium-0w20", "eneos-hyper-5w30"],
  },
  {
    id: "hyundai-kia",
    make: { ro: "Hyundai / Kia", en: "Hyundai / Kia" },
    viscosity: "5W-30 / 0W-20",
    specs: ["ACEA C2/C3", "API SN/SP"],
    note: {
      ro: "Diesel-urile CRDi cu DPF cer ACEA C3; benzinarele GDI recente preferă 0W-20 / 0W-30 fuel economy.",
      en: "CRDi diesels with DPF require ACEA C3; recent GDI petrol engines prefer 0W-20 / 0W-30 fuel economy oils.",
    },
    productIds: ["eneos-hyper-5w30", "eneos-premium-0w20"],
  },
  {
    id: "fiat",
    make: { ro: "Fiat / Alfa Romeo", en: "Fiat / Alfa Romeo" },
    viscosity: "5W-40 / 5W-30",
    specs: ["Fiat 9.55535-S2", "Fiat 9.55535-S1 (C2)"],
    note: {
      ro: "MultiJet-urile cu DPF folosesc S1 (C2 5W-30); benzinarele clasice merg pe S2 5W-40.",
      en: "MultiJet engines with DPF use S1 (C2 5W-30); classic petrol engines run S2 5W-40.",
    },
    productIds: ["repsol-elite-5w40", "eni-isint-tech-0w30"],
  },
  {
    id: "volvo",
    make: { ro: "Volvo", en: "Volvo" },
    viscosity: "0W-20 / 5W-30",
    specs: ["VCC RBS0-2AE (0W-20)", "ACEA A5/B5 / C3"],
    note: {
      ro: "Motorizările Drive-E cer 0W-20 VCC; generațiile anterioare folosesc A5/B5 sau C3 în funcție de DPF.",
      en: "Drive-E engines require 0W-20 VCC; earlier generations use A5/B5 or C3 depending on DPF.",
    },
    productIds: ["valvoline-synpower-5w30", "eni-isint-5w30"],
  },
  {
    id: "trucks",
    make: { ro: "Camioane & vehicule comerciale", en: "Trucks & commercial vehicles" },
    viscosity: "10W-40",
    specs: ["ACEA E6/E7 sau E9", "MB 228.51, MAN M3477, Volvo VDS-4.5"],
    note: {
      ro: "Pentru flote cu Euro VI și sisteme SCR/DPF recomandăm uleiuri low-SAPS E6/E9 cu intervale extinse.",
      en: "For Euro VI fleets with SCR/DPF systems we recommend low-SAPS E6/E9 oils with extended drain intervals.",
    },
    productIds: ["eni-isigma-10w40", "repsol-giant-10w40"],
  },
  {
    id: "agriculture",
    make: { ro: "Utilaje agricole (tractoare, combine)", en: "Agricultural machinery (tractors, combines)" },
    viscosity: "15W-40 / 10W-40 + ISO VG 46",
    specs: ["ACEA E7 / API CI-4 (motor)", "HVLP 46 (hidraulic)"],
    note: {
      ro: "Pe lângă uleiul de motor, verificați și circuitul hidraulic: pentru lucrul în exterior recomandăm HVLP cu indice de vâscozitate ridicat, plus filtrele aferente HIFI.",
      en: "Besides engine oil, check the hydraulic circuit too: for outdoor work we recommend high viscosity-index HVLP, plus the matching HIFI filters.",
    },
    productIds: ["hexol-15w40", "eni-arnica-46", "hifi-filtre-hidraulice", "hifi-filtre-aer"],
  },
  {
    id: "industrial",
    make: { ro: "Echipamente industriale & hidraulice", en: "Industrial & hydraulic equipment" },
    viscosity: "ISO VG 32 / 46 / 68",
    specs: ["DIN 51524-2 HLP", "DIN 51524-3 HVLP"],
    note: {
      ro: "Pentru instalații în hală alegeti HLP; pentru echipamente expuse la variații de temperatură, HVLP. Vă ajutăm cu selecția clasei ISO VG corecte.",
      en: "Choose HLP for indoor systems; HVLP for equipment exposed to temperature swings. We help you select the correct ISO VG class.",
    },
    productIds: ["eni-oso-46", "repsol-telex-hvlp-46", "hexol-hlp-46", "hifi-filtre-hidraulice"],
  },
];
