export const locales = ["ro", "en"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "ro";

const ro = {
  langName: "Română",
  nav: {
    home: "Acasă",
    products: "Produse",
    compatibility: "Compatibilitate",
    services: "Servicii",
    about: "Despre noi",
    blog: "Blog tehnic",
    contact: "Contact",
  },
  cta: {
    callNow: "Sună acum",
    requestQuote: "Cere ofertă",
    seeProducts: "Vezi produsele",
    findOil: "Găsiți uleiul potrivit",
    readMore: "Citiți mai departe",
    allArticles: "Toate articolele",
    contactUs: "Contactați-ne",
    writeWhatsApp: "Scrieți-ne pe WhatsApp",
    sendEmail: "Trimiteți un email",
  },
  hero: {
    kicker: "Distribuție de lubrifianți și accesorii auto · din 2009",
    title1: "Lubrifiantul potrivit.",
    title2: "Livrat prompt.",
    subtitle:
      "VITCAROIL este partenerul serios de business pentru industrie, agricultură, service-uri auto și șoferi. Diversitate de produse adaptată necesității dumneavoastră, promptitudine la prețuri concurențiale.",
    quote: "„Mergi acolo, că sigur vei găsi.”",
    quoteAttribution: "— așa ne recomandă clienții noștri",
    statYears: "ani pe piață",
    statBrands: "branduri de top",
    statCategories: "categorii de produse",
    statClients: "clienți stabili și mulțumiți",
    scrollHint: "Derulați",
  },
  brandsStrip: {
    kicker: "Branduri din portofoliu",
    note: "Contract direct cu producătorul: Enilive Austria GmbH Viena — Sucursala București · HIFI Filter",
  },
  values: {
    kicker: "De ce VITCAROIL",
    title: "Un partener serios de business, nu doar un furnizor",
    items: [
      {
        title: "Promptitudine la prețuri concurențiale",
        text: "Livrăm rapid — inclusiv la urgențe — cu autovehiculele proprii sau prin FAN Courier, la prețuri corecte, stabilite transparent în funcție de cantitate.",
      },
      {
        title: "Colaborare pe termen lung",
        text: "Construim relații, nu doar tranzacții. Clienții noștri stabili și mulțumiți de colaborare sunt cea mai importantă realizare a firmei.",
      },
      {
        title: "Diversitate adaptată necesității",
        text: "Indiferent de tip sau brand, găsim produsul căutat. Gama acoperă uleiuri de motor și hidraulice, aditivi, filtre, piese de caroserie și consumabile.",
      },
      {
        title: "Implicare în a găsi soluții",
        text: "Consiliere tehnică inclusă în preț: vă recomandăm exact lubrifiantul care se pretează necesității dumneavoastră, cu garanția calității produsului.",
      },
    ],
  },
  categories: {
    kicker: "Gama de produse",
    title: "Șase categorii. Un singur punct de aprovizionare.",
    subtitle:
      "Stocul se adaptează permanent în funcție de vânzări și de cerințele clienților. Nu promovăm produse fără garanție sau de calitate incertă.",
  },
  partnerships: {
    kicker: "Parteneriate directe",
    title: "Produse vedetă, direct de la producător",
    eni: {
      title: "ENI · Enilive Austria GmbH Viena — Sucursala București",
      text: "Contract direct cu producătorul pentru gama completă de lubrifianți ENI: uleiuri de motor i-Sint, uleiuri hidraulice OSO și Arnica. Trasabilitate completă și garanția originii produsului.",
    },
    hifi: {
      title: "HIFI Filter",
      text: "Partener direct HIFI Filter S.R.L. pentru filtre de ulei, aer, combustibil și hidraulice — soluții de filtrare pentru auto, industrie și utilaje agricole.",
    },
  },
  segments: {
    kicker: "Pentru cine lucrăm",
    title: "B2B și B2C, cu aceeași seriozitate",
    b2b: {
      title: "Companii și instituții",
      text: "Persoane juridice din industrie, agricultură și service-uri auto. Oferte personalizate pentru cantități mari, factură cu plată la termen sau bilet la ordin, livrare inclusă în preț.",
      bullets: [
        "Prețuri diferențiate în funcție de cantitate",
        "Factură cu plată la termen / bilet la ordin",
        "Livrare directă cu autovehiculele proprii sau FAN Courier",
        "Consiliere tehnică și comenzi speciale incluse în preț",
      ],
    },
    b2c: {
      title: "Șoferi și pasionați auto",
      text: "La magazinul nostru găsiți uleiuri, filtre și consumabile pentru autoturismul dumneavoastră, cu bon fiscal și recomandări tehnice exacte, fără costuri suplimentare.",
      bullets: [
        "Recomandarea uleiului potrivit pentru mașina dumneavoastră",
        "Branduri de top: ENI, REPSOL, CASTROL, HEXOL, VALVOLINE, ENEOS",
        "Bon fiscal, garanție și politică de retur",
        "Program: Luni – Vineri, 08:00 – 16:00",
      ],
    },
  },
  steps: {
    kicker: "Cum lucrăm",
    title: "De la cerere la livrare, în trei pași",
    items: [
      {
        title: "Ne contactați",
        text: "Telefonic, pe WhatsApp sau prin email. Ne spuneți ce căutați — sau ce utilaj ori autovehicul aveți, iar noi identificăm produsul potrivit.",
      },
      {
        title: "Primiți oferta",
        text: "Preț corect, stabilit în funcție de cantitate, cu discount pentru volume mari și condiții de plată adaptate: bon fiscal sau factură cu plată la termen.",
      },
      {
        title: "Livrăm prompt",
        text: "Cu autovehiculele din dotare sau prin FAN Courier, cu transportul inclus în preț. La urgențe, promptitudinea livrării face diferența.",
      },
    ],
  },
  testimonials: {
    kicker: "Clienți stabili, mulțumiți de colaborare",
    title: "Ce spun partenerii noștri",
    items: [
      {
        quote:
          "Indiferent de tip sau brand, au găsit întotdeauna produsul căutat. «Mergi acolo, că sigur vei găsi» — exact asta le spun și eu partenerilor mei.",
        author: "Administrator, service auto partener",
      },
      {
        quote:
          "Promptitudinea livrării în funcție de urgențele apărute este reală. Pentru utilajele noastre, asta înseamnă zile de lucru salvate.",
        author: "Director tehnic, exploatație agricolă",
      },
      {
        quote:
          "Colaborăm de ani buni: prețuri concurențiale, termene de plată corecte și consiliere tehnică exactă, de fiecare dată.",
        author: "Manager achiziții, companie industrială",
      },
    ],
  },
  finalCta: {
    title: "Aveți nevoie de lubrifiantul potrivit?",
    text: "Sunați-ne acum sau cereți o ofertă — vă răspundem prompt, cu o recomandare tehnică exactă și un preț concurențial.",
  },
  catalog: {
    title: "Catalog de produse",
    kicker: "Uleiuri · Aditivi · Filtre · Piese · Consumabile",
    intro:
      "Catalog de prezentare — prețurile se stabilesc pe bază de ofertă, în funcție de cantitate. Stocul și gama se adaptează permanent cerințelor; dacă nu găsiți un produs, contactați-ne: sigur îl găsim.",
    searchPlaceholder: "Căutați după denumire, cod produs, brand sau specificație…",
    filterCategory: "Categorie",
    filterBrand: "Brand",
    filterViscosity: "Vâscozitate",
    all: "Toate",
    results: "produse",
    noResults: "Niciun produs nu corespunde căutării.",
    noResultsHint:
      "Gama noastră reală este mult mai largă decât catalogul online — contactați-ne și găsim produsul căutat, indiferent de tip sau brand.",
    clearFilters: "Resetați filtrele",
    compare: "Compară",
    comparing: "În comparație",
    compareTitle: "Comparație produse",
    compareEmpty: "Selectați 2–3 produse pentru a le compara.",
    compareOpen: "Compară produsele",
    compareClear: "Golește",
    specLabel: "Specificații",
    packsLabel: "Ambalaje",
    codeLabel: "Cod",
    brandLabel: "Brand",
    categoryLabel: "Categorie",
    viscosityLabel: "Vâscozitate",
    featured: "Parteneriat direct",
    askForIt: "Cereți ofertă pentru acest produs",
    close: "Închide",
  },
  compatibility: {
    title: "Calculator de compatibilitate",
    kicker: "Recomandare de ulei după marca mașinii",
    intro:
      "Selectați marca autovehiculului sau tipul de utilaj și vă recomandăm clasa de vâscozitate și specificațiile potrivite, împreună cu produsele compatibile din gama noastră.",
    selectMake: "Selectați marca / tipul de utilaj",
    recommendationFor: "Recomandare pentru",
    viscosity: "Vâscozitate recomandată",
    specs: "Specificații / aprobări uzuale",
    note: "Observații",
    matchingProducts: "Produse compatibile din gama noastră",
    disclaimer:
      "Recomandare orientativă, pe baza specificațiilor uzuale ale producătorilor. Pentru o recomandare exactă — în funcție de motorizare, anul fabricației și condițiile de exploatare — contactați-ne: consilierea tehnică este inclusă în preț.",
    emptyState:
      "Alegeți o marcă din listă pentru a vedea recomandarea noastră.",
    ctaTitle: "Nu găsiți marca dumneavoastră?",
    ctaText:
      "Sunați-ne sau scrieți-ne pe WhatsApp — vă recomandăm uleiul potrivit pentru orice autovehicul sau utilaj.",
  },
  services: {
    title: "Servicii",
    kicker: "Incluse în preț, nu plătite separat",
    intro:
      "Dincolo de produse, oferim serviciile care fac dintr-un furnizor un partener: livrare, consiliere tehnică și comenzi speciale — toate incluse în preț.",
    items: [
      {
        title: "Livrare promptă",
        text: "Livrare directă cu autovehiculele din dotare sau prin FAN Courier, cu transportul inclus în preț. Promptitudinea livrării în funcție de urgențele apărute este unul dintre motivele pentru care clienții revin.",
      },
      {
        title: "Consiliere tehnică",
        text: "Vă recomandăm tipul de ulei care se pretează cel mai bine necesității dumneavoastră — pentru autoturisme, flote, utilaje agricole sau echipamente industriale. Expertiză reală, fără costuri suplimentare.",
      },
      {
        title: "Comenzi speciale",
        text: "Nu aveți produsul în catalogul nostru? Îl găsim. Mulțumirea găsirii produsului căutat, indiferent de tip sau brand, este promisiunea noastră — confirmată de clienți de peste 15 ani.",
      },
      {
        title: "Oferte pentru cantități mari",
        text: "Prețuri diferențiate pentru clienți B2B, discount în funcție de volum și condiții de plată flexibile: factură cu plată la termen sau bilet la ordin.",
      },
      {
        title: "Garanție și retur",
        text: "Toate produsele comercializate beneficiază de garanția producătorului și de politici de retur conforme legislației în vigoare. Nu comercializăm produse de calitate incertă.",
      },
      {
        title: "Stoc adaptat cerințelor",
        text: "Gama și stocul se actualizează permanent în funcție de vânzări și de cerințele clienților — ceea ce căutați astăzi se află mâine în depozit.",
      },
    ],
    faqTitle: "Întrebări frecvente",
    faqKicker: "Răspunsuri directe, fără ocolișuri",
    faq: [
      {
        q: "Ce tip de ulei se pretează cel mai bine necesității mele?",
        a: "Depinde de motorizare, anul fabricației și condițiile de exploatare. Folosiți calculatorul de compatibilitate pentru o recomandare orientativă sau contactați-ne — consilierea tehnică este inclusă în preț.",
      },
      {
        q: "Care este prețul în funcție de cantitatea cumpărată? Se oferă discount?",
        a: "Da. Prețurile se stabilesc pe bază de ofertă, diferențiat pentru clienți B2B și B2C, cu discount pentru cantități mari. Cereți o ofertă telefonic, pe WhatsApp sau prin email.",
      },
      {
        q: "Care este termenul de plată?",
        a: "Pentru persoane fizice se emite bon fiscal la achiziție. Pentru persoane juridice se emite factură, cu plată la termen sau prin bilet la ordin, conform condițiilor agreate.",
      },
      {
        q: "Se livrează marfa cu transportul inclus în preț?",
        a: "Da. Livrăm direct cu autovehiculele din dotare sau prin FAN Courier, iar transportul este inclus în preț.",
      },
      {
        q: "Oferiți garanție și politică de retur?",
        a: "Da. Toate produsele beneficiază de garanția producătorului și de politici de retur conforme legislației. Comercializăm exclusiv produse cu origine certă și garanție de calitate.",
      },
      {
        q: "Lucrați cu orice brand?",
        a: "Lucrăm cu branduri consacrate — ENI, REPSOL, CASTROL, HEXOL, VALVOLINE, ENEOS, HIFI Filter — și găsim la cerere produse de orice tip sau brand, cu condiția unei calități garantate.",
      },
    ],
  },
  about: {
    title: "Despre noi",
    kicker: "Din 2009, pe piața lubrifianților",
    storyTitle: "Partenerul serios de business",
    story1:
      "S.C. VITCAROIL S.R.L. activează din 2009 în distribuția de lubrifianți și accesorii auto și în intermedieri în comerț. Ceea ce a început ca o afacere locală a devenit, prin colaborări pe termen lung, un punct de aprovizionare de încredere pentru industrie, agricultură, service-uri auto și șoferi.",
    story2:
      "Cea mai importantă realizare a noastră nu se măsoară în cifre, ci în clienți stabili și mulțumiți de colaborare. Știm să câștigăm încrederea clientului — iar clienții fideli știu un lucru pe care un vizitator nou îl descoperă repede: promptitudinea livrării în funcție de urgențele apărute și mulțumirea găsirii produsului căutat, indiferent de tip sau brand.",
    story3:
      "Dacă un client ne recomandă mai departe, de obicei spune simplu: „Mergi acolo, că sigur vei găsi.”",
    valuesTitle: "Valorile care ne conduc",
    values: [
      { title: "Promptitudine", text: "La prețuri concurențiale, cu livrare rapidă inclusiv la urgențe." },
      { title: "Încredere", text: "Câștigăm încrederea clientului prin seriozitate și consecvență." },
      { title: "Implicare", text: "Ne implicăm în a găsi soluții, nu doar în a vinde produse." },
      { title: "Calitate garantată", text: "Nu comercializăm produse fără garanție sau de calitate incertă." },
    ],
    brandsTitle: "Branduri și parteneriate",
    brandsText:
      "Distribuim branduri consacrate — ENI, REPSOL, CASTROL, HEXOL, VALVOLINE, ENEOS — și avem contracte directe cu producătorii: Enilive Austria GmbH Viena (Sucursala București) pentru lubrifianții ENI și HIFI Filter S.R.L. pentru soluții de filtrare.",
    locationsTitle: "Unde ne găsiți",
    hqLabel: "Sediu social",
    wpLabel: "Punct de lucru (magazin & depozit)",
    scheduleLabel: "Program",
  },
  blog: {
    title: "Blog tehnic",
    kicker: "Ghiduri și articole de specialitate",
    intro:
      "Articole tehnice scrise pe înțelesul dumneavoastră: tipuri de ulei, intervale de schimb, specificații și recomandări practice din experiența noastră de distribuitor.",
    publishedOn: "Publicat",
    backToBlog: "Înapoi la blog",
    minRead: "min de citit",
    relatedCta: "Aveți o întrebare tehnică? Consilierea este inclusă în preț.",
  },
  contact: {
    title: "Contact",
    kicker: "Sunați, scrieți sau treceți pe la noi",
    intro:
      "Vă răspundem prompt — telefonic, pe WhatsApp sau prin email. Pentru oferte de preț, precizați produsul și cantitatea dorită.",
    phoneLabel: "Telefon",
    emailLabel: "Email",
    whatsappLabel: "WhatsApp",
    scheduleLabel: "Program",
    addressesLabel: "Adrese",
    hqLabel: "Sediu social",
    wpLabel: "Punct de lucru (magazin & depozit)",
    formTitle: "Cerere de ofertă",
    formIntro:
      "Completați cererea, iar noi revenim cu o ofertă fermă: preț în funcție de cantitate, discount și condiții de livrare.",
    formName: "Nume / Firmă",
    formNamePlaceholder: "Numele dumneavoastră sau al firmei",
    formType: "Tip client",
    formTypeB2C: "Persoană fizică",
    formTypeB2B: "Persoană juridică",
    formMessage: "Ce produse vă interesează?",
    formMessagePlaceholder:
      "Ex.: Ulei motor 5W-30 ACEA C3, 4 × bidon 5L; filtre ulei pentru flotă de utilaje…",
    formSendWhatsApp: "Trimiteți pe WhatsApp",
    formSendEmail: "Trimiteți prin email",
    formNote:
      "Cererea se deschide în aplicația dumneavoastră de WhatsApp sau email — nu stocăm datele pe site.",
    deliveryTitle: "Livrare",
    deliveryText:
      "Livrare directă cu autovehiculele din dotare sau prin FAN Courier, cu transportul inclus în preț.",
    paymentTitle: "Modalități de plată",
    paymentText:
      "Bon fiscal pentru persoane fizice; factură cu plată la termen sau bilet la ordin pentru persoane juridice.",
  },
  chat: {
    label: "Aveți o întrebare?",
    title: "Vă putem ajuta?",
    text: "Alegeți canalul preferat — vă răspundem prompt, în timpul programului (L–V, 08:00–16:00).",
    whatsapp: "Conversație pe WhatsApp",
    call: "Apel telefonic",
    email: "Email",
    defaultMessage: "Bună ziua! Aș dori o ofertă de preț.",
  },
  footer: {
    description:
      "Distribuție de lubrifianți și accesorii auto din 2009. Promptitudine la prețuri concurențiale, pentru industrie, agricultură, service-uri auto și șoferi.",
    navTitle: "Navigare",
    contactTitle: "Contact",
    legalTitle: "Informații legale",
    terms: "Termeni și condiții",
    privacy: "Politica de confidențialitate (GDPR)",
    anpc: "ANPC — Protecția Consumatorilor",
    anpcSal: "Soluționarea alternativă a litigiilor (SAL)",
    rights: "Toate drepturile rezervate.",
    companyData: "Date firmă",
  },
  legal: {
    termsTitle: "Termeni și condiții",
    privacyTitle: "Politica de confidențialitate",
    lastUpdated: "Ultima actualizare",
  },
  notFound: {
    title: "Pagina nu a fost găsită",
    text: "Pagina căutată nu există sau a fost mutată. Dar, ca de obicei: dacă ne căutați, sigur ne găsiți.",
    backHome: "Înapoi la pagina principală",
  },
};

type DeepStringRecord = typeof ro;
export type Dictionary = DeepStringRecord;

const en: Dictionary = {
  langName: "English",
  nav: {
    home: "Home",
    products: "Products",
    compatibility: "Compatibility",
    services: "Services",
    about: "About us",
    blog: "Technical blog",
    contact: "Contact",
  },
  cta: {
    callNow: "Call now",
    requestQuote: "Request a quote",
    seeProducts: "Browse products",
    findOil: "Find the right oil",
    readMore: "Read more",
    allArticles: "All articles",
    contactUs: "Contact us",
    writeWhatsApp: "Message us on WhatsApp",
    sendEmail: "Send an email",
  },
  hero: {
    kicker: "Lubricants & automotive parts distribution · since 2009",
    title1: "The right lubricant.",
    title2: "Delivered promptly.",
    subtitle:
      "VITCAROIL is the serious business partner for industry, agriculture, auto repair shops and drivers. A diverse product range adapted to your needs, with prompt service at competitive prices.",
    quote: "“Go there — you will surely find it.”",
    quoteAttribution: "— how our clients recommend us",
    statYears: "years on the market",
    statBrands: "leading brands",
    statCategories: "product categories",
    statClients: "loyal, satisfied clients",
    scrollHint: "Scroll",
  },
  brandsStrip: {
    kicker: "Brands in our portfolio",
    note: "Direct manufacturer contracts: Enilive Austria GmbH Vienna — Bucharest Branch · HIFI Filter",
  },
  values: {
    kicker: "Why VITCAROIL",
    title: "A serious business partner, not just a supplier",
    items: [
      {
        title: "Prompt service at competitive prices",
        text: "We deliver fast — including urgent orders — with our own vehicles or via FAN Courier, at fair prices set transparently by quantity.",
      },
      {
        title: "Long-term collaboration",
        text: "We build relationships, not just transactions. Our stable, satisfied clients are the company's most important achievement.",
      },
      {
        title: "Diversity adapted to your needs",
        text: "Whatever the type or brand, we find the product you are looking for. Our range covers motor and hydraulic oils, additives, filters, body parts and consumables.",
      },
      {
        title: "Committed to finding solutions",
        text: "Technical advice included in the price: we recommend exactly the lubricant suited to your needs, with guaranteed product quality.",
      },
    ],
  },
  categories: {
    kicker: "Product range",
    title: "Six categories. One supply point.",
    subtitle:
      "Stock continuously adapts to sales and client demand. We do not promote products without warranty or of uncertain quality.",
  },
  partnerships: {
    kicker: "Direct partnerships",
    title: "Flagship products, straight from the manufacturer",
    eni: {
      title: "ENI · Enilive Austria GmbH Vienna — Bucharest Branch",
      text: "Direct manufacturer contract for the full ENI lubricant range: i-Sint motor oils, OSO and Arnica hydraulic oils. Full traceability and guaranteed product origin.",
    },
    hifi: {
      title: "HIFI Filter",
      text: "Direct partner of HIFI Filter S.R.L. for oil, air, fuel and hydraulic filters — filtration solutions for automotive, industry and agricultural machinery.",
    },
  },
  segments: {
    kicker: "Who we work with",
    title: "B2B and B2C, with the same seriousness",
    b2b: {
      title: "Companies & institutions",
      text: "Legal entities in industry, agriculture and auto repair. Tailored offers for large quantities, invoicing with payment terms or promissory note, delivery included in the price.",
      bullets: [
        "Differentiated pricing based on quantity",
        "Invoice with payment terms / promissory note",
        "Direct delivery with our own vehicles or FAN Courier",
        "Technical advice and special orders included in the price",
      ],
    },
    b2c: {
      title: "Drivers & car enthusiasts",
      text: "At our shop you will find oils, filters and consumables for your car, with fiscal receipt and precise technical recommendations, at no extra cost.",
      bullets: [
        "The right oil recommendation for your car",
        "Top brands: ENI, REPSOL, CASTROL, HEXOL, VALVOLINE, ENEOS",
        "Fiscal receipt, warranty and return policy",
        "Opening hours: Monday – Friday, 08:00 – 16:00",
      ],
    },
  },
  steps: {
    kicker: "How we work",
    title: "From request to delivery, in three steps",
    items: [
      {
        title: "You contact us",
        text: "By phone, WhatsApp or email. Tell us what you need — or what vehicle or machinery you operate, and we identify the right product.",
      },
      {
        title: "You receive the offer",
        text: "A fair price set by quantity, with volume discounts and adapted payment terms: fiscal receipt or invoice with payment terms.",
      },
      {
        title: "We deliver promptly",
        text: "With our own vehicles or via FAN Courier, transport included in the price. When it's urgent, prompt delivery makes the difference.",
      },
    ],
  },
  testimonials: {
    kicker: "Stable clients, satisfied with the collaboration",
    title: "What our partners say",
    items: [
      {
        quote:
          "Whatever the type or brand, they have always found the product I was looking for. “Go there — you will surely find it” is exactly what I tell my own partners.",
        author: "Administrator, partner auto repair shop",
      },
      {
        quote:
          "Their delivery promptness when urgencies arise is real. For our machinery, that means workdays saved.",
        author: "Technical director, agricultural operation",
      },
      {
        quote:
          "We have worked together for years: competitive prices, fair payment terms and precise technical advice, every time.",
        author: "Procurement manager, industrial company",
      },
    ],
  },
  finalCta: {
    title: "Need the right lubricant?",
    text: "Call us now or request a quote — we respond promptly, with a precise technical recommendation and a competitive price.",
  },
  catalog: {
    title: "Product catalogue",
    kicker: "Oils · Additives · Filters · Parts · Consumables",
    intro:
      "Presentation catalogue — prices are set by quotation, depending on quantity. Stock and range continuously adapt to demand; if you cannot find a product, contact us: we will surely find it.",
    searchPlaceholder: "Search by name, product code, brand or specification…",
    filterCategory: "Category",
    filterBrand: "Brand",
    filterViscosity: "Viscosity",
    all: "All",
    results: "products",
    noResults: "No product matches your search.",
    noResultsHint:
      "Our actual range is far wider than the online catalogue — contact us and we will find the product you need, whatever the type or brand.",
    clearFilters: "Reset filters",
    compare: "Compare",
    comparing: "In comparison",
    compareTitle: "Product comparison",
    compareEmpty: "Select 2–3 products to compare them.",
    compareOpen: "Compare products",
    compareClear: "Clear",
    specLabel: "Specifications",
    packsLabel: "Pack sizes",
    codeLabel: "Code",
    brandLabel: "Brand",
    categoryLabel: "Category",
    viscosityLabel: "Viscosity",
    featured: "Direct partnership",
    askForIt: "Request a quote for this product",
    close: "Close",
  },
  compatibility: {
    title: "Compatibility calculator",
    kicker: "Oil recommendation by car make",
    intro:
      "Select your vehicle make or machinery type and we recommend the suitable viscosity grade and specifications, together with compatible products from our range.",
    selectMake: "Select the make / machinery type",
    recommendationFor: "Recommendation for",
    viscosity: "Recommended viscosity",
    specs: "Common specifications / approvals",
    note: "Notes",
    matchingProducts: "Compatible products from our range",
    disclaimer:
      "Indicative recommendation, based on common manufacturer specifications. For an exact recommendation — by engine, production year and operating conditions — contact us: technical advice is included in the price.",
    emptyState: "Choose a make from the list to see our recommendation.",
    ctaTitle: "Can't find your make?",
    ctaText:
      "Call us or message us on WhatsApp — we will recommend the right oil for any vehicle or machinery.",
  },
  services: {
    title: "Services",
    kicker: "Included in the price, not billed separately",
    intro:
      "Beyond products, we provide the services that turn a supplier into a partner: delivery, technical advice and special orders — all included in the price.",
    items: [
      {
        title: "Prompt delivery",
        text: "Direct delivery with our own vehicles or via FAN Courier, transport included in the price. Delivery promptness when urgencies arise is one of the reasons clients come back.",
      },
      {
        title: "Technical advice",
        text: "We recommend the oil type best suited to your needs — for cars, fleets, agricultural machinery or industrial equipment. Real expertise, at no extra cost.",
      },
      {
        title: "Special orders",
        text: "Product not in our catalogue? We will find it. The satisfaction of finding the product you need, whatever the type or brand, is our promise — confirmed by clients for over 15 years.",
      },
      {
        title: "Volume offers",
        text: "Differentiated B2B pricing, volume discounts and flexible payment terms: invoice with payment terms or promissory note.",
      },
      {
        title: "Warranty & returns",
        text: "All products we sell carry the manufacturer's warranty and return policies compliant with current legislation. We do not sell products of uncertain quality.",
      },
      {
        title: "Demand-driven stock",
        text: "Range and stock are continuously updated based on sales and client demand — what you are looking for today is in our warehouse tomorrow.",
      },
    ],
    faqTitle: "Frequently asked questions",
    faqKicker: "Straight answers, no detours",
    faq: [
      {
        q: "Which oil type is best suited to my needs?",
        a: "It depends on the engine, production year and operating conditions. Use the compatibility calculator for an indicative recommendation, or contact us — technical advice is included in the price.",
      },
      {
        q: "What is the price depending on quantity? Are discounts offered?",
        a: "Yes. Prices are set by quotation, differentiated for B2B and B2C clients, with discounts for large quantities. Request a quote by phone, WhatsApp or email.",
      },
      {
        q: "What are the payment terms?",
        a: "Individuals receive a fiscal receipt at purchase. Legal entities receive an invoice, with payment terms or promissory note, as agreed.",
      },
      {
        q: "Is the goods transport included in the price?",
        a: "Yes. We deliver directly with our own vehicles or via FAN Courier, and transport is included in the price.",
      },
      {
        q: "Do you offer warranty and a return policy?",
        a: "Yes. All products carry the manufacturer's warranty and return policies compliant with legislation. We sell exclusively products of certain origin with guaranteed quality.",
      },
      {
        q: "Do you work with any brand?",
        a: "We work with established brands — ENI, REPSOL, CASTROL, HEXOL, VALVOLINE, ENEOS, HIFI Filter — and on request we source products of any type or brand, provided quality is guaranteed.",
      },
    ],
  },
  about: {
    title: "About us",
    kicker: "On the lubricants market since 2009",
    storyTitle: "The serious business partner",
    story1:
      "S.C. VITCAROIL S.R.L. has been active since 2009 in lubricants and automotive parts distribution and in trade intermediation. What began as a local business has grown, through long-term collaborations, into a trusted supply point for industry, agriculture, auto repair shops and drivers.",
    story2:
      "Our most important achievement is not measured in numbers, but in stable clients satisfied with the collaboration. We know how to earn the client's trust — and loyal clients know something a new visitor discovers quickly: prompt delivery when urgencies arise, and the satisfaction of finding the product you need, whatever the type or brand.",
    story3:
      "When a client recommends us, they usually put it simply: “Go there — you will surely find it.”",
    valuesTitle: "The values that guide us",
    values: [
      { title: "Promptness", text: "At competitive prices, with fast delivery including urgent orders." },
      { title: "Trust", text: "We earn the client's trust through seriousness and consistency." },
      { title: "Commitment", text: "We commit to finding solutions, not just to selling products." },
      { title: "Guaranteed quality", text: "We do not sell products without warranty or of uncertain quality." },
    ],
    brandsTitle: "Brands & partnerships",
    brandsText:
      "We distribute established brands — ENI, REPSOL, CASTROL, HEXOL, VALVOLINE, ENEOS — and hold direct manufacturer contracts: Enilive Austria GmbH Vienna (Bucharest Branch) for ENI lubricants and HIFI Filter S.R.L. for filtration solutions.",
    locationsTitle: "Where to find us",
    hqLabel: "Registered office",
    wpLabel: "Working point (shop & warehouse)",
    scheduleLabel: "Opening hours",
  },
  blog: {
    title: "Technical blog",
    kicker: "Guides and specialist articles",
    intro:
      "Technical articles written plainly: oil types, change intervals, specifications and practical recommendations from our experience as a distributor.",
    publishedOn: "Published",
    backToBlog: "Back to blog",
    minRead: "min read",
    relatedCta: "Have a technical question? Advice is included in the price.",
  },
  contact: {
    title: "Contact",
    kicker: "Call, write or drop by",
    intro:
      "We respond promptly — by phone, WhatsApp or email. For price quotes, please specify the product and desired quantity.",
    phoneLabel: "Phone",
    emailLabel: "Email",
    whatsappLabel: "WhatsApp",
    scheduleLabel: "Opening hours",
    addressesLabel: "Addresses",
    hqLabel: "Registered office",
    wpLabel: "Working point (shop & warehouse)",
    formTitle: "Quote request",
    formIntro:
      "Fill in the request and we will come back with a firm offer: price by quantity, discount and delivery terms.",
    formName: "Name / Company",
    formNamePlaceholder: "Your name or your company's name",
    formType: "Client type",
    formTypeB2C: "Individual",
    formTypeB2B: "Company",
    formMessage: "Which products are you interested in?",
    formMessagePlaceholder:
      "E.g.: 5W-30 ACEA C3 motor oil, 4 × 5L; oil filters for a machinery fleet…",
    formSendWhatsApp: "Send via WhatsApp",
    formSendEmail: "Send via email",
    formNote:
      "The request opens in your WhatsApp or email app — we do not store your data on the site.",
    deliveryTitle: "Delivery",
    deliveryText:
      "Direct delivery with our own vehicles or via FAN Courier, transport included in the price.",
    paymentTitle: "Payment methods",
    paymentText:
      "Fiscal receipt for individuals; invoice with payment terms or promissory note for companies.",
  },
  chat: {
    label: "Have a question?",
    title: "How can we help?",
    text: "Choose your preferred channel — we respond promptly during opening hours (Mon–Fri, 08:00–16:00).",
    whatsapp: "Chat on WhatsApp",
    call: "Phone call",
    email: "Email",
    defaultMessage: "Hello! I would like a price quote.",
  },
  footer: {
    description:
      "Lubricants and automotive parts distribution since 2009. Prompt service at competitive prices, for industry, agriculture, auto repair shops and drivers.",
    navTitle: "Navigation",
    contactTitle: "Contact",
    legalTitle: "Legal information",
    terms: "Terms and conditions",
    privacy: "Privacy policy (GDPR)",
    anpc: "ANPC — Consumer Protection",
    anpcSal: "Alternative Dispute Resolution (ADR)",
    rights: "All rights reserved.",
    companyData: "Company details",
  },
  legal: {
    termsTitle: "Terms and conditions",
    privacyTitle: "Privacy policy",
    lastUpdated: "Last updated",
  },
  notFound: {
    title: "Page not found",
    text: "The page you are looking for does not exist or has been moved. But as usual: if you are looking for us, you will surely find us.",
    backHome: "Back to homepage",
  },
};

const dictionaries: Record<Locale, Dictionary> = { ro, en };

export function getDict(locale: Locale): Dictionary {
  return dictionaries[locale] ?? dictionaries[defaultLocale];
}

export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}
