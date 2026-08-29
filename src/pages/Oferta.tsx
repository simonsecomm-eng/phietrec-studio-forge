import { Mic, Headphones, Users, Settings, Palette } from "lucide-react";
import ServiceCard from "@/components/Cards/ServiceCard";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import BackgroundWaves from "@/components/Graphics/BackgroundWaves";
import { useInView } from "@/hooks/useInView";
import studioDetail1 from "@/assets/studio-detail-1.jpg";
import studioDetail3 from "@/assets/studio-detail-3.jpg";
import studioDetail4 from "@/assets/studio-detail-4.jpg";
import studioDetail5 from "@/assets/studio-detail-5.jpg";
const Oferta = () => {
  const [servicesRef, servicesInView] = useInView({
    threshold: 0.1
  });
  const [workflowRef, workflowInView] = useInView({
    threshold: 0.1
  });
  const services = [{
    title: "Raperzy i wokaliści",
    description: "To ta część, którą kocham najbardziej. Widzieć jak ktoś pierwszy raz słyszy swój profesjonalnie nagrany głos - to jest coś wyjątkowego. Pomagam Ci przejść całą drogę: od ustawienia przed mikrofonem, przez kontrolę oddechu, aż po wydobycie emocji z tekstu. Nie zostawiam Cię samego - prowadzę tak, żebyś poczuł pewność siebie.",
    icon: Mic
  }, {
    title: "Podcasty",
    description: "Podcasting to nie tylko włączenie mikrofonu i gadanie. Pokazuję jak zbudować odcinek, jak prowadzić rozmowę, żeby słuchacz nie odpadł po 5 minutach. Dbam o czystość dźwięku i przygotowuję pliki dokładnie w formacie, jakiego potrzebuje Twoja platforma - Spotify, Apple Podcasts, gdzie chcesz.",
    icon: Headphones
  }, {
    title: "Lektor i audiobook",
    description: "Nagrania lektorskie to maraton, nie sprint. Wiem to z doświadczenia. Dlatego tworzymy komfortowe warunki, robimy przerwy gdy trzeba, a obróbka gwarantuje że Twój głos brzmi spójnie przez całe godziny nagrania. Niezależnie czy to materiał dla firmy, czy wielogodzinny audiobook.",
    icon: Users
  }, {
    title: "Mix i master",
    description: "Nie biorę projektów do obróbki z zewnątrz - skupiam się wyłącznie na tym, co nagrywamy w PhietRec. Dzięki temu znam każdy szczegół nagrania i mogę dopracować je idealnie. Dostosowuję głośność pod Spotify, Apple Music, YouTube - zgodnie ze standardami LUFS dla każdej platformy.",
    icon: Settings
  }, {
    title: "Grafika i przygotowanie do wydania",
    description: "Możesz u mnie załatwić wszystko - od nagrania po okładkę i wysyłkę materiałów do tłoczni. Pracuję z grafikami, którzy tworzą profesjonalne okładki, przygotowuję pliki do druku i koordynuję produkcję fizyczną - CD, winyle. Jedna osoba, jeden punkt kontaktu, zero stresu.",
    icon: Palette
  }];
  const workflowSteps = [{
    step: "1",
    title: "Konsultacja celu",
    description: "Rozmawiamy o Twoim projekcie, ustalamy cele i oczekiwania"
  }, {
    step: "2",
    title: "Nagranie z prowadzeniem",
    description: "Sesja nagraniowa z profesjonalnym prowadzeniem i doradztwem"
  }, {
    step: "3",
    title: "Obróbka i miks",
    description: "Profesjonalna obróbka nagrań i przygotowanie miksu"
  }, {
    step: "4",
    title: "Finalizacja i przekazanie plików",
    description: "Master i dostarczenie gotowych plików we wszystkich formatach"
  }, {
    step: "5",
    title: "Opcjonalnie grafika i tłocznia",
    description: "Projekt okładki i przygotowanie materiałów do produkcji fizycznej"
  }];
  return <div className="min-h-screen">
      {/* Hero Section */}
      <section
        className="section-padding section-with-graphics relative"
        style={{
          backgroundImage: `linear-gradient(rgba(0,0,0,0.65), rgba(0,0,0,0.8)), url(${studioDetail3})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center'
        }}
      >
        <BackgroundWaves variant="subtle" color="red" />
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <h1 className="heading-xl mb-6 text-white drop-shadow-2xl">Co mogę dla Ciebie zrobić</h1>
          <p className="text-lead mb-8 text-white/90 drop-shadow-lg">
            Od pierwszego kroku przed mikrofonem do momentu, gdy Twoja muzyka trafia na Spotify. Zajmuję się wszystkim - nagraniem, obróbką, masteringiem, grafiką. Nie musisz szukać pięciu różnych osób. To wszystko robię tutaj, w PhietRec.
          </p>
        </div>
      </section>

      {/* Services */}
      <section ref={servicesRef as React.RefObject<HTMLElement>} className="section-padding bg-secondary section-with-graphics relative">
        <BackgroundWaves variant="subtle" color="black" />
        <div className="max-w-7xl mx-auto relative z-10">
          <h2 className={`heading-lg text-center mb-4 text-white transition-all duration-700 ${servicesInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            Dla kogo pracuję
          </h2>
          <p className={`text-center text-white/80 mb-12 max-w-2xl mx-auto transition-all duration-700 delay-100 ${servicesInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            Każdy projekt jest inny. Każdy artysta ma swoje potrzeby. Dlatego podchodzę indywidualnie do każdego klienta.
          </p>
          <div className="grid-services">
            {services.map((service, index) => <div key={index} className={`transition-all duration-700 ${servicesInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`} style={{
            transitionDelay: `${(index + 2) * 100}ms`
          }}>
                <ServiceCard title={service.title} description={service.description} icon={service.icon} />
              </div>)}
          </div>
        </div>
      </section>

      {/* Studio Photos */}
      <section className="section-padding bg-background">
        <div className="max-w-6xl mx-auto">
          <h2 className="heading-lg text-center mb-12">Tak to wygląda</h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="relative h-80 overflow-hidden rounded-lg">
              <img src={studioDetail1} alt="Sprzęt studyjny PhietRec" className="w-full h-full object-cover" />
            </div>
            <div className="relative h-80 overflow-hidden rounded-lg">
              <img src={studioDetail4} alt="Sesja nagraniowa w PhietRec" className="w-full h-full object-cover" />
            </div>
            <div className="relative h-80 overflow-hidden rounded-lg">
              <img src={studioDetail5} alt="Kabina nagraniowa PhietRec" className="w-full h-full object-cover" />
            </div>
          </div>
        </div>
      </section>

      {/* Produkcja CD */}
      <section className="section-padding bg-secondary relative overflow-hidden">
        <BackgroundWaves variant="subtle" color="red" />
        <div className="max-w-5xl mx-auto relative z-10 text-center">
          <span className="inline-block mb-4 px-4 py-1 rounded-full bg-primary text-primary-foreground text-xs font-heading uppercase tracking-widest">
            Nowość
          </span>
          <h2 className="heading-lg mb-4 text-white">Wydaj swoją muzykę fizycznie</h2>
          <p className="text-lead text-white/80 mb-8 max-w-2xl mx-auto">
            Nagranie to nie koniec. Zamówisz u mnie tłoczenie i nagrywanie płyt CD,
            DigiPaki, koperty, booklety, opakowania winylowe i pendrivy z Twoim albumem.
          </p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10 text-left">
            {["Płyty CD z nadrukiem", "DigiPaki i UniPaki", "Koperty i winyle", "Muzyka na pendrive"].map((item) => (
              <div key={item} className="bg-background/10 border border-white/20 rounded-lg p-4 text-sm text-white">
                {item}
              </div>
            ))}
          </div>
          <Button asChild className="cta-primary">
            <Link to="/produkcja-cd">Zobacz produkcję płyt</Link>
          </Button>
        </div>
      </section>



      {/* How We Work */}
      <section ref={workflowRef as React.RefObject<HTMLElement>} className="section-padding bg-secondary section-with-graphics relative">
        <BackgroundWaves variant="subtle" color="black" />
        <div className="max-w-6xl mx-auto relative z-10">
          <h2 className={`heading-lg text-center mb-4 text-white transition-all duration-700 ${workflowInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            Jak wygląda współpraca
          </h2>
          <p className={`text-center text-white/80 mb-12 max-w-2xl mx-auto transition-all duration-700 delay-100 ${workflowInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            Od pierwszego kontaktu do gotowego materiału - krok po kroku. Bez niespodzianek, bez ukrytych kosztów.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
            {workflowSteps.map((step, index) => <div key={index} className={`text-center transition-all duration-700 ${workflowInView ? 'opacity-100 scale-100' : 'opacity-0 scale-90'}`} style={{
            transitionDelay: `${(index + 2) * 100}ms`
          }}>
                <div className="w-16 h-16 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-xl font-bold mx-auto mb-4 shadow-red">
                  {step.step}
                </div>
                <h3 className="text-lg font-semibold text-white mb-3">{step.title}</h3>
                <p className="text-sm text-white/80 leading-relaxed">{step.description}</p>
              </div>)}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-background">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="heading-md mb-6">Gotowy na profesjonalne nagranie?</h2>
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
    </div>;
};
export default Oferta;