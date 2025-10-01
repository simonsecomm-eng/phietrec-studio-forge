import { Award, Clock, Users, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import BackgroundWaves from "@/components/Graphics/BackgroundWaves";
import { useInView } from "@/hooks/useInView";
import studioMain from "@/assets/studio-main.jpg";

const ONas = () => {
  const [heroRef, heroInView] = useInView({ threshold: 0.1 });
  const [statsRef, statsInView] = useInView({ threshold: 0.1 });
  const [stepsRef, stepsInView] = useInView({ threshold: 0.1 });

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
      <section ref={heroRef as React.RefObject<HTMLElement>} className="section-padding bg-background section-with-graphics relative">
        <BackgroundWaves variant="subtle" color="red" />
        <div className="max-w-6xl mx-auto relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className={`transition-all duration-1000 ${heroInView ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-8'}`}>
              <h1 className="heading-xl mb-6">Cześć, jestem Piotr</h1>
              <p className="text-lead mb-6">
                Prowadzę PhietRec, bo sam przechodziłem tę samą drogę co Ty teraz. 
              </p>
              <p className="text-muted-foreground leading-relaxed mb-6">
                Pamiętam swoje pierwsze nagrania - stres, niepewność, poczucie, że coś robię nie tak. Pamiętam realizatorów, którzy nie mieli czasu ani cierpliwości, żeby pokazać jak to robić dobrze. I pamiętam frustrację niedokończonych projektów, które gdzieś zaginęły.
              </p>
              <p className="text-muted-foreground leading-relaxed mb-8">
                Założyłem PhietRec właśnie dlatego - żeby żaden artysta nie musiał przechodzić przez to samo. Chciałem stworzyć miejsce, gdzie dostaniesz nie tylko profesjonalne nagranie, ale też wsparcie, wiedzę i pewność, że Twój projekt zostanie dokończony tak, jak sobie wymarzyłeś.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button asChild variant="default" className="cta-primary">
                  <Link to="/kontakt">Porozmawiajmy o Twoim projekcie</Link>
                </Button>
                <Button asChild variant="outline" className="cta-outline">
                  <Link to="/realizacje">Zobacz realizacje</Link>
                </Button>
              </div>
            </div>
            <div className={`transition-all duration-1000 delay-300 ${heroInView ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-8'}`}>
              <div className="bg-muted rounded-lg overflow-hidden shadow-elegant">
                <img 
                  src={studioMain}
                  alt="Piotr Szymczak w studiu PhietRec"
                  className="w-full h-[500px] object-cover"
                />
              </div>
              <p className="text-sm text-muted-foreground text-center mt-4">
                Piotr Szymczak - założyciel i realizator dźwięku w PhietRec
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section ref={statsRef as React.RefObject<HTMLElement>} className="section-padding bg-secondary section-with-graphics relative">
        <BackgroundWaves variant="subtle" color="black" />
        <div className="max-w-6xl mx-auto relative z-10">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div 
                key={index} 
                className={`text-center transition-all duration-700 ${statsInView ? 'opacity-100 scale-100' : 'opacity-0 scale-90'}`}
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                <div className="w-16 h-16 bg-primary text-primary-foreground rounded-full flex items-center justify-center mx-auto mb-4 shadow-red">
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
      <section ref={stepsRef as React.RefObject<HTMLElement>} className="section-padding bg-background section-with-graphics relative">
        <BackgroundWaves variant="subtle" color="red" />
        <div className="max-w-6xl mx-auto relative z-10">
          <h2 className={`heading-lg text-center mb-4 transition-all duration-700 ${stepsInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            Jak prowadzę sesje nagraniowe
          </h2>
          <p className={`text-center text-muted-foreground mb-12 max-w-2xl mx-auto transition-all duration-700 delay-100 ${stepsInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            Każda sesja jest prowadzona z myślą o Twoim komforcie i najlepszym możliwym rezultacie
          </p>
          <div className="space-y-6">
            {sessionSteps.map((step, index) => (
              <div 
                key={index} 
                className={`flex items-start space-x-6 service-card transition-all duration-700 ${stepsInView ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-8'}`}
                style={{ transitionDelay: `${(index + 2) * 100}ms` }}
              >
                <div className="w-12 h-12 bg-primary text-primary-foreground rounded-full flex items-center justify-center flex-shrink-0 text-lg font-bold shadow-red">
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