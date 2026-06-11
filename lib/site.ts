/**
 * Date centrale ale firmei — sursa unică de adevăr pentru întregul site.
 *
 * ⚠️ ÎNAINTE DE LANSARE: valorile marcate cu [PLACEHOLDER] trebuie înlocuite
 * cu datele reale ale firmei (nu au fost furnizate în chestionar).
 */

export const site = {
  legalName: "S.C. VITCAROIL S.R.L.",
  brandName: "VITCAROIL",
  foundedYear: 2009,

  // [PLACEHOLDER] — înlocuiți cu domeniul real după achiziție
  url: "https://vitcaroil.ro",

  // [PLACEHOLDER] — număr de telefon real al firmei
  phone: "+40 700 000 000",
  phoneHref: "tel:+40700000000",

  // [PLACEHOLDER] — adresă de email reală
  email: "office@vitcaroil.ro",

  // [PLACEHOLDER] — număr WhatsApp real (format internațional, fără spații)
  whatsapp: "40700000000",

  // [PLACEHOLDER] — profil Instagram real
  instagram: "https://www.instagram.com/vitcaroil",

  // [PLACEHOLDER] — CUI și nr. Registrul Comerțului reale
  cui: "RO00000000",
  regCom: "J00/0000/2009",

  headquarters: "Str. Dragoș Vodă nr. 29, cam. 1",
  workpoint: "Str. Tecuci nr. 153",

  schedule: "08:00 – 16:00",
  scheduleDays: { ro: "Luni – Vineri", en: "Monday – Friday" },

  courier: "FAN Courier",
} as const;

export function whatsappLink(message: string) {
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`;
}
