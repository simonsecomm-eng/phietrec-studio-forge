import { useEffect, useRef } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import ContactForm from "@/components/Forms/ContactForm";
import { NL } from "@/i18n/paths";
import { Hero, Section } from "./ui";

const NlContact = () => {
  const [searchParams] = useSearchParams();
  const formRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if ((searchParams.get("date") && searchParams.get("time")) || searchParams.get("pakiet") || searchParams.get("rezerwuj")) {
      setTimeout(() => formRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }), 100);
    }
  }, [searchParams]);

  return (
    <div className="min-h-screen">
      <Hero title="Contact en boeken" lead="Stuur een bericht om je project te bespreken of een sessie te plannen." />
      <Section>
        <dl className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          <div className="service-card"><dt className="font-semibold">Telefoon</dt><dd><a href="tel:+31658935803" className="text-primary">06 5893 5803</a></dd></div>
          <div className="service-card"><dt className="font-semibold">WhatsApp</dt><dd><a href={NL.whatsappHref} target="_blank" rel="noopener noreferrer" className="text-primary">06 1762 2791</a></dd>
            <Button asChild size="sm" className="cta-primary mt-3"><a href={NL.whatsappHref} target="_blank" rel="noopener noreferrer">Stuur een WhatsApp</a></Button></div>
          <div className="service-card"><dt className="font-semibold">E-mail</dt><dd><a href="mailto:info@phietrec.nl" className="text-primary">info@phietrec.nl</a></dd></div>
          <div className="service-card"><dt className="font-semibold">Adres</dt><dd className="text-muted-foreground text-sm">Laurens Janszoon Costerstraat 16, 5916 PS Venlo</dd></div>
          <div className="service-card"><dt className="font-semibold">Openingstijden</dt><dd className="text-muted-foreground text-sm">{NL.hours}</dd></div>
        </dl>
      </Section>
      <section ref={formRef} className="section-padding bg-secondary">
        <div className="max-w-3xl mx-auto">
          <Tabs defaultValue="reservation" className="w-full">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="reservation">Sessie boeken</TabsTrigger>
              <TabsTrigger value="contact">Algemene vraag</TabsTrigger>
            </TabsList>
            <TabsContent value="reservation" className="mt-8">
              <div className="bg-card rounded-lg p-6">
                <h2 className="heading-md mb-2">Boek een opnamesessie</h2>
                <p className="text-muted-foreground mb-6">Vul het formulier in. Binnen 24 uur neem ik contact met je op om de datum te bevestigen.</p>
                <ContactForm type="reservation" />
              </div>
            </TabsContent>
            <TabsContent value="contact" className="mt-8">
              <div className="bg-card rounded-lg p-6">
                <p className="text-muted-foreground mb-6">Vragen over de prijzen of over wat ik doe? Stuur me een bericht.</p>
                <ContactForm type="contact" />
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </section>
      <Section title="Locatie" intro="De studio zit in Venlo. Je parkeert direct bij de deur.">
        <div className="service-card max-w-xl mx-auto">
          <h3 className="font-semibold mb-2">Handig om te weten</h3>
          <ul className="list-disc pl-6 text-sm text-muted-foreground space-y-1">
            <li>Parkeren direct bij de studio</li><li>Koffie of thee tijdens de pauze</li><li>Sessies in het Engels of Pools</li>
          </ul>
          <Button asChild variant="outline" className="mt-4"><a href="https://maps.google.com/?q=Laurens+Janszoon+Costerstraat+16,+5916+PS+Venlo" target="_blank" rel="noopener noreferrer">Open in Google Maps</a></Button>
        </div>
      </Section>
      <Section dark>
        <div className="max-w-3xl mx-auto space-y-6 text-white">
          <div>
            <h2 className="text-xl font-semibold mb-2">Gegevens</h2>
            <p className="text-sm">De gegevens die je invult, gebruik ik volgens de AVG om je aanvraag te behandelen, contact te houden over je boeking, de administratie bij te houden en — alleen als je dat aanvinkt — af en toe nieuws te sturen. Meer info in het <Link to="/nl/privacybeleid" className="text-primary underline">privacybeleid</Link>. Je kunt je toestemming altijd intrekken.</p>
          </div>
          <div>
            <h2 className="text-xl font-semibold mb-2">Bedrijfsgegevens</h2>
            <p className="text-sm">Eigenaar: Piotr Szymczak · KVK: 86582488 · Laurens Janszoon Costerstraat 16, 5916 PS Venlo</p>
          </div>
        </div>
      </Section>
    </div>
  );
};

export default NlContact;


