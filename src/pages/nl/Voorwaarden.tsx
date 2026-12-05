import { Hero, Section, Placeholder } from "./ui";

const Art = ({ title, items }: { title: string; items?: string[] }) => (
  <div className="mb-8">
    <h2 className="text-xl font-semibold mb-3">{title}</h2>
    {items ? (
      <ol className="list-decimal pl-6 space-y-2 text-muted-foreground">{items.map((i) => <li key={i}>{i}</li>)}</ol>
    ) : <Placeholder />}
  </div>
);

// Only Art. 2 and 4 are in the v4 file; the rest refers to v3, which is not supplied yet.
const NlVoorwaarden = () => (
  <div className="min-h-screen">
    <Hero title="Algemene voorwaarden" lead="De afspraken voor samenwerking bij opnamestudio PhietRec." />
    <Section>
      <div className="max-w-3xl mx-auto">
        <Art title="Artikel 1. Algemeen" />
        <Art title="Artikel 2. Boekingen en betaling" items={[
          "Voor het vastleggen van een datum is een aanbetaling van 50% nodig.",
          "De aanbetaling voldoe je binnen 24 uur na bevestiging, contant, met je kaart of per overboeking.",
          "Het resterende bedrag betaal je na de sessie, voordat je de bestanden krijgt. Bij grotere projecten spreken we aparte afspraken af.",
          "Een factuur krijg je op verzoek, volgens de geldende belastingregels.",
          "Prijzen zijn in euro inclusief btw en kunnen na voorafgaande aankondiging wijzigen.",
        ]} />
        <Art title="Artikel 3. Annuleren en verzetten" />
        <Art title="Artikel 4. Diensten" items={[
          "De diensten omvatten opnemen, bewerken, mixen en masteren van audio.",
          "Mixen en masteren gebeurt alleen voor materiaal dat bij PhietRec is opgenomen.",
          "De doorlooptijd wordt per project afgesproken, voordat ik begin.",
          "Je ontvangt het materiaal als WAV (24 bit / 48 kHz) en, als dat is afgesproken, ook als MP3 of FLAC.",
          "Extra diensten (artwork, persen) worden uitgevoerd door externe partners.",
        ]} />
        <Art title="Artikel 5–8" />
      </div>
    </Section>
  </div>
);

export default NlVoorwaarden;


