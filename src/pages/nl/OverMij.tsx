import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import piotrPhoto from "@/assets/piotr-photo.jpg";
import { Hero, Section, Cards, Cta } from "./ui";
import { NL } from "@/i18n/paths";

const NlOverMij = () => (
  <div className="min-h-screen">
    <Hero title="Hoi, ik ben Piotr" lead="Ik run PhietRec omdat ik zelf dezelfde weg heb afgelegd als jij nu." />
    <Section>
      <div className="grid md:grid-cols-2 gap-8 items-center">
        <img src={piotrPhoto} alt="Piotr Szymczak, geluidstechnicus bij opnamestudio PhietRec in Venlo" className="rounded-lg w-full max-w-md mx-auto object-cover" loading="lazy" />
        <div className="space-y-4">
          <p>Ik weet nog hoe mijn eerste opnames voelden: gespannen, onzeker, het idee dat ik iets verkeerd deed. En hoe frustrerend het is als een project halverwege blijft liggen.</p>
          <p>Daarom bestaat PhietRec: je krijgt hier niet alleen een goede opname, maar ook begeleiding en de zekerheid dat we je project afmaken.</p>
          <p className="font-semibold">Sessies zijn in het Engels of Pools.</p>
          <Button asChild className="cta-primary"><Link to="/nl/contact">Laten we je project bespreken</Link></Button>
        </div>
      </div>
    </Section>
    <Section dark title="Zo begeleid ik een opnamesessie" intro="Elke sessie draait om jouw rust en een goed resultaat.">
      <Cards items={[
        { title: "Voor de microfoon staan", text: "Ik laat zien hoe je staat en hoe je het meeste uit de microfoon haalt." },
        { title: "Dynamiek", text: "We letten op de niveaus en op hoe hard of zacht je stem gaat." },
        { title: "Opnieuw en bijschaven", text: "We luisteren samen terug en doen het over waar dat nodig is." },
        { title: "Pauze en focus", text: "Een sessie is geen marathon." },
        { title: "Kwaliteit eerst", text: "We stoppen pas als we allebei tevreden zijn." },
      ]} />
    </Section>
    <Section title="Mijn werkwijze">
      <ul className="max-w-3xl mx-auto list-disc pl-6 space-y-2 text-muted-foreground mb-8">
        <li>Ik maak af waar ik aan begin.</li>
        <li>Vooral beginners geef ik extra aandacht: techniek, advies, en hoe je beter wordt.</li>
        <li>Geen shortcuts als het om kwaliteit gaat.</li>
      </ul>
      <div className="service-card max-w-3xl mx-auto">
        <h3 className="font-semibold mb-2">Flexibele tijden</h3>
        <p className="text-sm text-muted-foreground">Doordeweeks kun je ’s avonds terecht, in het weekend de hele dag: {NL.hours}.</p>
      </div>
    </Section>
    <Cta title="Kom kennismaken" text="Ik laat je de studio zien en we bespreken wat er mogelijk is." actions={[
      { label: "Maak een afspraak", to: "/nl/contact?rezerwuj=1", primary: true },
      { label: "Veelgestelde vragen", to: "/nl/veelgestelde-vragen" },
    ]} />
  </div>
);

export default NlOverMij;


