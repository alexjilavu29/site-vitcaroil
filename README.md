# VITCAROIL — Site de prezentare

Site de prezentare pentru **S.C. VITCAROIL S.R.L.** — distribuție de lubrifianți
și accesorii auto, din 2009. Construit pe baza chestionarului de brand completat
de beneficiar.

## Stack tehnic

- **Next.js 16** (App Router, pagini 100% generate static)
- **React 19** + **TypeScript**
- **Tailwind CSS 4**
- Fonturi: Space Grotesk (titluri), Inter (text), IBM Plex Mono (etichete tehnice)
- Fără bază de date și fără backend — conținutul este definit în `lib/`

## Structură

| Cale | Conținut |
| --- | --- |
| `lib/site.ts` | Datele firmei (telefon, email, adrese, CUI…) — **sursa unică de adevăr** |
| `lib/i18n.ts` | Toate textele site-ului, în română și engleză |
| `lib/products.ts` | Catalogul de produse și categoriile |
| `lib/compatibility.ts` | Datele calculatorului de compatibilitate |
| `lib/blog.ts` | Articolele de blog tehnic |
| `app/[locale]/…` | Paginile site-ului (`/ro` implicit, `/en` pentru engleză) |

Pagini: Acasă · Produse (filtrare, căutare avansată, comparare) ·
Compatibilitate (recomandare ulei după marcă) · Servicii (+ FAQ) · Despre noi ·
Blog tehnic · Contact (cerere de ofertă prin WhatsApp/email) · Termeni · GDPR.

## Rulare locală

```bash
npm install
npm run dev      # http://localhost:3000 → redirecționează către /ro
npm run build    # build de producție
```

## Publicare pe Vercel

Proiectul este gata de publicare pe Vercel fără nicio configurare suplimentară:

1. Importați repository-ul în [vercel.com/new](https://vercel.com/new).
2. Vercel detectează automat Next.js — păstrați setările implicite (build:
   `next build`).
3. După lansare, adăugați domeniul real în proiect și actualizați `url` în
   `lib/site.ts`.

Toate paginile sunt generate static la build, deci site-ul se servește din CDN.

## ⚠️ Înainte de lansare — date de înlocuit

Chestionarul nu a inclus următoarele date; pe site sunt folosite valori
**placeholder**, centralizate în `lib/site.ts`:

- [ ] Numărul de telefon real (`phone`, `phoneHref`, `whatsapp`)
- [ ] Adresa de email reală (`email`)
- [ ] CUI și nr. Registrul Comerțului (`cui`, `regCom`) — apar și pe paginile legale
- [ ] Profilul real de Instagram (`instagram`)
- [ ] Domeniul web real (`url`) — folosit pentru SEO (sitemap, metadata)
- [ ] Localitatea pentru cele două adrese, dacă se dorește afișată
- [ ] Testimonialele din `lib/i18n.ts` sunt redactate pe baza chestionarului —
      de confirmat/înlocuit cu citate reale de la clienți
