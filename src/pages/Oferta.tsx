import { Mic, Headphones, Users, Video, Settings, Palette } from "lucide-react";
import ServiceCard from "@/components/Cards/ServiceCard";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import BackgroundWaves from "@/components/Graphics/BackgroundWaves";
import { useInView } from "@/hooks/useInView";

const Oferta = () => {
  const [servicesRef, servicesInView] = useInView({ threshold: 0.1 });
  const [workflowRef, workflowInView] = useInView({ threshold: 0.1 });

  const services = [
    {
      title: "Raperzy i wokaliści",
      description: "To ta część, którą kocham najbardziej. Widzieć jak ktoś pierwszy raz słyszy swój profesjonalnie nagrany głos - to jest coś wyjątkowego. Pomagam Ci przejść całą drogę: od ustawienia przed mikrofonem, przez kontrolę oddechu, aż po wydobycie emocji z tekstu. Nie zostawiam Cię samego - prowadzę tak, żebyś poczuł pewność siebie.",
      icon: Mic,
    },
    {
      title: "Podcasty",
      description: "Podcasting to nie tylko włączenie mikrofonu i gadanie. Pokazuję jak zbudować odcinek, jak prowadzić rozmowę, żeby słuchacz nie odpadł po 5 minutach. Dbam o czystość dźwięku i przygotowuję pliki dokładnie w formacie, jakiego potrzebuje Twoja platforma - Spotify, Apple Podcasts, gdzie chcesz.",
      icon: Headphones,
    },
    {
      title: "Lektor i audiobook",
      description: "Nagrania lektorskie to maraton, nie sprint. Wiem to z doświadczenia. Dlatego tworzymy komfortowe warunki, robimy przerwy gdy trzeba, a obróbka gwarantuje że Twój głos brzmi spójnie przez całe godziny nagrania. Niezależnie czy to materiał dla firmy, czy wielogodzinny audiobook.",
      icon: Users,
    },
    {
      title: "Wywiady audio i wideo",
      description: "Studio można przekształcić w przestrzeń do wywiadów - zarówno tylko audio, jak i z obrazem. Mamy profesjonalne oświetlenie i możliwość nagrania wideo. Świetne rozwiązanie dla twórców treści, którzy publikują w wielu formatach.",
      icon: Video,
    },
    {
      title: "Mix i master",
      description: "Nie biorę projektów do obróbki z zewnątrz - skupiam się wyłącznie na tym, co nagrywamy w PhietRec. Dzięki temu znam każdy szczegół nagrania i mogę dopracować je idealnie. Dostosowuję głośność pod Spotify, Apple Music, YouTube - zgodnie ze standardami LUFS dla każdej platformy.",
      icon: Settings,
    },
    {
      title: "Grafika i przygotowanie do wydania",
      description: "Możesz u mnie załatwić wszystko - od nagrania po okładkę i wysyłkę materiałów do tłoczni. Pracuję z grafikami, którzy tworzą profesjonalne okładki, przygotowuję pliki do druku i koordynuję produkcję fizyczną - CD, winyle. Jedna osoba, jeden punkt kontaktu, zero stresu.",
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
      <section className="section-padding bg-background section-with-graphics relative">
        <BackgroundWaves variant="subtle" color="red" />
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <h1 className="heading-xl mb-6">Co mogę dla Ciebie zrobić</h1>
          <p className="text-lead mb-8">
            Od pierwszego kroku przed mikrofonem do momentu, gdy Twoja muzyka trafia na Spotify. Zajmuję się wszystkim - nagraniem, obróbką, masteringiem, grafiką. Nie musisz szukać pięciu różnych osób. To wszystko robię tutaj, w PhietRec.
          </p>
        </div>
      </section>

      {/* Services */}
      <section ref={servicesRef as React.RefObject<HTMLElement>} className="section-padding bg-secondary section-with-graphics relative">
        <BackgroundWaves variant="subtle" color="black" />
        <div className="max-w-7xl mx-auto relative z-10">
          <h2 className={`heading-lg text-center mb-4 text-foreground transition-all duration-700 ${servicesInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            Dla kogo pracuję
          </h2>
          <p className={`text-center text-muted-foreground mb-12 max-w-2xl mx-auto transition-all duration-700 delay-100 ${servicesInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            Każdy projekt jest inny. Każdy artysta ma swoje potrzeby. Dlatego podchodzę indywidualnie do każdego klienta.
          </p>
          <div className="grid-services">
            {services.map((service, index) => (
              <div 
                key={index}
                className={`transition-all duration-700 ${servicesInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
                style={{ transitionDelay: `${(index + 2) * 100}ms` }}
              >
                <ServiceCard
                  title={service.title}
                  description={service.description}
                  icon={service.icon}
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How We Work */}
      <section ref={workflowRef as React.RefObject<HTMLElement>} className="section-padding bg-background section-with-graphics relative">
        <BackgroundWaves variant="subtle" color="red" />
        <div className="max-w-6xl mx-auto relative z-10">
          <h2 className={`heading-lg text-center mb-4 transition-all duration-700 ${workflowInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            Jak wygląda współpraca
          </h2>
          <p className={`text-center text-muted-foreground mb-12 max-w-2xl mx-auto transition-all duration-700 delay-100 ${workflowInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            Od pierwszego kontaktu do gotowego materiału - krok po kroku. Bez niespodzianek, bez ukrytych kosztów.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
            {workflowSteps.map((step, index) => (
              <div 
                key={index} 
                className={`text-center transition-all duration-700 ${workflowInView ? 'opacity-100 scale-100' : 'opacity-0 scale-90'}`}
                style={{ transitionDelay: `${(index + 2) * 100}ms` }}
              >
                <div className="w-16 h-16 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-xl font-bold mx-auto mb-4 shadow-red">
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
          <h2 className="heading-md mb-6 text-foreground">Gotowy na profesjonalne nagranie?</h2>
          <p className="text-lead mb-8">
            Skontaktuj się ze mną, aby omówić Twój projekt i zarezerwować termin sesji nagraniowej.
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