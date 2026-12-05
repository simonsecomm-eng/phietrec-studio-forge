import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { HelpCircle } from "lucide-react";
import { FAQS } from "@/data/faq";

const FAQ = () => {
  const faqs = FAQS;

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="section-padding bg-background">
        <div className="max-w-4xl mx-auto text-center">
          <HelpCircle className="h-16 w-16 text-primary mx-auto mb-6" />
          <h1 className="heading-xl mb-6">Często zadawane pytania</h1>
          <p className="text-lead mb-8">
            Odpowiedzi na najczęstsze pytania dotyczące moich usług i procesu pracy.
          </p>
        </div>
      </section>

      {/* FAQ Accordion */}
      <section className="section-padding bg-secondary">
        <div className="max-w-4xl mx-auto">
          <Accordion type="single" collapsible className="space-y-4">
            {faqs.map((faq, index) => (
              <AccordionItem 
                key={index} 
                value={`item-${index}`}
                className="bg-card border border-border rounded-lg px-6"
              >
                <AccordionTrigger className="text-left hover:no-underline py-6">
                  <span className="text-lg font-semibold text-foreground pr-4">
                    {faq.question}
                  </span>
                </AccordionTrigger>
                <AccordionContent className="pb-6 pt-2">
                  <p className="text-muted-foreground leading-relaxed">
                    {faq.answer}
                  </p>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      {/* Additional Help */}
      <section className="section-padding bg-background">
        <div className="max-w-4xl mx-auto">
          <div className="bg-card border border-border rounded-lg p-8 text-center">
            <h2 className="heading-md mb-4">Nie znalazłeś odpowiedzi?</h2>
            <p className="text-muted-foreground mb-6 leading-relaxed">
              Jeśli masz inne pytania lub potrzebujesz dodatkowych informacji, 
              skontaktuj się ze mną bezpośrednio. Odpowiadam na wszystkie zapytania 
              w ciągu 24 godzin.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild variant="default" className="cta-primary">
                <Link to="/kontakt">Zadaj pytanie</Link>
              </Button>
              <Button asChild variant="outline" className="cta-outline">
                <a href="tel:+31658935803">Zadzwoń: 065 893 5803</a>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Tips */}
      <section className="section-padding bg-secondary">
        <div className="max-w-6xl mx-auto">
          <h2 className="heading-lg text-center mb-12">Przydatne wskazówki</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="service-card">
              <h3 className="text-lg font-semibold text-foreground mb-3">Przygotowanie do sesji</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                Wypoczęty głos, przygotowane teksty i pozytywne nastawienie to klucz do udanej sesji. 
                Unikaj krzyczenia dzień przed nagraniem.
              </p>
            </div>
            <div className="service-card">
              <h3 className="text-lg font-semibold text-foreground mb-3">Co zabrać</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                Swoje słuchawki (jeśli masz ulubione), wodę bez gazów, teksty w telefonie lub wydrukowane. 
                Resztę zapewniam ja.
              </p>
            </div>
            <div className="service-card">
              <h3 className="text-lg font-semibold text-foreground mb-3">Po sesji</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                Gotowe pliki otrzymujesz mailem w uzgodnionym terminie. Przechowuję projekty 
                przez 12 miesięcy na wypadek poprawek.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default FAQ;

