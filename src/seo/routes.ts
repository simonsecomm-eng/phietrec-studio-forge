// Single source of per-route SEO. Used by <Seo> at runtime and by the build plugin
// in vite.config.ts that writes static HTML per route. Use relative imports only.
import { FAQS } from "../data/faq";
import { FAQS_NL } from "../data/faqNl";

export const SITE_URL = "https://phietrec.nl";

export interface RouteSeo {
  title: string;
  description: string;
  service?: boolean;
  faq?: boolean;
  noindex?: boolean;
}

export const ROUTE_SEO: Record<string, RouteSeo> = {
  "/": {
    title: "PhietRec – studio nagraniowe w Venlo | rap, wokal, podcast",
    description: "Studio nagraniowe PhietRec w Venlo: nagrania rap i wokali, podcasty, lektor, miks i mastering. Pn–czw 18:00–22:00, pt–nd 09:00–22:30. Zarezerwuj sesję.",
    service: true,
  },
  "/oferta": {
    title: "Oferta studia PhietRec – nagrania, miks i mastering",
    description: "Oferta PhietRec w Venlo: nagrania rap i wokali, podcasty i wywiady, lektor i audiobooki, miks i mastering oraz produkcja płyt CD. Sprawdź, co mogę zrobić.",
    service: true,
  },
  "/cennik": {
    title: "Cennik PhietRec – sesje nagraniowe i pakiety w Venlo",
    description: "Cennik studia PhietRec: Pilot wokalu 99 €, Singiel z miksem i masterem 169 €, EP 449 €, podcast 129 €/odc., karnet 10 h 420 € i wynajem studia. Ceny w euro.",
    service: true,
  },
  "/studio": {
    title: "Studio PhietRec w Venlo – sprzęt i pomieszczenie",
    description: "Zobacz studio PhietRec w Venlo: mikrofony AKG C314, interfejs Universal Audio Apollo, monitory KRK i wyciszone pomieszczenie do nagrań wokali i podcastów.",
  },
  "/realizacje": {
    title: "Realizacje PhietRec – wybrane prace ze studia w Venlo",
    description: "Wybrane realizacje studia nagraniowego PhietRec w Venlo. Portfolio prawdziwych projektów jest w przygotowaniu – zapytaj o swój projekt nagraniowy.",
  },
  "/o-nas": {
    title: "O mnie – Piotr, realizator dźwięku w PhietRec Venlo",
    description: "Poznaj Piotra, który prowadzi studio PhietRec w Venlo. Mój workflow, podejście do początkujących artystów i to, jak prowadzę sesję od pomysłu do gotowego pliku.",
  },
  "/faq": {
    title: "FAQ PhietRec – pytania o sesje nagraniowe i płatności",
    description: "Najczęstsze pytania o studio PhietRec: przygotowanie do sesji, czas nagrania singla, zaliczka, odwołania, formaty plików i czas obróbki po sesji.",
    faq: true,
  },
  "/blog": {
    title: "Blog PhietRec – porady o nagraniach, miksie i wokalu",
    description: "Blog studia PhietRec z Venlo: praktyczne porady o nagrywaniu wokali, podstawach miksu i przygotowaniu do sesji w studiu. Nowe artykuły wkrótce.",
  },
  "/kontakt": {
    title: "Kontakt i rezerwacja – PhietRec studio nagraniowe Venlo",
    description: "Zarezerwuj sesję w PhietRec: Laurens Janszoon Costerstraat 16, 5916 PS Venlo, tel. 065 893 5803, info@phietrec.nl. Pn–czw 18–22, pt–nd 9–22:30.",
  },
  "/regulamin": {
    title: "Regulamin studia nagraniowego PhietRec w Venlo",
    description: "Regulamin korzystania ze studia PhietRec: rezerwacje, zaliczki, odwołania i zmiany terminów, płatności oraz zasady przekazywania nagranych materiałów.",
  },
  "/polityka-prywatnosci": {
    title: "Polityka prywatności PhietRec – ochrona danych osobowych",
    description: "Polityka prywatności PhietRec: jakie dane zbieram przez formularze i rezerwacje, w jakim celu, jak długo je przechowuję oraz jakie prawa Ci przysługują.",
  },
  "/produkcja-cd": {
    title: "Produkcja płyt CD i winyli – PhietRec Venlo, zamów online",
    description: "Zamów tłoczenie płyt CD, DigiPaki, koperty i winyle przez PhietRec. Wybierz produkt, ustaw parametry i nakład, zobacz cenę w euro i zapłać online.",
    service: true,
  },
  "/voucher": {
    title: "Voucher prezentowy PhietRec – sesja w studiu na prezent",
    description: "Kup voucher podarunkowy do studia nagraniowego PhietRec w Venlo. Wybierz kwotę, dodaj dedykację i podaruj bliskiej osobie sesję nagraniową.",
    service: true,
  },
};

