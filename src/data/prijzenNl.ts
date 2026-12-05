// Single source of NL prices: used by /nl/prijzen and the NL home price strip.
export const packages = [
  { title: "Vocal pilot", price: "€ 99", description: "Je neemt één nummer op en gaat dezelfde avond nog naar huis met een snelle mix en master. Ideaal als demo, om een idee te testen of om naar een producer te sturen.", features: ["tot 1,5 uur in de studio met technicus", "snelle mix en master", "WAV (24 bit/48 kHz) en MP3"] },
  { title: "Single", price: "€ 169", description: "Een nummer dat klaar is voor Spotify. We nemen op, werken je vocals bij en doen een volledige mix en master.", features: ["tot 3 uur opnemen", "technicus", "hulp bij je vocals", "volledige mix en master", "bestand voor streaming"], isPopular: true },
  { title: "EP (3 nummers)", price: "€ 449", description: "Drie nummers die klinken als één geheel. De sessies plannen we zoals het jou uitkomt.", features: ["opnames", "technicus", "volledige mix en master van drie nummers", "bestanden voor streaming"] },
  { title: "Podcast", price: "€ 129 per aflevering", description: "Je neemt op met goede microfoons en krijgt een aflevering terug die klaar is om te publiceren.", features: ["tot 2 uur opnemen", "geluid opschonen", "volume gelijktrekken", "bestand klaar voor Spotify of YouTube"] },
];

export const extras = [
  { title: "Sessie met geluidstechnicus 1 uur", price: "€ 50", text: "1 uur in de studio met geluidstechnicus." },
  { title: "Sessie met geluidstechnicus 2 uur", price: "€ 95", text: "2 uur in de studio met geluidstechnicus." },
  { title: "Sessie met geluidstechnicus 3 uur", price: "€ 135", text: "3 uur in de studio met geluidstechnicus." },
  { title: "Extra uur", price: "€ 50", text: "Als je meer tijd nodig hebt dan in je pakket zit, of gewoon een uur met een technicus wilt." },
  { title: "Strippenkaart 10 uur", price: "€ 420", text: "Voor wie regelmatig opneemt. Dat is € 42 per uur. Je gebruikt de uren in de studio (opnemen en technicus) wanneer je wilt, 3 maanden lang. Mixen apart met 10% korting." },
  { title: "Voor het eerst hier?", price: "2 uur voor € 80", text: "Je eerste sessie als nieuwe klant, voor een lagere prijs. Kom langs, bekijk de studio en neem iets op om het uit te proberen." },
  { title: "Mixen/masteren apart", price: "€ 60–100 per nummer", text: "Mix en master van een los nummer." },
  { title: "Studio huren zonder technicus", price: "€ 30 per uur", text: "Voor wie zelf kan opnemen: je huurt de studio in Venlo en werkt zelfstandig." },
  { title: "Coaching en les", price: "€ 40 per uur", text: "Leren mixen en masteren, effecten kiezen, of hulp bij het schrijven van je nummer en je teksten." },
  { title: "Artwork", price: "vanaf € 70", text: "Een hoes voor je single, EP of album." },
  { title: "Booklet of album", price: "vanaf € 150", text: "Een ontwerp voor je album met booklet." },
  { title: "Persen", price: "€ 50", text: "Voorbereiding en verzending naar de perserij." },
  { title: "Cadeaubon", price: "vanaf € 50", text: "Een cadeau voor iemand die schrijft, rapt of zingt. Je kiest zelf het bedrag, bijvoorbeeld € 100. De ontvanger gebruikt het voor elke dienst uit het aanbod. Niet te combineren met acties of de korting voor doorverwijzen.", link: { to: "/nl/cadeaubon", label: "Koop een cadeaubon" } },
  { title: "Breng een vriend mee", price: "10% korting", text: "Komt er iemand via jou? Dan krijg jij 10% korting op je volgende sessie." },
];


const pkg = (t: string) => {
  const found = packages.find((p) => p.title === t);
  if (!found) throw new Error(`Unknown package: ${t}`);
  return found;
};
const extra = (t: string) => {
  const found = extras.find((e) => e.title === t);
  if (!found) throw new Error(`Unknown extra: ${t}`);
  return found;
};
// NL card points (incl. Cadeaubon card texts): NL equivalents of the PL home cards — to be reviewed by Janusz.
// NL home page: exactly these 4 cards, prices read from the lists above.
export const homeHighlights = [
  { title: pkg("Single").title, price: pkg("Single").price, to: "/nl/contact?pakiet=Single", popular: true, points: ["Opname", "Volledige mix en master", "Tot 3 uur"] },
  { title: pkg("Vocal pilot").title, price: pkg("Vocal pilot").price, to: `/nl/contact?pakiet=${encodeURIComponent("Vocal pilot")}`, points: ["Tot 1,5 uur", "Snelle mix", "WAV/MP3"] },
  { title: extra("Strippenkaart 10 uur").title, price: extra("Strippenkaart 10 uur").price, to: `/nl/contact?pakiet=${encodeURIComponent("Strippenkaart 10 uur")}`, points: ["Uren in de studio", "3 maanden geldig", "Mixen apart met 10% korting"] },
  { title: extra("Cadeaubon").title, price: extra("Cadeaubon").price, to: "/nl/cadeaubon", points: ["Geef een opname in de studio cadeau", "12 maanden geldig", "Direct per e-mail"] },
];


