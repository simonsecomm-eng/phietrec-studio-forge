import { Mic, Headphones, Users, Video, Settings, Palette } from "lucide-react";
import ServiceCard from "@/components/Cards/ServiceCard";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const Oferta = () => {
  const services = [
    {
      title: "Raperzy i wokaliści",
      description: "Sesje z realizatorem, prowadzenie techniczne, wskazówki ustawienia i interpretacji. Pomoc w pracy nad dynamiką, frazowaniem i emocjonalnym przekazem. Profesjonalne nagrania w akustycznie przygotowanym pomieszczeniu.",
      icon: Mic,
    },
    {
      title: "Podcasty",
      description: "Czysty dźwięk, prowadzenie merytoryczne pod strukturę odcinka, przygotowanie plików do publikacji. Doradztwo w zakresie budowy narracji i prowadzenia rozmowy. Pliki gotowe do uploadu na platformy podcastowe.",
      icon: Headphones,
    },
    {
      title: "Lektor i audiobook",
      description: "Spójny poziom głośności i barwy, pliki finalne w wymaganych formatach. Profesjonalna obróbka zapewniająca równomierny poziom i czytelność mowy. Przygotowanie zgodnie ze standardami wydawniczymi.",
      icon: Users,
    },
    {
      title: "Wywiady i wideo",
      description: "Dostosowanie pomieszczenia pod wywiady, opcja nagrania audio z referencją wideo. Profesjonalne oświetlenie i akustyka. Możliwość nagrania jednocześnie audio i obrazu dla treści multimedialnych.",
      icon: Video,
    },
    {
      title: "Mix i master",
      description: "Wyłącznie dla nagrań zrealizowanych w PhietRec. Dopasowanie pod platformy streamingowe zgodnie ze standardami LUFS. Profesjonalna obróbka zapewniająca spójność brzmieniową i konkurencyjność na rynku.",
      icon: Settings,
    },
    {
      title: "Projekt okładki i przygotowanie do tłoczni",
      description: "Okładki singli i albumów, pliki do druku, wysyłka do tłoczni. Kompleksowa obsługa graficzna od koncepcji po finalne pliki. Współpraca z tłoczniami CD i winyli. Przygotowanie materiałów promocyjnych.",
      icon: Palette,
    },
  ];

  const workflowSteps = [
    {
      step: "1",
      title: "Konsultacja celu",
      description: "Rozmawiamy o Twoim projekcie, ustalamy cele i oczekiwania"
    },
    {
      step: "2", 
      title: "Nagranie z prowadzeniem",
      description: "Sesja nagraniowa z profesjonalnym prowadzeniem i doradztwem"
    },
    {
      step: "3",
      title: "Obróbka i miks",
      description: "Profesjonalna obróbka nagrań i przygotowanie miksu"
    },
    {
      step: "4",
      title: "Finalizacja i przekazanie plików",
      description: "Master i dostarczenie gotowych plików we wszystkich formatach"
    },
    {
      step: "5",
      title: "Opcjonalnie grafika i tłocznia",
      description: "Projekt okładki i przygotowanie materiałów do produkcji fizycznej"
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="section-padding bg-background">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="heading-xl mb-6">Oferta</h1>
          <p className="text-lead mb-8">
            Nagrywamy i kończymy projekty. Bez niedomkniętych wątków.
          </p>
        </div>
      </section>

      {/* Services */}
      <section className="section-padding bg-secondary">
        <div className="max-w-7xl mx-auto">
          <h2 className="heading-lg text-center mb-12">Nasze usługi</h2>
          <div className="grid-services">
            {services.map((service, index) => (
              <ServiceCard
                key={index}
                title={service.title}
                description={service.description}
                icon={service.icon}
              />
            ))}
          </div>
        </div>
      </section>

      {/* How We Work */}
      <section className="section-padding bg-background">
        <div className="max-w-6xl mx-auto">
          <h2 className="heading-lg text-center mb-12">Jak pracujemy</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
            {workflowSteps.map((step, index) => (
              <div key={index} className="text-center">
                <div className="w-16 h-16 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-xl font-bold mx-auto mb-4">
                  {step.step}
                </div>
                <h3 className="text-lg font-semibold text-foreground mb-3">{step.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-secondary">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="heading-md mb-6">Gotowy na profesjonalne nagranie?</h2>
          <p className="text-lead mb-8">
            Skontaktuj się z nami, aby omówić Twój projekt i zarezerwować termin sesji nagraniowej.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild variant="default" className="cta-primary">
              <Link to="/kontakt">Zarezerwuj sesję</Link>
            </Button>
            <Button asChild variant="outline" className="cta-outline">
              <Link to="/cennik">Zobacz cennik</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Oferta;