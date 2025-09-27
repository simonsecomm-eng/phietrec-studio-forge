import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { HelpCircle } from "lucide-react";

const FAQ = () => {
  const faqs = [
    {
      question: "Czy pomagacie początkującym artystom?",
      answer: "Tak, to jedna z naszych specjalności. Prowadzimy przez cały proces - od ustawienia do mikrofonu, przez techniki nagrania, po finalne pliki. Pokazujemy jak pracować z głosem i jak osiągnąć najlepszy rezultat."
    },
    {
      question: "Co powinienem zabrać na sesję?",
      answer: "Wystarczy że przygotowałeś teksty lub materiał do nagrania. My zapewniamy profesjonalny sprzęt, słuchawki i wszystko co potrzebne. Jeśli masz własne słuchawki, z których korzystasz na co dzień - możesz je zabrać dla komfortu."
    },
    {
      question: "Ile trwa nagranie singla?",
      answer: "Typowy singiel nagrywamy w 2-3 godziny, włącznie z poprawkami i podstawowym miksem. Dla początkujących może to potrwać nieco dłużej - skupiamy się na jakości, nie na tempie. Pakiet Standard (150€) obejmuje ten czas."
    },
    {
      question: "Czy mogę wynająć studio bez realizatora?",
      answer: "Tak, oferujemy wynajem studia za 20€/h w ramach promocji startowej. To opcja dla osób które mają doświadczenie i chcą nagrywać samodzielnie. Sprzęt jest przygotowany i gotowy do pracy."
    },
    {
      question: "Czy miksujecie nagrania z zewnątrz?",
      answer: "Miks i master robimy wyłącznie dla materiałów nagranych w naszym studiu. To nasza polityka - chcemy mieć kontrolę nad jakością od początku do końca procesu. Wyjątkami mogą być szczególne przypadki do indywidualnego omówienia."
    },
    {
      question: "Jak wygląda płatność i zaliczka?",
      answer: "Przy rezerwacji prosimy o zaliczkę 50% wartości usługi. Resztę płacisz po zakończeniu sesji. Przyjmujemy gotówkę, przelew i płatność kartą. Faktury wystawiamy na życzenie."
    },
    {
      question: "Co z odwołaniami i zmianą terminów?",
      answer: "Terminy można przełożyć bez opłat do 24h przed sesją. Późniejsze odwołania wiążą się z zatrzymaniem 50% zaliczki. Rozumiemy, że zdarzają się nieprzewidziane sytuacje - skontaktuj się z nami, zawsze znajdziemy rozwiązanie."
    },
    {
      question: "W jakich formatach dostaję pliki?",
      answer: "Standardowo dostarczamy pliki w MP3 320kbps i WAV 24bit/48kHz. Na życzenie możemy przygotować inne formaty (FLAC, różne rozdzielczości). Dla podcastów - formaty zoptymalizowane pod konkretne platformy."
    },
    {
      question: "Jak długo trwa obróbka po sesji?",
      answer: "Podstawowy miks i master to 2-3 dni robocze. Bardziej zaawansowane projekty (albumy, kompleksowe obróbki) mogą potrwać do tygodnia. Zawsze ustalamy termin dostawy przed rozpoczęciem pracy."
    },
    {
      question: "Czy oferujecie pakiety dla zespołów?",
      answer: "Tak, mamy doświadczenie z nagraniami zespołowymi. Oferujemy specjalne pakiety i dostosowujemy studio pod potrzeby większej grupy. Skontaktuj się z nami, aby omówić szczegóły i cenę."
    },
    {
      question: "Czy można nagrywać instrumenty?",
      answer: "Aktualnie specjalizujemy się głównie w nagraniach wokalnych, rap, podcastach i lektorskich. Dla prostych instrumentów (gitara akustyczna, keyboard) możemy coś zorganizować. Większe składy wymagają indywidualnej rozmowy."
    },
    {
      question: "Co to znaczy 'realizacja od A do Z'?",
      answer: "To znaczy że nie zostawiamy Cię z półproduktem. Prowadzimy projekt od pomysłu przez nagranie, obróbkę, miks, master aż po gotowe pliki. Na życzenie także grafika i przygotowanie do tłoczni. Wszystko w jednym miejscu."
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="section-padding bg-background">
        <div className="max-w-4xl mx-auto text-center">
          <HelpCircle className="h-16 w-16 text-primary mx-auto mb-6" />
          <h1 className="heading-xl mb-6">Często zadawane pytania</h1>
          <p className="text-lead mb-8">
            Odpowiedzi na najczęstsze pytania dotyczące naszych usług i procesu pracy.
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
              skontaktuj się z nami bezpośrednio. Odpowiadamy na wszystkie zapytania 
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
                Resztę zapewniamy my.
              </p>
            </div>
            <div className="service-card">
              <h3 className="text-lg font-semibold text-foreground mb-3">Po sesji</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                Gotowe pliki otrzymujesz mailem w uzgodnionym terminie. Przechowujemy projekty 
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