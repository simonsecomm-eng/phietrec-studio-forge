import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import studioMain from "@/assets/studio-main.jpg";
import studioEquipment from "@/assets/studio-equipment.jpg";
import heroImage from "@/assets/hero-studio-new.jpg";
import { Hero, Section, Cards, Steps, Cta } from "./ui";

const NlAanbod = () => (
  <div className="min-h-screen">
    <Hero title="Wat ik voor je kan doen" lead="Van je eerste keer achter de microfoon tot een nummer op Spotify. Opnemen, mixen, masteren en artwork regel je hier op één plek, bij PhietRec." />
    <Section title="Voor wie ik werk" intro="Elk project is anders. Daarom pak ik elke sessie persoonlijk aan.">
      <Cards items={[
        { title: "Rappers en zangers", text: "Dit is het werk waar ik het meest van hou: iemand voor het eerst zijn eigen stem goed opgenomen horen. Ik help je met hoe je voor de microfoon staat, je ademhaling en hoe je de tekst laat binnenkomen. Je staat er niet alleen voor." },
        { title: "Podcasts", text: "Een goede podcast is meer dan een microfoon aanzetten. Ik help je met de opbouw van een aflevering en lever schoon geluid, in het formaat dat Spotify of Apple Podcasts van je vraagt." },
        { title: "Voice-over en luisterboek", text: "Een voice-over of luisterboek is een lange zit. We nemen pauze als dat nodig is, en bij de nabewerking zorg ik dat je stem urenlang consistent klinkt." },
        { title: "Mixen en masteren", text: "Ik mix en master alleen wat we bij PhietRec opnemen. Zo ken ik elke take en kan ik de mix tot in de puntjes afwerken, met de juiste luidheid voor Spotify, Apple Music en YouTube." },
        { title: "Artwork en klaar voor release", text: "Van opname tot hoes en de bestanden voor de perserij. Ik werk samen met ontwerpers, maak de drukbestanden klaar en coördineer de productie van cd’s en vinyl. Eén aanspreekpunt." },
      ]} />
    </Section>
    <Section dark title="Zo ziet het eruit">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <img src={studioEquipment} alt="Studioapparatuur bij PhietRec" className="rounded-lg h-56 w-full object-cover" loading="lazy" />
        <img src={heroImage} alt="Opnamesessie bij PhietRec" className="rounded-lg h-56 w-full object-cover" loading="lazy" />
        <img src={studioMain} alt="Opnamehoek bij PhietRec" className="rounded-lg h-56 w-full object-cover" loading="lazy" />
      </div>
    </Section>
    <Section title="Breng je muziek uit op cd" intro="Naast de opname en de master regel je bij mij ook een fysieke release: cd’s branden of persen, digipacks, hoesjes, boekjes, vinylhoezen en usb-sticks.">
      <div className="text-center"><Button asChild className="cta-primary"><Link to="/nl/cd-productie">Bekijk cd-productie</Link></Button></div>
    </Section>
    <Section dark title="Zo werken we samen" intro="Van eerste bericht tot eindproduct, stap voor stap. Geen verborgen kosten.">
      <Steps items={[
        { title: "Kennismaken", text: "We bespreken je project en wat je wilt bereiken." },
        { title: "Opnemen met begeleiding", text: "De sessie, waarin ik je help achter de microfoon." },
        { title: "Bewerken en mixen", text: "Ik bewerk de takes en maak de mix." },
        { title: "Afronden en bestanden", text: "Je krijgt de master, als WAV 24 bit/48 kHz, en eventueel andere formaten." },
        { title: "Optioneel: artwork en persen", text: "Hoesontwerp en alles klaar voor een fysieke release." },
      ]} />
    </Section>
    <Cta title="Klaar om je nummer op te nemen?" text="Stuur me een bericht, dan plannen we een sessie." actions={[
      { label: "Boek een sessie", to: "/nl/contact?rezerwuj=1", primary: true },
      { label: "Bekijk de prijzen", to: "/nl/prijzen" },
    ]} />
  </div>
);

export default NlAanbod;


