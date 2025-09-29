import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Mic, Users, Headphones, Video, Clock, CheckCircle, Star, Phone, Mail, MapPin } from "lucide-react";
import ServiceCard from "@/components/Cards/ServiceCard";
import PriceTile from "@/components/Cards/PriceTile";
import heroImage from "@/assets/hero-studio.jpg";
import studioMain from "@/assets/studio-main.jpg";

const Index = () => {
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
    "Kończę to, co zaczynam. Sam pamiętam frustrację niedokończonych projektów. W PhietRec każda sesja ma konkretny cel i kończy się gotowym materiałem.",
    "Pamiętam swoje początki. Wiem, jak to jest stać pierwszy raz przed mikrofonem. Dlatego cierpliwie pokazuję, jak nagrywać i wydobywać z siebie to, co najlepsze.",
    "Zainwestowałem w sprzęt. Studio to moja pasja. Każdy element jest przemyślany, żeby Twój głos brzmiał najlepiej jak to możliwe.",
    "Robię wszystko w jednym miejscu. Nagranie, miks, master, okładka, przygotowanie do tłoczni. Nie musisz szukać kilku różnych miejsc."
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
        className="hero-section"
        style={{ backgroundImage: `linear-gradient(rgba(0,0,0,0.4), rgba(0,0,0,0.6)), url(${heroImage})`, backgroundSize: 'cover', backgroundPosition: 'center' }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white relative z-10">
          <h1 className="heading-xl mb-6">
            Studio nagraniowe w Venlo.<br />
            Od pomysłu do gotowego materiału.
          </h1>
          <p className="text-lead mb-8 max-w-2xl mx-auto">
            Cześć, jestem Piotr. Prowadzę PhietRec - miejsce, gdzie Twój pomysł staje się profesjonalnym nagraniem. Pomagam raperowi, wokalistom i podcasterom przejść całą drogę od pierwszej próby do gotowego pliku.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <Button asChild variant="default" size="lg" className="cta-primary">
              <Link to="/kontakt">Zarezerwuj termin</Link>
            </Button>
            <Button asChild variant="outline" size="lg" className="cta-outline">
              <Link to="/oferta">Zobacz ofertę</Link>
            </Button>
          </div>
          
          {/* Hours Info Banner */}
          <div className="bg-black/30 backdrop-blur-sm rounded-lg px-6 py-3 inline-flex items-center space-x-3">
            <Clock className="h-5 w-5 text-primary" />
            <span className="text-sm">pn–pt 18:00–23:00, weekendy na życzenie</span>
          </div>
        </div>
      </section>

      {/* For Who Section */}
      <section className="section-padding bg-background">
        <div className="max-w-7xl mx-auto">
          <h2 className="heading-lg text-center mb-12">Dla kogo</h2>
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

      {/* Why Us Section */}
      <section className="section-padding bg-secondary">
        <div className="max-w-4xl mx-auto">
          <h2 className="heading-lg text-center mb-12">Dlaczego zaczynałem PhietRec</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {whyUs.map((point, index) => (
              <div key={index} className="flex items-start space-x-4">
                <div className="p-2 bg-primary rounded-full">
                  <CheckCircle className="h-5 w-5 text-white" />
                </div>
                <p className="text-foreground leading-relaxed">{point}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Popular Packages */}
      <section className="section-padding bg-background">
        <div className="max-w-7xl mx-auto">
          <h2 className="heading-lg text-center mb-4">Najpopularniejsze pakiety</h2>
          <p className="text-center text-muted-foreground mb-12">Wybierz pakiet dostosowany do Twoich potrzeb</p>
          <div className="grid-pricing">
            {packages.map((pkg, index) => (
              <PriceTile
                key={index}
                title={pkg.title}
                price={pkg.price}
                description={pkg.description}
                features={pkg.features}
                isPopular={pkg.isPopular}
                ctaText="Zarezerwuj sesję"
                onCtaClick={() => window.location.href = '/kontakt'}
              />
            ))}
          </div>
          <div className="text-center mt-12">
            <Button asChild variant="outline" className="cta-outline">
              <Link to="/cennik">Zobacz pełny cennik</Link>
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
