// Single source of PL prices: used by /cennik and the home price strip (approved list, Piotr 21.11).
export const sessionPrices = [
  { name: "Sesja z realizatorem 1 h", price: "50 €", description: "1 godzina w studiu z realizatorem" },
  { name: "Sesja z realizatorem 2 h", price: "95 €", description: "2 godziny w studiu z realizatorem" },
  { name: "Sesja z realizatorem 3 h", price: "135 €", description: "3 godziny w studiu z realizatorem" },
  { name: "Dodatkowa godzina z realizatorem", price: "50 €/h", description: "Każda kolejna godzina w studiu z realizatorem" },
  { name: "Pierwsza sesja dla nowych", price: "2 h za 80 €", description: "Pierwsza sesja dla nowych klientów" },
  { name: "Karnet 10 h", price: "420 €", description: "Godziny w studiu, ważny 3 mies., mix osobno z 10% zniżki" },
  { name: "Mix/master osobno", price: "60–100 €/utwór", description: "Mix i master pojedynczego utworu" },
  { name: "Wynajem bez realizatora", price: "30 €/h", description: "Studio do samodzielnej pracy" },
];

export const packages = [
  { title: "Pilot wokalu", price: "99 €", description: "Do 1,5 h, szybki mix, WAV/MP3", features: ["Do 1,5 h nagrania", "Szybki mix", "Pliki WAV/MP3"], isPopular: false },
  { title: "Singiel", price: "169 €", description: "Nagranie + pełny mix i master, do 3 h", features: ["Do 3 h nagrania", "Pełny mix i master"], isPopular: true },
  { title: "EP 3 utwory", price: "449 €", description: "3 utwory", features: ["3 utwory"], isPopular: false },
  { title: "Podcast", price: "129 €/odc.", description: "Cena za odcinek", features: ["Cena za odcinek"], isPopular: false },
];

export const additionalServices = [
  { service: "Doradztwo i nauka", price: "40 €/h", description: "Wsparcie w pisaniu tekstów i rozwoju artystycznym" },
  { service: "Okładka", price: "od 70 €", description: "Projekt graficzny dostosowany do Twojej muzyki" },
  { service: "Booklet lub album", price: "od 150 €", description: "Kompleksowy projekt graficzny albumu z bookletem" },
  { service: "Przygotowanie i wysyłka do tłoczni", price: "50 €", description: "Mastering pod CD/winyl i koordynacja z tłocznią" },
  { service: "Voucher", price: "od 50 €", description: "Prezent na nagranie w studiu", link: "/voucher" },
  { service: "Poleć znajomego", price: "10%", description: "10% na kolejną sesję" },
];

export const regularClientsNote = "Stali klienci zostają przy dotychczasowych cenach.";

const byName = (n: string) => [...packages.map((p) => ({ name: p.title, price: p.price })), ...sessionPrices, ...additionalServices.map((s) => ({ name: s.service, price: s.price }))].find((x) => x.name === n)!;

// Home page: exactly these 4 cards, prices read from the lists above.
export const homeHighlights = [
  { title: "Nagranie singla z miksem i masterem", price: byName("Singiel").price, to: "/kontakt?pakiet=Singiel", popular: true, points: ["Nagranie", "Pełny mix i master", "Do 3 h"] },
  { title: "Pilot wokalu", price: byName("Pilot wokalu").price, to: `/kontakt?pakiet=${encodeURIComponent("Pilot wokalu")}`, points: ["Do 1,5 h", "Szybki mix", "Pliki WAV/MP3"] },
  { title: "Karnet 10 h w studiu", price: byName("Karnet 10 h").price, to: `/kontakt?pakiet=${encodeURIComponent("Karnet 10 h")}`, points: ["Godziny w studiu", "Ważny 3 mies.", "Mix osobno z 10% zniżki"] },
  { title: "Voucher na nagranie w studiu", price: byName("Voucher").price, to: "/voucher", points: ["Prezent na nagranie w studiu"] },
];


