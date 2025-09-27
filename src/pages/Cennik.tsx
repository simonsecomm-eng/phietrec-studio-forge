import PriceTile from "@/components/Cards/PriceTile";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const Cennik = () => {
  const sessionPrices = [
    {
      name: "Sesja z realizatorem", 
      price: "45 €/h",
      description: "Standardowa stawka godzinowa z profesjonalnym prowadzeniem"
    },
    {
      name: "2 godziny",
      price: "80 €", 
      description: "Pakiet 2-godzinny - oszczędność 10 €"
    },
    {
      name: "3 godziny",
      price: "100 €",
      description: "Pakiet 3-godzinny - oszczędność 35 €"
    },
    {
      name: "Wynajem studia",
      price: "20 €/h",
      description: "Bez realizatora - w fazie startowej"
    },
    {
      name: "Dzień nagraniowy",
      price: "350 €",
      description: "10 godzin z realizatorem - maksymalna oszczędność"
    }
  ];

  const packages = [
    {
      title: "Basic",
      price: "45 €",
      description: "Nagrywka - idealna na początek",
      features: [
        "1 godzina nagrania z realizatorem",
        "Podstawowa obróbka dźwięku",
        "Wskazówki techniczne", 
        "Plik finalny MP3",
        "Konsultacje podczas sesji"
      ],
      isPopular: false,
    },
    {
      title: "Standard",
      price: "150 €", 
      description: "Singiel - kompletna realizacja",
      features: [
        "2-3 godziny nagrania",
        "Profesjonalny miks i master",
        "Pełne prowadzenie sesji",
        "Pliki WAV i MP3",
        "Konsultacje i poprawki",
        "Przygotowanie pod platformy streaming"
      ],
      isPopular: true,
    },
    {
      title: "Premium",
      price: "450 €",
      description: "Artysta - pełna produkcja",
      features: [
        "8 godzin nagrania (3 utwory)",
        "Miks i master każdego utworu",
        "Projekt okładki singla lub EP",
        "Przygotowanie i wysyłka do tłoczni",
        "Pełne wsparcie producenckie",
        "Materiały promocyjne"
      ],
      isPopular: false,
    }
  ];

  const subscriptions = [
    {
      title: "Monthly 10",
      price: "350 €",
      description: "10 godzin miesięcznie dla regularnych klientów",
      features: [
        "10 godzin sesji miesięcznie",
        "Sesje z realizatorem",
        "Miks i basic master",
        "Doradztwo twórcze",
        "Priorytetowa rezerwacja"
      ],
      isPopular: false,
    },
    {
      title: "Monthly 20", 
      price: "600 €",
      description: "20 godzin miesięcznie z najwyższym priorytetem",
      features: [
        "20 godzin sesji miesięcznie", 
        "Priorytet wieczory i weekendy",
        "Pełne prowadzenie producenckie",
        "Doradztwo twórcze i tekstowe",
        "Rabat na dodatkowe usługi"
      ],
      isPopular: true,
    }
  ];

  const additionalServices = [
    {
      service: "Okładka singla",
      price: "od 70 €",
      description: "Projekt graficzny dostosowany do Twojej muzyki"
    },
    {
      service: "Booklet lub album",
      price: "od 150 €", 
      description: "Kompleksowy projekt graficzny albumu z bookletem"
    },
    {
      service: "Przygotowanie i wysyłka do tłoczni",
      price: "50 €",
      description: "Mastering pod CD/winyl i koordynacja z tłocznią"
    },
    {
      service: "Doradztwo kreatywne i teksty",
      price: "30 €/h",
      description: "Wsparcie w pisaniu tekstów i rozwoju artystycznym"
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="section-padding bg-background">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="heading-xl mb-6">Cennik</h1>
          <p className="text-lead mb-8">
            Przejrzyste ceny bez ukrytych kosztów. Wszystkie kwoty w euro brutto.
          </p>
        </div>
      </section>

      {/* Session Prices */}
      <section className="section-padding bg-secondary">
        <div className="max-w-6xl mx-auto">
          <h2 className="heading-lg text-center mb-12">Sesje nagraniowe</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {sessionPrices.map((item, index) => (
              <div key={index} className="bg-card p-6 rounded-lg border border-border">
                <h3 className="text-xl font-semibold text-foreground mb-2">{item.name}</h3>
                <div className="text-2xl font-bold text-primary mb-3">{item.price}</div>
                <p className="text-sm text-muted-foreground">{item.description}</p>
              </div>
            ))}
          </div>
          <div className="mt-8 p-4 bg-muted rounded-lg">
            <p className="text-sm text-muted-foreground text-center">
              <strong>Ważne:</strong> Miks i master dostępne wyłącznie dla nagrań zrealizowanych w PhietRec
            </p>
          </div>
        </div>
      </section>

      {/* Packages */}
      <section className="section-padding bg-background">
        <div className="max-w-7xl mx-auto">
          <h2 className="heading-lg text-center mb-12">Pakiety</h2>
          <div className="grid-pricing">
            {packages.map((pkg, index) => (
              <PriceTile
                key={index}
                title={pkg.title}
                price={pkg.price}
                description={pkg.description}
                features={pkg.features}
                isPopular={pkg.isPopular}
                ctaText="Wybierz pakiet"
                onCtaClick={() => window.location.href = '/kontakt'}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Subscriptions */}
      <section className="section-padding bg-secondary">
        <div className="max-w-6xl mx-auto">
          <h2 className="heading-lg text-center mb-12">Abonamenty</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {subscriptions.map((sub, index) => (
              <PriceTile
                key={index}
                title={sub.title}
                price={sub.price}
                description={sub.description}
                features={sub.features}
                isPopular={sub.isPopular}
                ctaText="Wybierz abonament"
                onCtaClick={() => window.location.href = '/kontakt'}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Additional Services */}
      <section className="section-padding bg-background">
        <div className="max-w-6xl mx-auto">
          <h2 className="heading-lg text-center mb-12">Usługi dodatkowe</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {additionalServices.map((service, index) => (
              <div key={index} className="bg-card p-6 rounded-lg border border-border">
                <div className="flex justify-between items-start mb-3">
                  <h3 className="text-lg font-semibold text-foreground">{service.service}</h3>
                  <span className="text-xl font-bold text-primary">{service.price}</span>
                </div>
                <p className="text-muted-foreground text-sm">{service.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-secondary">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="heading-md mb-6">Masz pytania o cennik?</h2>
          <p className="text-lead mb-8">
            Skontaktuj się z nami, aby omówić indywidualne potrzeby i dopasować ofertę do Twojego budżetu.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild variant="default" className="cta-primary">
              <Link to="/kontakt">Skontaktuj się</Link>
            </Button>
            <Button asChild variant="outline" className="cta-outline">
              <Link to="/oferta">Zobacz ofertę</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Cennik;