import { useNavigate } from "react-router-dom";
import PriceTile from "@/components/Cards/PriceTile";
import { Link } from "react-router-dom";
import { packages, extras } from "@/data/prijzenNl";
import { Hero, Section, Cta } from "./ui";

const NlPrijzen = () => {
  const navigate = useNavigate();
  return (
    <div className="min-h-screen">
      <Hero title="Prijzen" lead="Je betaalt voor een af nummer, niet voor een tikkende klok. Alle prijzen zijn inclusief btw." />
      <Section dark title="Wat kost het om een nummer op te nemen?" intro="Een demo met snelle mix en master heb je vanaf € 99. Een single die klaar is voor Spotify kost € 169.">
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
          {packages.map((p) => (
            <PriceTile key={p.title} {...p} ctaText="Kies dit pakket" onCtaClick={() => navigate(`/nl/contact?pakiet=${encodeURIComponent(p.title)}`)} />
          ))}
        </div>
      </Section>
      <Section title="Uren, strippenkaart en extra's">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {extras.map((e) => (
            <div key={e.title} className="service-card">
              <div className="flex justify-between gap-4 mb-2">
                <h3 className="font-semibold">{e.title}</h3>
                <span className="font-bold text-primary tabular-nums whitespace-nowrap">{e.price}</span>
              </div>
              <p className="text-sm text-muted-foreground">{e.text}</p>
              {e.link && <Link to={e.link.to} className="text-primary text-sm font-semibold underline mt-2 inline-block">{e.link.label}</Link>}
            </div>
          ))}
        </div>
        <div className="mt-8 space-y-2 text-center text-muted-foreground">
          <p>Ben je al vaste klant? Dan blijven je huidige prijzen gelden.</p>
          <p>Een datum spreken we af na je bericht. Stuur me een bericht, dan zoeken we het pakket dat bij je nummer past.</p>
        </div>
      </Section>
      <Section dark title="Wat kost mixen en masteren?" intro="Bij PhietRec zit mixen en masteren in de prijs van je opname. Bij de Single (€ 169) en de EP (€ 449) krijg je een volledige mix en master, bij de Vocal pilot (€ 99) een snelle mix en master. Ik mix en master alleen nummers die we samen in de studio hebben opgenomen. Sporen die elders zijn opgenomen, neem ik niet aan." />
      <Cta title="Vragen over de prijzen?" text="Neem contact op, dan kijken we wat bij je project en je budget past." actions={[
        { label: "Neem contact op", to: "/nl/contact", primary: true },
        { label: "Bekijk het aanbod", to: "/nl/aanbod" },
      ]} />
    </div>
  );
};

export default NlPrijzen;


