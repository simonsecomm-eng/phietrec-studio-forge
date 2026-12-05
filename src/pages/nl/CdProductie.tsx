import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Hero, Section, Steps, Placeholder } from "./ui";

// Product catalogue names (v3 §11) are not in the v4 file yet → placeholder.
const NlCdProductie = () => (
  <div className="min-h-screen">
    <Hero title="Cd’s persen en laten maken" lead="De opname is pas de helft. Bij mij bestel je ook je fysieke release — zonder zelf een drukkerij te hoeven zoeken.">
      <div className="flex flex-col sm:flex-row gap-4 justify-center">
        <Button asChild className="cta-primary"><a href="#bestellen">Prijs berekenen en bestellen</a></Button>
        <Button asChild variant="outline" className="cta-outline"><a href="#bestellen">Bekijk het volledige aanbod</a></Button>
      </div>
    </Hero>
    <Section dark>
      <Steps items={[{ title: "Oplage en formaat" }, { title: "Master en ontwerp" }, { title: "Drukbestanden" }, { title: "Productie en levering" }]} />
    </Section>
    <Section id="bestellen" title="Configureer en bestel" intro="Kies de oplage, de prijs rekent automatisch mee. Je betaalt online, de rest regel ik.">
      <Placeholder />
    </Section>
  </div>
);

export const NlCdProduct = () => (
  <div className="min-h-screen">
    <Section><Placeholder />
      <div className="text-center"><Link to="/nl/cd-productie" className="text-primary underline">Terug naar het overzicht</Link></div>
    </Section>
  </div>
);

export default NlCdProductie;


