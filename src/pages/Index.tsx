import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Mic, Users, Headphones, Video, Clock, CheckCircle, Star, Phone, Mail, MapPin } from "lucide-react";
import ServiceCard from "@/components/Cards/ServiceCard";
import PriceTile from "@/components/Cards/PriceTile";
import BackgroundWaves from "@/components/Graphics/BackgroundWaves";
import heroImage from "@/assets/hero-studio.jpg";
import studioMain from "@/assets/studio-main.jpg";
import { useInView } from "@/hooks/useInView";

const Index = () => {
  const [heroRef, heroInView] = useInView({ threshold: 0.1 });
  const [servicesRef, servicesInView] = useInView({ threshold: 0.1 });
  const [whyUsRef, whyUsInView] = useInView({ threshold: 0.1 });
  const [packagesRef, packagesInView] = useInView({ threshold: 0.1 });

  const services = [
    {
      title: "Raperzy i wokaliści",
      description: "Wiem, jak ważne są pierwsze sesje. Pokażę Ci, jak stanąć do mikrofonu, jak kontrolować oddech i jak wydobyć z siebie to, co najlepsze. Nie zostawiam nikogo samego przed mikrofonem.",
      icon: Mic,
    },
    {
      title: "Podcasty", 
      description: "Pomagam stworzyć podcast, który naprawdę brzmi profesjonalnie. Od struktury odcinka po finalne pliki gotowe do publikacji. Dbam o każdy detal dźwiękowy.",
      icon: Headphones,
    },
    {
      title: "Lektorzy i audiobooki",
      description: "Współpracuję z lektorami, aby ich głos brzmiał spójnie przez całe godziny nagrania. Wiem, jak zachować naturalność przy długich sesjach.",
      icon: Users,
    },
    {
      title: "Wywiady w audio i wideo",
      description: "Czy to wywiad radiowy czy materiał wideo - dopasowuję studio pod Twoje potrzeby. Masz czyste audio niezależnie od formatu końcowego.",
      icon: Video,
    },
  ];

  const whyUs = [
    {
      title: "Kończę to, co zaczynam",
      text: "Sam pamiętam frustrację niedokończonych projektów z początków mojej drogi. Dlatego w PhietRec każda sesja ma konkretny cel i nie oddaję materiału, dopóki nie jestem z niego w pełni zadowolony."
    },
    {
      title: "Pamiętam swoje początki",
      text: "Wiem dokładnie, jak to jest stać pierwszy raz przed mikrofonem - stres, niepewność, pytania. Dlatego cierpliwie prowadzę Cię przez każdy krok, pokazuję techniki i pomagam wydobyć z siebie to, co najlepsze."
    },
    {
      title: "Inwestuję w jakość",
      text: "Studio to nie tylko miejsce pracy - to moja pasja. Każdy mikrofon, każdy panel akustyczny, każda wtyczka są przemyślane po to, żeby Twój głos brzmiał dokładnie tak, jak powinien."
    },
    {
      title: "Wszystko w jednym miejscu",
      text: "Od nagrania przez miks i master, aż po okładkę i przygotowanie do publikacji. Nie musisz szukać pięciu różnych osób i miejsc - ja zajmuję się całym procesem od początku do końca."
    }
  ];

  const packages = [
    {
      title: "Basic",
      price: "45 €",
      description: "Nagrywka - 1h nagrania, podstawowa obróbka, wskazówki",
      features: ["1 godzina nagrania", "Podstawowa obróbka", "Wskazówki techniczne", "Plik finalny MP3"],
      isPopular: false,
    },
    {
      title: "Standard", 
      price: "150 €",
      description: "Singiel - 2-3h nagrania, miks i master, prowadzenie",
      features: ["2-3 godziny nagrania", "Miks i master", "Prowadzenie sesji", "Pliki WAV i MP3", "Konsultacje"],
      isPopular: true,
    },
    {
      title: "Premium",
      price: "450 €", 
      description: "Artysta - 3 utwory ok. 8h, miks i master każdego utworu",
      features: ["8 godzin nagrania", "3 utwory z miksem i masterem", "Projekt okładki", "Przygotowanie do tłoczni", "Pełne wsparcie"],
      isPopular: false,
    }
  ];

  const testimonials = [
    {
      name: "Marcin K.",
      text: "Profesjonalne podejście i świetny dźwięk. Piotr prowadzi sesję tak, że czujesz się swobodnie.",
      avatar: "M"
    },
    {
      name: "Anna S.",
      text: "Mój pierwszy podcast nagrany w PhietRec brzmi fenomenalnie. Polecam wszystkim początkującym.",
      avatar: "A"
    },
    {
      name: "DJ Rafał",
      text: "Kompleksowa realizacja albumu. Od nagrań przez miks po okładkę - wszystko na najwyższym poziomie.",
      avatar: "R"
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section 
        ref={heroRef as React.RefObject<HTMLElement>}
        className="hero-section section-with-graphics"
        style={{ backgroundImage: `linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.7)), url(${heroImage})`, backgroundSize: 'cover', backgroundPosition: 'center' }}
      >
        <BackgroundWaves variant="prominent" color="red" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <h1 className={`heading-xl mb-6 text-white drop-shadow-2xl transition-all duration-1000 ${heroInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            Studio nagraniowe w Venlo.<br />
            Od pomysłu do gotowego materiału.
          </h1>
          <p className={`text-lead mb-8 max-w-2xl mx-auto text-white/90 drop-shadow-lg transition-all duration-1000 delay-200 ${heroInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            Cześć, jestem Piotr. Prowadzę PhietRec - miejsce, gdzie Twój pomysł staje się profesjonalnym nagraniem. Od pierwszego razu przed mikrofonem do momentu, gdy trzymasz w ręku gotowy plik - jestem z Tobą na każdym kroku tej drogi.
          </p>
          <div className={`flex flex-col sm:flex-row gap-4 justify-center mb-12 transition-all duration-1000 delay-400 ${heroInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            <Button asChild variant="default" size="lg" className="cta-primary shadow-2xl">
              <Link to="/kontakt">Zarezerwuj termin</Link>
            </Button>
            <Button asChild variant="outline" size="lg" className="border-2 border-white text-white hover:bg-white hover:text-foreground">
              <Link to="/oferta">Zobacz ofertę</Link>
            </Button>
          </div>
          
          {/* Hours Info Banner */}
          <div className={`bg-black/40 backdrop-blur-md rounded-lg px-6 py-3 inline-flex items-center space-x-3 border border-white/20 transition-all duration-1000 delay-600 ${heroInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            <Clock className="h-5 w-5 text-primary" />
            <span className="text-sm text-white">pn–pt 18:00–23:00, weekendy na życzenie</span>
          </div>
        </div>
      </section>

      {/* For Who Section */}
      <section ref={servicesRef as React.RefObject<HTMLElement>} className="section-padding bg-background section-with-graphics relative">
        <BackgroundWaves variant="subtle" color="black" />
        <div className="max-w-7xl mx-auto relative z-10">
          <h2 className={`heading-lg text-center mb-4 transition-all duration-700 ${servicesInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            Dla kogo jest PhietRec
          </h2>
          <p className={`text-center text-muted-foreground mb-12 max-w-2xl mx-auto transition-all duration-700 delay-100 ${servicesInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            Niezależnie czy dopiero zaczynasz, czy masz już doświadczenie - pomagam każdemu zrealizować swój projekt na najwyższym poziomie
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

      {/* Why Us Section */}
      <section ref={whyUsRef as React.RefObject<HTMLElement>} className="section-padding bg-secondary section-with-graphics relative">
        <BackgroundWaves variant="subtle" color="red" />
        <div className="max-w-6xl mx-auto relative z-10">
          <h2 className={`heading-lg text-center mb-4 transition-all duration-700 ${whyUsInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            Dlaczego założyłem PhietRec
          </h2>
          <p className={`text-center text-muted-foreground mb-12 max-w-2xl mx-auto transition-all duration-700 delay-100 ${whyUsInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            Każda z tych wartości wynika z mojego własnego doświadczenia - z błędów, których sam dokonałem i z frustracji, których doświadczyłem
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {whyUs.map((point, index) => (
              <div 
                key={index} 
                className={`service-card flex flex-col space-y-3 transition-all duration-700 ${whyUsInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
                style={{ transitionDelay: `${(index + 2) * 100}ms` }}
              >
                <div className="flex items-center space-x-3">
                  <div className="p-2 bg-primary rounded-full flex-shrink-0">
                    <CheckCircle className="h-5 w-5 text-white" />
                  </div>
                  <h3 className="text-xl font-semibold text-foreground">{point.title}</h3>
                </div>
                <p className="text-muted-foreground leading-relaxed pl-11">{point.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Popular Packages */}
      <section ref={packagesRef as React.RefObject<HTMLElement>} className="section-padding bg-background section-with-graphics relative">
        <BackgroundWaves variant="subtle" color="black" />
        <div className="max-w-7xl mx-auto relative z-10">
          <h2 className={`heading-lg text-center mb-4 transition-all duration-700 ${packagesInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            Najpopularniejsze pakiety
          </h2>
          <p className={`text-center text-muted-foreground mb-12 transition-all duration-700 delay-100 ${packagesInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            Wybierz pakiet, który najlepiej odpowiada Twoim potrzebom - każdy można dopasować indywidualnie
          </p>
          <div className="grid-pricing">
            {packages.map((pkg, index) => (
              <div 
                key={index}
                className={`transition-all duration-700 ${packagesInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
                style={{ transitionDelay: `${(index + 2) * 150}ms` }}
              >
                <PriceTile
                  title={pkg.title}
                  price={pkg.price}
                  description={pkg.description}
                  features={pkg.features}
                  isPopular={pkg.isPopular}
                  ctaText="Zarezerwuj sesję"
                  onCtaClick={() => window.location.href = '/kontakt'}
                />
              </div>
            ))}
          </div>
          <div className={`text-center mt-12 transition-all duration-700 delay-500 ${packagesInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            <Button asChild variant="outline" className="cta-outline">
              <Link to="/cennik">Zobacz pełny cennik i wszystkie opcje</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="section-padding bg-secondary">
        <div className="max-w-6xl mx-auto">
          <h2 className="heading-lg text-center mb-12">Opinie</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="bg-card p-6 rounded-lg shadow-elegant">
                <div className="flex items-center space-x-4 mb-4">
                  <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center">
                    <span className="text-white font-semibold">{testimonial.avatar}</span>
                  </div>
                  <div>
                    <div className="font-semibold text-foreground">{testimonial.name}</div>
                    <div className="flex">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="h-4 w-4 fill-primary text-primary" />
                      ))}
                    </div>
                  </div>
                </div>
                <p className="text-muted-foreground italic">"{testimonial.text}"</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Preview */}
      <section className="section-padding bg-background">
        <div className="max-w-4xl mx-auto">
          <h2 className="heading-lg text-center mb-12">Kontakt</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-6">
              <div className="flex items-start space-x-4">
                <MapPin className="h-6 w-6 text-primary mt-1" />
                <div>
                  <div className="font-semibold text-foreground">Adres studia</div>
                  <div className="text-muted-foreground">
                    Laurens Janszoon Costerstraat 16<br />
                    5916 PS Venlo
                  </div>
                </div>
              </div>
              
              <div className="flex items-center space-x-4">
                <Phone className="h-6 w-6 text-primary" />
                <div>
                  <div className="font-semibold text-foreground">Telefon</div>
                  <a href="tel:+31658935803" className="text-muted-foreground hover:text-primary">
                    065 893 5803
                  </a>
                </div>
              </div>
              
              <div className="flex items-center space-x-4">
                <Mail className="h-6 w-6 text-primary" />
                <div>
                  <div className="font-semibold text-foreground">E-mail</div>
                  <a href="mailto:info@phietrec.nl" className="text-muted-foreground hover:text-primary">
                    info@phietrec.nl
                  </a>
                </div>
              </div>
              
              <div className="flex items-center space-x-4">
                <Clock className="h-6 w-6 text-primary" />
                <div>
                  <div className="font-semibold text-foreground">Godziny</div>
                  <div className="text-muted-foreground">
                    pn–pt 18:00–23:00<br />
                    weekendy na życzenie
                  </div>
                </div>
              </div>
            </div>
            
            <div className="bg-muted p-4 rounded-lg">
              <img 
                src={studioMain}
                alt="Wnętrze studia PhietRec w Venlo"
                className="w-full h-48 object-cover rounded-lg"
              />
            </div>
          </div>
          
          <div className="text-center mt-8">
            <Button asChild variant="default" className="cta-primary">
              <Link to="/kontakt">Pełny kontakt i rezerwacje</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Index;
