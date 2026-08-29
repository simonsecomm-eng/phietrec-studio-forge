import cdPlyty from "@/assets/cd-plyty.jpg";
import cdDigipak from "@/assets/cd-digipak.jpg";
import cdKoperty from "@/assets/cd-koperty.jpg";
import cdWinyl from "@/assets/cd-winyl.jpg";

export interface CategoryMeta {
  image: string;
  intro: string;
}

export const CATEGORY_META: Record<string, CategoryMeta> = {
  "Płyty CD/DVD": {
    image: cdPlyty,
    intro:
      "Płyty z nadrukiem w pełnym kolorze bezpośrednio na powierzchni. Nagrywane od małych nakładów, tłoczone przy większych seriach.",
  },
  "Zestawy płytowe": {
    image: cdDigipak,
    intro:
      "Gotowy komplet: płyta z nadrukiem plus opakowanie. Najprostszy sposób na fizyczne wydawnictwo bez składania zamówienia z kilku elementów.",
  },
  "Koperty kartonowe": {
    image: cdKoperty,
    intro:
      "Kartonowe koperty na płyty CD - lekkie, tanie w wysyłce i świetne przy demówkach, singlach i merchu na koncerty.",
  },
  "Winyl – koperty i labele": {
    image: cdWinyl,
    intro:
      "Koperty i etykiety do płyt winylowych w formatach 7\", 10\" i 12\". Druk w pełnym kolorze na papierach dopasowanych do winyla.",
  },
  DigiPaki: {
    image: cdDigipak,
    intro:
      "Kartonowe opakowania klejone z tacką na płytę - najpopularniejszy format wydawnictw albumowych. Jedno- i dwułamowe, na 1-3 płyty.",
  },
  UniPaki: {
    image: cdDigipak,
    intro:
      "Kartonowe opakowania z kieszeniami zamiast tacki - lżejsze i tańsze od DigiPaków, z tym samym efektem wizualnym.",
  },
};

export const PRODUCT_FEATURES: Record<string, string[]> = {
  "Płyty CD/DVD": [
    "Nadruk w pełnym kolorze (CMYK) bezpośrednio na płycie",
    "Nagranie Twojego materiału audio z mastera",
    "Kontrola jakości każdej partii",
  ],
  "Zestawy płytowe": [
    "Płyta z nadrukiem + opakowanie w jednej cenie",
    "Gotowe do wysyłki lub sprzedaży na koncertach",
    "Przygotowanie plików do druku po mojej stronie",
  ],
  "Koperty kartonowe": [
    "Karton z nadrukiem w pełnym kolorze",
    "Wersje standard, z klapką i na 2 płyty",
    "Idealne na demo, single i merch",
  ],
  "Winyl – koperty i labele": [
    "Formaty 7\", 10\" i 12\"",
    "Papier dopasowany do płyt winylowych",
    "Możliwość uszlachetnień druku",
  ],
  DigiPaki: [
    "Karton klejony z tacką na płytę",
    "Opcje: nacięcie na booklet, kieszeń, 2-3 płyty",
    "Sztywna, prezentowa konstrukcja",
  ],
  UniPaki: [
    "Karton z kieszeniami na płyty",
    "Lżejszy i tańszy niż DigiPak",
    "Opcje: nacięcie na booklet, kieszenie przelotowe",
  ],
};

export const getCategoryMeta = (category: string): CategoryMeta =>
  CATEGORY_META[category] ?? { image: cdPlyty, intro: "" };
