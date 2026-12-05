import { Link } from "react-router-dom";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { FAQS_NL } from "@/data/faqNl";
import { NL } from "@/i18n/paths";
import { Hero, Section, Cards, Cta } from "./ui";

const LINK_TAIL = "op de pagina Prijzen.";

const NlFaq = () => (
  <div className="min-h-screen">
    <Hero title="Veelgestelde vragen" lead="De vragen die ik het vaakst krijg, kort beantwoord." />
    <Section dark>
      <Accordion type="single" collapsible className="space-y-4 max-w-4xl mx-auto">
        {FAQS_NL.map((f, i) => (
          <AccordionItem key={f.question} value={`item-${i}`} className="bg-card border border-border rounded-lg px-6">
            <AccordionTrigger className="text-left hover:no-underline py-6">
              <span className="text-lg font-semibold text-foreground pr-4">{f.question}</span>
            </AccordionTrigger>
            <AccordionContent className="pb-6 pt-2">
              <p className="text-muted-foreground leading-relaxed">
                {f.answer.endsWith(LINK_TAIL) ? (
                  <>{f.answer.slice(0, -"Prijzen.".length)}<Link to="/nl/prijzen" className="text-primary underline">Prijzen</Link>.</>
                ) : f.answer}
              </p>
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </Section>
    <Section title="Handige tips">
      <Cards items={[
        { title: "Voorbereiden", text: "Een uitgeruste stem, je teksten klaar, en de dag ervoor niet schreeuwen." },
        { title: "Wat neem je mee", text: "Je eigen koptelefoon als je die hebt, water zonder bubbels, je teksten op je telefoon of geprint." },
        { title: "Na de sessie", text: "Je krijgt de bestanden op de afgesproken datum per mail. Ik bewaar projecten 12 maanden." },
      ]} />
    </Section>
    <Cta title="Staat je vraag er niet bij?" text="Ik beantwoord elke vraag binnen 24 uur." actions={[
      { label: "Stel je vraag", to: "/nl/contact", primary: true },
      { label: "Bel: 06 5893 5803", to: "tel:+31658935803", external: true },
      { label: "WhatsApp: 06 1762 2791", to: NL.whatsappHref, external: true },
    ]} />
  </div>
);

export default NlFaq;


