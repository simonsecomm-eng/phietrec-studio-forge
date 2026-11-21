import PriceTile from "@/components/Cards/PriceTile";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

import { useInView } from "@/hooks/useInView";
import { useEffect } from "react";

const Cennik = () => {
  const [heroRef, heroInView] = useInView();
  const [sessionsRef, sessionsInView] = useInView();
  const [packagesRef, packagesInView] = useInView();

  useEffect(() => {
    const animateElements = (selector: string, inView: boolean) => {
      const elements = document.querySelectorAll(selector);
      elements.forEach((el) => {
        if (inView) {
          el.classList.add('in-view');
        }
      });
    };

    if (heroInView) animateElements('.animate-fade-up', true);
    if (sessionsInView) animateElements('.animate-scale-in', true);
    if (packagesInView) animateElements('.animate-slide-in-left, .animate-slide-in-right', true);
  }, [heroInView, sessionsInView, packagesInView]);
  const packages = [
    {
      title: "Pilot wokalu",
      price: "99 €",
      description: "Nagrywasz jedną piosenkę i jeszcze tego samego wieczoru wychodzisz z szybkim miksem. Dobre na demo, do sprawdzenia pomysłu albo do wysłania producentowi.",
      features: ["do 1,5 h w studiu z realizatorem", "szybki mix", "plik WAV/MP3"],
      isPopular: false,
    },
    {
      title: "Singiel",
      price: "169 €",
      description: "Numer gotowy do wrzucenia na Spotify. Nagrywamy, dopracowujemy wokal, robimy pełny mix i master.",
      features: ["do 3 h nagrania", "realizacja", "pomoc przy wokalu", "pełny mix/master", "plik pod streaming"],
      isPopular: true,
    },
    {
      title: "EP (3 utwory)",
      price: "449 €",
      description: "Trzy numery, które brzmią jak jedna całość. Sesje rozkładamy tak, jak Ci pasuje.",
      features: ["nagrania", "realizacja", "pełny mix/master trzech utworów", "pliki pod streaming"],
      isPopular: false,
    },
    {
      title: "Podcast",
      price: "129 € za odcinek",
      description: "Nagrywasz na dobrych mikrofonach, a odcinek dostajesz gotowy do publikacji.",
      features: ["do 2 h nagrania", "czyszczenie dźwięku", "wyrównanie głośności", "plik gotowy na Spotify lub YouTube"],
      isPopular: false,
    },
  ];

  const otherItems = [
    { name: "Dodatkowa godzina", price: "50 €", description: "Gdy potrzebujesz więcej czasu ponad pakiet albo chcesz po prostu godzinę z realizatorem." },
    { name: "Mix/master osobno", price: "60–100 € za utwór", description: "Cena zależy od tego, ile jest pracy przy numerze. Wycenę podajemy z góry, zanim zaczniemy." },
    { name: "Karnet 10 h", price: "420 €", description: "Dla tych, którzy nagrywają regularnie. Wychodzi 42 € za godzinę, a godziny w studiu (nagrania i realizacja) wykorzystujesz wtedy, kiedy chcesz, przez 3 miesiące. Mix/master liczymy osobno, a z karnetem masz na niego 10% zniżki." },
    { name: "Pierwszy raz u nas?", price: "2 h za 80 €", description: "Pierwsza sesja dla nowych klientów w niższej cenie. Przyjdź, zobacz studio i nagraj coś na próbę." },
    { name: "Wynajem studia bez realizatora", price: "30 €/h", description: "" },
    { name: "Doradztwo i nauka", price: "40 €/h", description: "Nauka narzędzi do mixu i masteringu, pomoc w doborze efektów, pomoc w tworzeniu piosenki i pisaniu tekstów." },
    { name: "Grafika", price: "od 70 €", description: "" },
    { name: "Vouchery prezentowe", price: "", description: "Pomysł na prezent dla kogoś, kto pisze, rapuje albo śpiewa. Wybierasz dowolną kwotę, na przykład 100 €, a obdarowany wykorzystuje ją na dowolną usługę z oferty. Vouchera nie łączy się z promocjami ani ze zniżką za polecenie." },
    { name: "Poleć znajomego", price: "10% zniżki", description: "Jeśli ktoś przyjdzie z Twojego polecenia, dostajesz 10% zniżki na kolejną sesję." },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section ref={heroRef} className="page-hero bg-secondary overflow-hidden">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="heading-xl mb-6 text-white animate-fade-up">Cennik</h1>
          <p className="text-lead mx-auto text-white/80 animate-fade-up stagger-delay-1">
            Płacisz za gotowy numer, a nie za tykający zegar. Wszystkie ceny są brutto.
          </p>
        </div>
      </section>

      {/* Packages */}
      <section ref={packagesRef} className="section-padding bg-secondary overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <h2 className="heading-lg text-center mb-12 animate-fade-up text-white">Pakiety</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
            {packages.map((pkg, index) => (
              <div key={index} className={`animate-slide-in-${index % 2 === 0 ? 'left' : 'right'} stagger-delay-${index + 1}`}>
                <PriceTile
                  title={pkg.title}
                  price={pkg.price}
                  description={pkg.description}
                  features={pkg.features}
                  isPopular={pkg.isPopular}
                  ctaText="Wybierz pakiet"
                  onCtaClick={() => window.location.href = '/kontakt'}
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Other items */}
      <section ref={sessionsRef} className="section-padding bg-background overflow-hidden">
        <div className="max-w-6xl mx-auto">
          <h2 className="heading-lg text-center mb-12 animate-fade-up">Godziny, karnety i usługi dodatkowe</h2>
          <div className="flex flex-wrap justify-center gap-6">
            {otherItems.map((item, index) => (
              <div key={index} className={`w-full md:w-[calc(50%-0.75rem)] lg:w-[calc(33.333%-1rem)] bg-card p-6 rounded-lg border border-border hover-lift animate-scale-in stagger-delay-${(index % 5) + 1}`}>
                <h3 className="text-xl font-semibold text-foreground mb-2">{item.name}</h3>
                {item.price && <div className="text-2xl font-bold text-primary mb-3 num">{item.price}</div>}
                {item.description && <p className="text-sm text-muted-foreground">{item.description}</p>}
              </div>
            ))}
          </div>
          <div className="mt-8 p-4 bg-primary/10 rounded-lg border border-primary/20 animate-fade-up space-y-2">
            <p className="text-sm text-foreground text-center">
              <strong>Jesteś już naszym stałym klientem?</strong> Dla Ciebie obowiązują dotychczasowe ceny.
            </p>
            <p className="text-sm text-foreground text-center">
              Terminy ustalamy po kontakcie. Napisz, a dobierzemy pakiet pod Twój numer.
            </p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-secondary overflow-hidden">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="heading-md mb-6 animate-fade-up text-white">Masz pytania o cennik?</h2>
          <p className="text-lead mb-8 animate-fade-up stagger-delay-1 text-white/90">
            Skontaktuj się z nami, aby omówić indywidualne potrzeby i dopasować ofertę do Twojego budżetu.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-up stagger-delay-2">
            <Button asChild variant="default" className="cta-primary hover-scale">
              <Link to="/kontakt">Skontaktuj się</Link>
            </Button>
            <Button asChild variant="outline" className="cta-outline hover-scale">
              <Link to="/oferta">Zobacz ofertę</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Cennik;