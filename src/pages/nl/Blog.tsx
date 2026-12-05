import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Hero, Section } from "./ui";

const titles = [
  "Je eerste studiosessie: wat je moet weten",
  "Waarom een podcast met slecht geluid een gemiste kans is",
  "Rap en microfoontechniek: afstand maakt verschil",
  "Masteren voor streaming: harder is niet beter",
  "3 fouten van beginnende zangers (en hoe je ze voorkomt)",
];

const NlBlog = () => (
  <div className="min-h-screen">
    <Hero title="Blog – notities uit de studio" />
    <Section title="Blog in de maak" intro="Binnenkort vind je hier praktische tips over opnemen en muziekproductie.">
      <ul className="max-w-2xl mx-auto space-y-3 mb-8">
        {titles.map((t) => <li key={t} className="service-card font-semibold">{t}</li>)}
      </ul>
      <div className="text-center"><Button asChild className="cta-primary"><Link to="/nl/contact">Neem contact op</Link></Button></div>
    </Section>
  </div>
);

export default NlBlog;