// Official NL meta from Janusz's copy (v4, 5.12.2026). Routes missing here fall back to the Polish meta.
export const NL_SEO: Record<string, RouteSeo> = {
  "/nl": { title: "Opnamestudio Venlo | PhietRec – opnemen, mixen & masteren", description: "Opnamestudio in Venlo voor rap, zang, podcasts en voice-overs. Opnemen, mixen en masteren onder één dak. Eerste sessie: 2 uur voor € 80. Ma t/m do 18:00–22:00, vr t/m zo 09:00–22:30.", service: true },
  "/nl/aanbod": { title: "Aanbod | Rap opnemen, zang, podcast & mixen – PhietRec Venlo", description: "Rap of zang opnemen in Venlo, met begeleiding. Daarnaast podcasts, voice-overs, mixen en masteren, hoesontwerp en cd-productie.", service: true },
  "/nl/prijzen": { title: "Prijzen opnamestudio Venlo | Nummer opnemen vanaf € 99 – PhietRec", description: "Wat kost een nummer opnemen in Venlo? Vocal pilot € 99 (1,5 uur, snelle mix en master), single € 169 (tot 3 uur, volledige mix en master), EP € 449. Studio huren € 30 per uur.", service: true },
  "/nl/studio": { title: "Studio & apparatuur | Muziekstudio in Venlo (Limburg) – PhietRec", description: "Bekijk de studio in Venlo: AKG C314, Universal Audio Apollo, KRK G4-monitoren, dbx. Openingstijden: ma t/m do 18:00–22:00, vr t/m zo 09:00–22:30." },
  "/nl/over-mij": { title: "Over mij | Piotr, geluidstechnicus bij PhietRec in Venlo", description: "Ik ben Piotr en ik run PhietRec, een opnamestudio in Venlo. Sessies in het Engels of Pools, van eerste take tot af nummer." },
  "/nl/veelgestelde-vragen": { title: "Veelgestelde vragen | Opnamestudio PhietRec Venlo", description: "Wat neem je mee, wat kost een nummer, hoe werkt de aanbetaling, en kun je de studio huren? Antwoorden van PhietRec in Venlo.", faq: true },
  "/nl/contact": { title: "Contact & boeken | Opnamestudio PhietRec, Venlo", description: "Boek een sessie of stel je vraag. PhietRec, Laurens Janszoon Costerstraat 16, Venlo. Bel 06 5893 5803 of app 06 1762 2791." },
  "/nl/cadeaubon": { title: "Cadeaubon opnamestudio | Geef een studiosessie cadeau – PhietRec Venlo", description: "Cadeaubon voor de opnamestudio in Venlo: kies een bedrag van € 50 tot € 1000, 12 maanden geldig, direct per e-mail.", service: true },
  "/nl/cd-productie": { title: "Cd's laten maken en persen vanaf 10 stuks | PhietRec Venlo", description: "Je album op cd, in een digipack of op vinylhoes. Gebrand vanaf 10 stuks, geperst vanaf 500. Bestel online; ik regel de drukbestanden en de productie.", service: true },
};
/** Routes Janusz marks as noindex. */
export const NL_NOINDEX = new Set(["/nl/blog", "/nl/projecten"]);

export const seoForPath = (path: string): { path: string; seo: RouteSeo } | null => {
  const clean = path.replace(/\/+$/, "") || "/";
  if (ROUTE_SEO[clean]) return { path: clean, seo: ROUTE_SEO[clean] };
  if (/^\/produkcja-cd\/(?!sukces$)[^/]+$/.test(clean)) return { path: clean, seo: ROUTE_SEO["/produkcja-cd"] };
  return null;
};

export const LOCAL_BUSINESS = {
  "@context": "https://schema.org",
  "@type": ["LocalBusiness", "MusicRecordingService"],
  "@id": `${SITE_URL}/#business`,
  name: "PhietRec",
  description: "Studio nagraniowe w Venlo",
  url: SITE_URL,
  telephone: "+31658935803",
  email: "info@phietrec.nl",
  priceRange: "€€",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Laurens Janszoon Costerstraat 16",
    postalCode: "5916 PS",
    addressLocality: "Venlo",
    addressCountry: "NL",
  },
  openingHoursSpecification: [
    { "@type": "OpeningHoursSpecification", dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday"], opens: "18:00", closes: "22:00" },
    { "@type": "OpeningHoursSpecification", dayOfWeek: ["Friday", "Saturday", "Sunday"], opens: "09:00", closes: "22:30" },
  ],
  hasMap: "https://maps.google.com/?q=Laurens+Janszoon+Costerstraat+16,+5916+PS+Venlo",
};

const SERVICES_NL = [
  "Rap en zang opnemen",
  "Podcasts en interviews",
  "Voice-overs en luisterboeken",
  "Mixen en masteren",
  "Cd-productie",
  "Cadeaubon",
];

const SERVICES = [
  "Nagrania rap i wokali",
  "Nagrania podcastów i wywiadów",
  "Nagrania lektorskie i audiobooki",
  "Miks i mastering",
  "Produkcja płyt CD i winyli",
  "Voucher prezentowy na sesję w studiu",
];

export const jsonLdFor = (seo: RouteSeo, lang: "pl" | "nl" = "pl"): object[] => {
  const out: object[] = [lang === "nl" ? { ...LOCAL_BUSINESS, description: "Opnamestudio in Venlo" } : LOCAL_BUSINESS];
  if (seo.service) {
    out.push({
      "@context": "https://schema.org",
      "@graph": (lang === "nl" ? SERVICES_NL : SERVICES).map((name) => ({
        "@type": "Service",
        name,
        provider: { "@id": `${SITE_URL}/#business` },
        areaServed: "Venlo",
      })),
    });
  }
  if (seo.faq) {
    out.push({
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: (lang === "nl" ? FAQS_NL : FAQS).map((f) => ({
        "@type": "Question",
        name: f.question,
        acceptedAnswer: { "@type": "Answer", text: f.answer },
      })),
    });
  }
  return out;
};

