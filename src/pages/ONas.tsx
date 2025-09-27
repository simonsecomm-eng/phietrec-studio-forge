import { Award, Clock, Users, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const ONas = () => {
  const sessionSteps = [
    {
      step: "Ustawienie do mikrofonu",
      description: "Pokazujemy jak stanąć, jak trzymać poziom i jak wykorzystać charakterystykę mikrofonu"
    },
    {
      step: "Kontrola dynamiki",
      description: "Pilnujemy poziomów nagrania i pomagamy w pracy nad natężeniem głosu"
    },
    {
      step: "Powtórki i poprawki", 
      description: "Wspólnie słuchamy nagrań i wprowadzamy poprawki tam gdzie trzeba"
    },
    {
      step: "Przerwy i fokus",
      description: "Dbamy o komfort i koncentrację - sesje nie są maratornem"
    },
    {
      step: "Fokus na jakości",
      description: "Kończymy dopiero gdy jesteśmy zadowoleni z rezultatu"
    }
  ];

  const stats = [
    {
      icon: Users,
      number: "200+",
      label: "Zrealizowanych projektów"
    },
    {
      icon: Clock,
      number: "5+", 
      label: "lat doświadczenia"
    },
    {
      icon: Award,
      number: "100%",
      label: "Ukończonych projektów"
    },
    {
      icon: Zap,
      number: "24h",
      label: "Czas odpowiedzi"
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="section-padding bg-background">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="heading-xl mb-6">PhietRec</h1>
              <p className="text-lead mb-8">
                Studio stworzone przez praktyka. Piotr zaczynał jak wielu początkujących. 
                Dziś prowadzi twórców przez nagranie i finalizację.
              </p>
              <p className="text-muted-foreground leading-relaxed mb-8">
                Założyłem PhietRec z myślą o artystach, którzy - tak jak ja kiedyś - szukają 
                nie tylko profesjonalnego studia, ale też wsparcia w procesie twórczym. 
                Wiem, jak ważne jest odpowiednie prowadzenie, szczególnie dla osób, 
                które dopiero zaczynają swoją przygodę z nagraniami.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button asChild variant="default" className="cta-primary">
                  <Link to="/kontakt">Skontaktuj się</Link>
                </Button>
                <Button asChild variant="outline" className="cta-outline">
                  <Link to="/realizacje">Zobacz realizacje</Link>
                </Button>
              </div>
            </div>
            <div className="bg-muted rounded-lg p-8 text-center">
              {/* [ZDJĘCIE REFERENCYJNE – DO PODMIANY] */}
              <div className="w-full h-80 bg-gradient-to-br from-gray-300 to-gray-400 rounded-lg flex items-center justify-center text-gray-600 mb-4">
                Portret realizatora Piotra Szymczaka
              </div>
              <p className="text-sm text-muted-foreground">
                Piotr Szymczak - właściciel i główny realizator PhietRec
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="section-padding bg-secondary">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="w-16 h-16 bg-primary text-primary-foreground rounded-full flex items-center justify-center mx-auto mb-4">
                  <stat.icon className="h-8 w-8" />
                </div>
                <div className="text-3xl font-bold text-foreground mb-2">{stat.number}</div>
                <div className="text-sm text-muted-foreground">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How We Conduct Sessions */}
      <section className="section-padding bg-background">
        <div className="max-w-6xl mx-auto">
          <h2 className="heading-lg text-center mb-12">Jak prowadzimy sesję</h2>
          <div className="space-y-8">
            {sessionSteps.map((step, index) => (
              <div key={index} className="flex items-start space-x-6">
                <div className="w-12 h-12 bg-primary text-primary-foreground rounded-full flex items-center justify-center flex-shrink-0 text-lg font-bold">
                  {index + 1}
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-foreground mb-2">{step.step}</h3>
                  <p className="text-muted-foreground leading-relaxed">{step.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Philosophy */}
      <section className="section-padding bg-secondary">
        <div className="max-w-4xl mx-auto">
          <h2 className="heading-lg text-center mb-12">Nasza filozofia</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="service-card">
              <h3 className="text-xl font-semibold text-foreground mb-4">Kończymy to co zaczynamy</h3>
              <p className="text-muted-foreground leading-relaxed">
                Każdy projekt traktujemy jak własny. Nie oddajemy niedokończonych nagrań. 
                Pracujemy dopóki nie jesteśmy zadowoleni z rezultatu.
              </p>
            </div>
            <div className="service-card">
              <h3 className="text-xl font-semibold text-foreground mb-4">Wspieramy rozwój</h3>
              <p className="text-muted-foreground leading-relaxed">
                Szczególnie początkującym poświęcamy dużo uwagi. Pokazujemy techniki, 
                doradzamy i pomagamy w rozwoju umiejętności.
              </p>
            </div>
            <div className="service-card">
              <h3 className="text-xl font-semibold text-foreground mb-4">Jakość bez kompromisów</h3>
              <p className="text-muted-foreground leading-relaxed">
                Nie idziemy na skróty jeśli chodzi o jakość. Profesjonalny sprzęt i 
                doświadczenie to podstawa naszej pracy.
              </p>
            </div>
            <div className="service-card">
              <h3 className="text-xl font-semibold text-foreground mb-4">Elastyczność godzin</h3>
              <p className="text-muted-foreground leading-relaxed">
                Rozumiemy, że twórcy często pracują po godzinach. Dlatego oferujemy 
                sesje wieczorne i weekendowe.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="section-padding bg-background">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="heading-md mb-6">Poznajmy się osobiście</h2>
          <p className="text-lead mb-8">
            Zapraszamy na rozmowę o Twoim projekcie. Pokażemy studio i omówimy możliwości współpracy.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild variant="default" className="cta-primary">
              <Link to="/kontakt">Umów spotkanie</Link>
            </Button>
            <Button asChild variant="outline" className="cta-outline">
              <Link to="/faq">Często zadawane pytania</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ONas;