// PL ↔ NL path pairs. NL lives under /nl. Language is chosen manually only —
// never redirect by browser language, IP or Accept-Language.
export type Lang = "pl" | "nl";

export const PL_TO_NL: Record<string, string> = {
  "/": "/nl",
  "/oferta": "/nl/aanbod",
  "/cennik": "/nl/prijzen",
  "/studio": "/nl/studio",
  "/realizacje": "/nl/projecten",
  "/o-nas": "/nl/over-mij",
  "/faq": "/nl/veelgestelde-vragen",
  "/blog": "/nl/blog",
  "/kontakt": "/nl/contact",
  "/voucher": "/nl/cadeaubon",
  "/produkcja-cd": "/nl/cd-productie",
  "/regulamin": "/nl/algemene-voorwaarden",
  "/polityka-prywatnosci": "/nl/privacybeleid",
};
export const NL_TO_PL: Record<string, string> = Object.fromEntries(
  Object.entries(PL_TO_NL).map(([pl, nl]) => [nl, pl]),
);

const clean = (p: string) => p.replace(/\/+$/, "") || "/";

export const langFromPath = (path: string): Lang => (/^\/nl(\/|$)/.test(path) ? "nl" : "pl");

/** Returns { pl, nl } for a path that exists in both languages, else null. */
export const pairForPath = (path: string): { pl: string; nl: string } | null => {
  const p = clean(path);
  if (PL_TO_NL[p]) return { pl: p, nl: PL_TO_NL[p] };
  if (NL_TO_PL[p]) return { pl: NL_TO_PL[p], nl: p };
  const plCd = p.match(/^\/produkcja-cd\/(?!sukces$)([^/]+)$/);
  if (plCd) return { pl: p, nl: `/nl/cd-productie/${plCd[1]}` };
  const nlCd = p.match(/^\/nl\/cd-productie\/([^/]+)$/);
  if (nlCd) return { pl: `/produkcja-cd/${nlCd[1]}`, nl: p };
  return null;
};

/** Link target for the language switcher: the counterpart page, or that language's home. */
export const switchTarget = (path: string, to: Lang) => {
  const pair = pairForPath(path);
  if (pair) return pair[to];
  return to === "nl" ? "/nl" : "/";
};

// Dutch UI chrome — only texts approved in Janusz's copy (v4, 5.12.2026).
export const NL = {
  nav: [
    { name: "Home", href: "/nl" },
    { name: "Aanbod", href: "/nl/aanbod" },
    { name: "Prijzen", href: "/nl/prijzen" },
    { name: "Studio", href: "/nl/studio" },
    { name: "Cd-productie", href: "/nl/cd-productie" },
    { name: "Over mij", href: "/nl/over-mij" },
    { name: "Cadeaubon", href: "/nl/cadeaubon" },
  ],
  book: "Boek een sessie //",
  bookMobile: "Boek een sessie",
  footerSlogan: "Opnamestudio in Venlo. Van idee tot een af nummer.",
  footerPagesTitle: "Pagina's",
  footerPages: [
    { name: "Home", href: "/nl" },
    { name: "Aanbod", href: "/nl/aanbod" },
    { name: "Studio", href: "/nl/studio" },
    { name: "Cd-productie", href: "/nl/cd-productie" },
    { name: "Over mij", href: "/nl/over-mij" },
    { name: "Contact", href: "/nl/contact" },
  ],
  footerMoreTitle: "Meer",
  footerMore: [
    { name: "Prijzen", href: "/nl/prijzen" },
    { name: "Cadeaubon 🎁", href: "/nl/cadeaubon" },
    { name: "Blog", href: "/nl/blog" },
    { name: "Veelgestelde vragen", href: "/nl/veelgestelde-vragen" },
  ],
  hoursTitle: "Openingstijden",
  hours: "ma t/m do 18:00–22:00, vr t/m zo 09:00–22:30",
  phoneLabel: "Telefoon",
  phone: "06 5893 5803",
  whatsappLabel: "WhatsApp",
  whatsapp: "06 1762 2791",
  whatsappHref: "https://wa.me/31617622791",
  emailLabel: "E-mail",
  region: "Muziekstudio in Venlo, Noord-Limburg.",
  terms: "Algemene voorwaarden",
  privacy: "Privacybeleid",
  credit: "Simonszymczak.nl Websites | Marketing | Nederland",
  notFoundMaybe: "Misschien zoek je:",
  notFound: "Deze pagina bestaat niet (meer).",
  backHome: "Terug naar de homepage",
  placeholder: "Nederlandse tekst in voorbereiding.",
};

export const LANG_SWITCH_LABEL = "Zmień język / Taal wijzigen";

