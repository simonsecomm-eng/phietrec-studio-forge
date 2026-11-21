import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Mic, Users, Headphones, Settings, Clock, Star, Phone, Mail, MapPin, ArrowRight, Zap, Award, TrendingUp, Calendar, Gift } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import ServiceCard from "@/components/Cards/ServiceCard";
import BackgroundWaves from "@/components/Graphics/BackgroundWaves";
import StreetGraphics from "@/components/Graphics/StreetGraphics";
import BookingCalendar from "@/components/Forms/BookingCalendar";
import ContactForm from "@/components/Forms/ContactForm";
import studioMain from "@/assets/studio-main.jpg";
import studioEquipment from "@/assets/studio-equipment.jpg";
import heroImage from "@/assets/hero-studio-new.jpg";
import blogRecording from "@/assets/blog-recording-basics.jpg";
import blogMixing from "@/assets/blog-mixing-tips.jpg";
import blogVocal from "@/assets/blog-vocal-recording.jpg";
import projectRap from "@/assets/project-rap-album.jpg";
import projectPodcast from "@/assets/project-podcast.jpg";
import projectPop from "@/assets/project-pop-single.jpg";
import piotrPhoto from "@/assets/piotr-photo.jpg";
import { useInView } from "@/hooks/useInView";

const Index = () => {
  const [heroRef, heroInView] = useInView({ threshold: 0.1 });
  const [servicesRef, servicesInView] = useInView({ threshold: 0.1 });
  const [whyUsRef, whyUsInView] = useInView({ threshold: 0.1 });
  const [blogRef, blogInView] = useInView({ threshold: 0.1 });
  const [projectsRef, projectsInView] = useInView({ threshold: 0.1 });
  const [contactRef, contactInView] = useInView({ threshold: 0.1 });

  const services = [
    {
      title: "Nagrania rap i wokale",
      description: "Profesjonalne nagrania rapowe i wokalne z pełnym wsparciem realizatora.",
      fullDescription: "Oferuję profesjonalne nagrania rapowych wokali i śpiewu w najwyższej jakości. Nagrywam na mikrofonach pojemnościowych AKG C314 przez interfejs Universal Audio Apollo, a odsłuch zapewniają monitory KRK i korektor dbx. Podczas sesji otrzymasz pełne wsparcie - pomogę Ci osiągnąć najlepsze brzmienie. Nagrywam wielościeżkowo, co pozwala na pełną kontrolę w miksie. Idealne zarówno dla początkujących, jak i doświadczonych artystów.",
      icon: Mic,
      link: "/oferta",
    },
    {
      title: "Podcasty i wywiady", 
      description: "Kompleksowa produkcja podcastów i wywiadów audio.",
      fullDescription: "Kompleksowa realizacja podcastów i wywiadów audio. Zapewniam profesjonalną akustykę, wysokiej klasy mikrofony (dla każdego uczestnika osobno). Post-produkcja obejmuje montaż, korekcję barw głosu, usuwanie szumów i masterowanie. Możliwość nagrania intro/outro oraz dodania efektów dźwiękowych. Oferuję również pomoc w dystrybucji na platformach podcastowych.",
      icon: Headphones,
      link: "/oferta",
    },
    {
      title: "Lektorzy i audiobooki",
      description: "Nagrania lektorskie i audiobooki w studyjnej jakości.",
      fullDescription: "Specjalizuję się w nagraniach lektorskich, audiobookach, reklam radiowych i materiałów voice-over. Studio wyposażone w kabinę akustyczną zapewnia idealne warunki do nagrań głosowych - brak pogłosu, szumów i niepożądanych dźwięków. Oferuję kierowanie sesją, profesjonalny montaż, korekcję błędów oraz mastering dostosowany do standardów platform streamingowych. Dostępne różne formaty plików i techniczne przygotowanie do emisji.",
      icon: Users,
      link: "/oferta",
    },
    {
      title: "Miks i mastering",
      description: "Profesjonalna obróbka dźwięku - od surowych nagrań po master.",
      fullDescription: "Profesjonalny miks i mastering w pełni cyfrowym środowisku na monitorach studyjnych KRK. Oferuję balans wszystkich ścieżek, equalizację, kompresję, efekty przestrzenne (reverb, delay), podniesienie głośności oraz finalne mastering zgodny ze standardami platform streamingowych (Spotify, Apple Music, YouTube). Możliwość revision i konsultacji na każdym etapie. Pracuję na projektach od 1 ścieżki (mastering) po pełne albumy wielościeżkowe. Dostępny również stem mastering.",
      icon: Settings,
      link: "/oferta",
    },
  ];

  const whyChooseUs = [
    {
      title: "Doświadczenie",
      description: "Lata pracy z artystami na każdym poziomie",
      icon: Award,
    },
    {
      title: "Jakość sprzętu",
      description: "Profesjonalne studio z najwyższej klasy wyposażeniem",
      icon: Zap,
    },
    {
      title: "Kompleksowa obsługa",
      description: "Od nagrania przez miks, master po okładkę",
      icon: TrendingUp,
    },
  ];

  const blogPosts = [
    {
      title: "Podstawy nagrywania rapowanych wokali",
      excerpt: "Jak ustawić mikrofon, kontrolować oddech i uzyskać czyste nagranie rapowanych wokali w studio.",
      image: blogRecording,
      date: "2024-03-15",
      category: "Poradnik"
    },
    {
      title: "5 błędów w miksie, które psują twój track",
      excerpt: "Najczęstsze problemy w miksowaniu i jak ich unikać - praktyczne wskazówki od realizatora.",
      image: blogMixing,
      date: "2024-03-10",
      category: "Mixing"
    },
    {
      title: "Jak przygotować się do pierwszej sesji nagraniowej",
      excerpt: "Co zabrać, jak się przygotować i czego oczekiwać podczas pierwszej wizyty w studio nagraniowym.",
      image: blogVocal,
      date: "2024-03-05",
      category: "Dla początkujących"
    }
  ];

  const recentProjects = [
    {
      title: "Album 'Uliczne Historie'",
      artist: "MC Flow",
      description: "Pełny album rapowy - 12 tracków z miksem, masterem i okładką",
      image: projectRap,
      type: "Album Rap"
    },
    {
      title: "Podcast 'Głosy Miasta'",
      artist: "Urban Stories",
      description: "20 odcinków podcastu z pełną produkcją audio i post-produkcją",
      image: projectPodcast,
      type: "Podcast"
    },
    {
      title: "Singiel 'Nowy Dzień'",
      artist: "Ania Kowalska",
      description: "Popowy singiel z produkcją, wokalami i masterem",
      image: projectPop,
      type: "Pop Single"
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
        className="hero-section section-with-graphics relative distressed"
        style={{ backgroundImage: `linear-gradient(rgba(0,0,0,0.6), rgba(0,0,0,0.8)), url(${heroImage})`, backgroundSize: 'cover', backgroundPosition: 'center' }}
      >
        <BackgroundWaves variant="prominent" color="red" />
        <StreetGraphics variant="palm" position="top-left" />
        <StreetGraphics variant="spray" position="bottom-right" />
        <StreetGraphics variant="tape" position="top-right" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            {/* Left side - Hero content */}
            <div className="text-left lg:pr-8">
              <h1 className={`heading-xl mb-6 text-white drop-shadow-2xl transition-all duration-1000 ${heroInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
                PhietRec<br />Studio Venlo
              </h1>
              <p className={`text-lead mb-8 text-white/90 drop-shadow-lg transition-all duration-1000 delay-200 ${heroInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
                Profesjonalne nagrania, miks i mastering. Rap, wokale, podcasty, lektorzy. Kompleksowa realizacja od A do Z.
              </p>
              
              <div className={`flex flex-col sm:flex-row gap-4 mb-8 transition-all duration-1000 delay-400 ${heroInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
                <Button asChild variant="default" size="lg" className="cta-primary shadow-2xl">
                  <Link to="/oferta">Zobacz ofertę</Link>
                </Button>
                <Button asChild variant="outline" size="lg" className="border-2 border-white text-black bg-white hover:bg-white/90">
                  <Link to="/studio">Zobacz studio</Link>
                </Button>
              </div>
              
              {/* Hours Info */}
              <div className={`bg-black/40 backdrop-blur-md rounded-lg px-6 py-3 inline-flex items-center space-x-3 border border-white/20 transition-all duration-1000 delay-600 ${heroInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
                <Clock className="h-5 w-5 text-primary" />
                <span className="text-sm text-white">pn–pt 18:00–23:00, weekendy na życzenie</span>
              </div>
            </div>

            {/* Right side - Booking Calendar (desktop only) */}
            <div className={`hidden lg:block transition-all duration-1000 delay-800 ${heroInView ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-8'}`}>
              <BookingCalendar />
            </div>
          </div>
        </div>
      </section>

      {/* Booking Calendar - mobile / tablet */}
      <section className="lg:hidden section-padding bg-secondary">
        <div className="max-w-xl mx-auto">
          <h2 className="heading-md text-white text-center">Zarezerwuj termin</h2>
          <p className="text-lead mx-auto text-center text-white/70 mb-8">
            Wybierz dzień i godzinę - resztę ustalimy w formularzu.
          </p>
          <BookingCalendar />
        </div>
      </section>



      {/* Services Section */}
      <section ref={servicesRef as React.RefObject<HTMLElement>} className="section-padding section-with-graphics relative distressed" style={{ background: 'var(--gradient-dark)' }}>
        <BackgroundWaves variant="subtle" color="black" />
        <StreetGraphics variant="sticker" position="top-right" />
        <div className="max-w-7xl mx-auto relative z-10">
          <h2 className={`heading-lg text-center mb-4 text-white transition-all duration-700 ${servicesInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            USŁUGI //
          </h2>
          <p className={`text-center text-white/70 mb-12 max-w-2xl mx-auto transition-all duration-700 delay-100 ${servicesInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            Kompleksowa realizacja audio - od surowego nagrania po gotowy materiał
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
                  fullDescription={service.fullDescription}
                  icon={service.icon}
                  link={service.link}
                />
              </div>
            ))}
          </div>
          <div className={`text-center mt-12 transition-all duration-700 delay-600 ${servicesInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            <Button asChild variant="outline" className="cta-outline">
              <Link to="/oferta">
                Pełna oferta i cennik
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section ref={whyUsRef as React.RefObject<HTMLElement>} className="section-padding bg-background section-with-graphics relative distressed">
        <BackgroundWaves variant="subtle" color="red" />
        <StreetGraphics variant="palm" position="bottom-left" />
        <StreetGraphics variant="spray" position="top-right" />
        <div className="max-w-7xl mx-auto relative z-10">
          <h2 className={`heading-lg text-center mb-4 transition-all duration-700 ${whyUsInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            // DLACZEGO WARTO U MNIE
          </h2>
          <p className={`text-center text-muted-foreground mb-12 max-w-2xl mx-auto transition-all duration-700 delay-100 ${whyUsInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            Studio nagraniowe w Venlo z profesjonalnym podejściem
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {whyChooseUs.map((item, index) => (
              <div 
                key={index}
                className={`service-card text-center transition-all duration-700 ${whyUsInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
                style={{ transitionDelay: `${(index + 2) * 100}ms` }}
              >
                <div className="flex justify-center mb-4">
                  <div className="p-4 bg-primary/10 rounded-lg">
                    <item.icon className="h-8 w-8 text-primary" />
                  </div>
                </div>
                <h3 className="text-xl font-heading font-semibold mb-3">{item.title}</h3>
                <p className="text-muted-foreground">{item.description}</p>
              </div>
            ))}
          </div>
          <div className={`text-center mt-12 transition-all duration-700 delay-600 ${whyUsInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            <Button asChild variant="outline" className="cta-outline">
              <Link to="/o-nas">
                Poznaj historię studia
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Meet Piotr Section */}
      <section className="section-padding bg-background section-with-graphics relative distressed">
        <BackgroundWaves variant="subtle" color="black" />
        <div className="max-w-6xl mx-auto relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="rounded-2xl overflow-hidden shadow-elegant">
              <img
                src={piotrPhoto}
                alt="Piotr Szymczak - realizator dźwięku w studiu PhietRec"
                className="w-full h-[500px] object-cover"
              />
            </div>
            <div>
              <h2 className="heading-lg mb-6">// POZNAJ PIOTRA</h2>
              <p className="text-lead mb-6 text-muted-foreground">
                Cześć, jestem Piotr - założyciel i realizator dźwięku w PhietRec. Prowadzę Cię przez cały proces nagrania od pierwszego pomysłu aż po gotowy master. Robię to, co kocham i wiem, że to słychać w każdym projekcie.
              </p>
              <Button asChild variant="default" className="cta-primary">
                <Link to="/o-nas">
                  Poznaj moją historię
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Gift Voucher Section */}
      <section className="section-padding section-with-graphics relative distressed" style={{ background: 'var(--gradient-dark)' }}>
        <BackgroundWaves variant="subtle" color="red" />
        <StreetGraphics variant="sticker" position="top-left" />
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center gap-2 bg-primary/20 border border-primary/30 rounded-full px-4 py-2 mb-6">
                <Gift className="h-4 w-4 text-primary" />
                <span className="text-sm text-primary font-medium">Voucher Podarunkowy</span>
              </div>
              <h2 className="heading-lg mb-6 text-white">
                // PODARUJ MUZYCZNY PREZENT
              </h2>
              <p className="text-lead mb-6 text-white/80">
                Szukasz wyjątkowego prezentu dla kogoś, kto marzy o nagraniu własnej muzyki? 
                Voucher do studia nagrań to idealny pomysł na urodziny, święta czy każdą inną okazję.
              </p>
              <ul className="space-y-3 mb-8">
                {[
                  "Wybierz dowolną kwotę od 50€ do 1000€",
                  "Voucher ważny przez 12 miesięcy",
                  "Wysyłka natychmiast na email",
                  "Personalizowana dedykacja"
                ].map((item, index) => (
                  <li key={index} className="flex items-center gap-3 text-white/70">
                    <div className="w-2 h-2 rounded-full bg-primary" />
                    {item}
                  </li>
                ))}
              </ul>
              <Button asChild variant="default" size="lg" className="cta-primary">
                <Link to="/voucher">
                  <Gift className="mr-2 h-5 w-5" />
                  Kup voucher podarunkowy
                </Link>
              </Button>
            </div>
            <div className="relative">
              <div className="bg-gradient-to-br from-primary to-primary/80 rounded-2xl p-8 text-white transform rotate-2 hover:rotate-0 transition-transform duration-300">
                <div className="absolute top-4 right-4 opacity-30">
                  <Gift className="h-16 w-16" />
                </div>
                <div className="space-y-4">
                  <div className="flex items-center gap-2">
                    <Gift className="h-6 w-6" />
                    <span className="font-semibold text-lg">Phietrec Studio</span>
                  </div>
                  <div className="text-6xl font-bold">100€</div>
                  <p className="text-white/80">Voucher podarunkowy do studia nagrań</p>
                  <div className="pt-4 border-t border-white/20">
                    <p className="text-sm text-white/60">Przykładowa wartość vouchera</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Produkcja CD Section */}
      <section className="section-padding bg-background relative overflow-hidden">
        <BackgroundWaves variant="subtle" color="red" />
        <div className="max-w-6xl mx-auto relative z-10">
          <div className="text-center mb-10">
            <Badge className="mb-4 bg-primary text-primary-foreground uppercase tracking-widest">
              Nowość
            </Badge>
            <h2 className="heading-lg mb-4">Wydaj muzykę na płycie</h2>
            <p className="text-lead max-w-2xl mx-auto">
              Poza nagraniem i masteringiem zamówisz u mnie fizyczne wydawnictwo:
              tłoczenie i nagrywanie płyt CD, DigiPaki, koperty, booklety,
              opakowania winylowe oraz pendrivy z Twoim albumem.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
            {[
              { title: "Płyty CD", desc: "Nagrywane lub tłoczone, z nadrukiem w pełnym kolorze." },
              { title: "DigiPaki i UniPaki", desc: "Kartonowe opakowania na 1-3 płyty, z bookletem." },
              { title: "Winyl i koperty", desc: "Koperty 7\", 10\", 12\" oraz labele na płyty." },
              { title: "Pendrive", desc: "Album na nośniku USB w Penpaku lub futerale." },
            ].map((item) => (
              <div key={item.title} className="service-card text-left hover-lift">
                <h3 className="text-lg font-heading uppercase tracking-wider mb-2 text-foreground">
                  {item.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
          <div className="text-center">
            <Button asChild className="cta-primary">
              <Link to="/produkcja-cd">
                Sprawdź produkcję płyt <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>




      {/* Recent Projects Section - TEMPORARILY HIDDEN */}
      {false && (
      <section ref={projectsRef as React.RefObject<HTMLElement>} className="section-padding section-with-graphics relative distressed" style={{ background: 'var(--gradient-dark)' }}>
        <BackgroundWaves variant="subtle" color="black" />
        <StreetGraphics variant="palm" position="top-right" />
        <div className="max-w-7xl mx-auto relative z-10">
          <h2 className={`heading-lg text-center mb-4 text-white transition-all duration-700 ${projectsInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            // OSTATNIE REALIZACJE
          </h2>
          <p className={`text-center text-white/70 mb-12 max-w-2xl mx-auto transition-all duration-700 delay-100 ${projectsInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            Zobacz co ostatnio powstało w PhietRec
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {recentProjects.map((project, index) => (
              <div 
                key={index}
                className={`service-card overflow-hidden group transition-all duration-700 hover:-translate-y-2 ${projectsInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
                style={{ transitionDelay: `${(index + 2) * 100}ms` }}
              >
                <div className="relative h-64 overflow-hidden">
                  <img 
                    src={project.image} 
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent"></div>
                  <Badge className="absolute top-3 right-3 bg-primary text-white font-heading">
                    {project.type}
                  </Badge>
                  <div className="absolute bottom-0 left-0 right-0 p-6">
                    <h3 className="text-xl font-heading uppercase text-white mb-2">{project.title}</h3>
                    <p className="text-sm text-white/80 font-body mb-1">{project.artist}</p>
                  </div>
                </div>
                <div className="p-6">
                  <p className="text-muted-foreground font-body text-sm mb-4">{project.description}</p>
                  <Button variant="ghost" className="p-0 h-auto text-primary hover:text-primary/80 font-heading uppercase text-sm">
                    Zobacz więcej <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </div>
              </div>
            ))}
          </div>
          <div className={`text-center mt-12 transition-all duration-700 delay-600 ${projectsInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            <Button asChild variant="outline" className="cta-outline">
              <Link to="/realizacje">
                Wszystkie realizacje
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>
      )}

      {/* Studio Equipment Teaser */}
      <section className="section-padding bg-background section-with-graphics relative distressed">
        <BackgroundWaves variant="subtle" color="black" />
        <StreetGraphics variant="tape" position="bottom-right" />
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="heading-lg mb-6">// SPRZĘT</h2>
              <p className="text-lead mb-6">
                Universal Audio Apollo, mikrofony AKG C314, monitory KRK, korektor dbx - każdy element studia został wybrany z myślą o najwyższej jakości nagrań.
              </p>
              <Button asChild variant="outline" className="cta-outline mb-4">
                <Link to="/studio">
                  Zobacz pełne wyposażenie
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              <Button asChild variant="default" className="cta-primary graffiti-border">
                <Link to="/studio">
                  Zobacz jak pracuję //
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </div>
            <div className="relative h-64 md:h-96">
              <img 
                src={studioEquipment} 
                alt="Sprzęt w studio PhietRec" 
                className="w-full h-full object-cover rounded-lg shadow-elegant graffiti-border"
              />
              <StreetGraphics variant="sticker" position="top-right" />
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials - TEMPORARILY HIDDEN */}
      {false && (
      <section className="section-padding distressed relative" style={{ background: 'var(--gradient-dark)' }}>
        <StreetGraphics variant="palm" position="top-right" />
        <BackgroundWaves variant="subtle" color="black" />
        <div className="max-w-6xl mx-auto relative z-10">
          <h2 className="heading-lg text-center mb-12 text-white">// OPINIE</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="bg-white p-6 rounded-lg shadow-elegant border border-white/10">
                <div className="flex items-center space-x-4 mb-4">
                  <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center">
                    <span className="text-white font-semibold">{testimonial.avatar}</span>
                  </div>
                  <div>
                    <div className="font-semibold text-black">{testimonial.name}</div>
                    <div className="flex">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="h-4 w-4 fill-primary text-primary" />
                      ))}
                    </div>
                  </div>
                </div>
                <p className="text-gray-700 italic">"{testimonial.text}"</p>
              </div>
            ))}
          </div>
          <div className="text-center mt-12">
            <Button asChild variant="outline" className="border-2 border-white text-white hover:bg-white hover:text-black">
              <Link to="/realizacje">
                Zobacz moje realizacje
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>
      )}

      {/* Blog Posts Section */}
      <section ref={blogRef as React.RefObject<HTMLElement>} className="section-padding bg-background section-with-graphics relative distressed">
        <BackgroundWaves variant="subtle" color="red" />
        <StreetGraphics variant="sticker" position="bottom-left" />
        <div className="max-w-7xl mx-auto relative z-10">
          <h2 className={`heading-lg text-center mb-4 text-foreground transition-all duration-700 ${blogInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            // WIEDZA
          </h2>
          <p className={`text-center text-muted-foreground mb-12 max-w-2xl mx-auto transition-all duration-700 delay-100 ${blogInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            Praktyczne porady i wiedza o produkcji muzycznej
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {blogPosts.map((post, index) => (
              <article 
                key={index}
                className={`service-card overflow-hidden transition-all duration-700 hover:-translate-y-2 ${blogInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
                style={{ transitionDelay: `${(index + 2) * 100}ms` }}
              >
                <div className="relative h-48 overflow-hidden">
                  <img 
                    src={post.image} 
                    alt={post.title}
                    className="w-full h-full object-cover"
                  />
                  <Badge className="absolute top-3 left-3 bg-primary text-white font-heading">
                    {post.category}
                  </Badge>
                </div>
                <div className="p-6">
                  <div className="flex items-center space-x-2 text-sm text-muted-foreground mb-3 font-body">
                    <Calendar className="h-4 w-4" />
                    <span>{new Date(post.date).toLocaleDateString('pl-PL')}</span>
                  </div>
                  <h3 className="text-xl font-heading uppercase mb-3 leading-tight">{post.title}</h3>
                  <p className="text-muted-foreground font-body text-sm leading-relaxed mb-4">{post.excerpt}</p>
                  <Button variant="ghost" className="p-0 h-auto text-primary hover:text-primary/80 font-heading uppercase text-sm">
                    Czytaj dalej <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </div>
              </article>
            ))}
          </div>
          <div className={`text-center mt-12 transition-all duration-700 delay-600 ${blogInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            <Button asChild variant="outline" className="border-2 border-primary text-primary hover:bg-primary hover:text-white">
              <Link to="/blog">
                Wszystkie artykuły
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>


      {/* Contact Form Section */}
      <section ref={contactRef as React.RefObject<HTMLElement>} className="section-padding bg-background distressed relative">
        <StreetGraphics variant="spray" position="top-left" />
        <StreetGraphics variant="tape" position="bottom-right" />
        <div className="max-w-4xl mx-auto relative z-10">
          <h2 className={`heading-lg text-center mb-4 transition-all duration-700 ${contactInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            // KONTAKT
          </h2>
          <p className={`text-center text-muted-foreground mb-12 transition-all duration-700 delay-100 ${contactInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            Masz pytania? Wypełnij formularz lub zadzwoń
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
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
            
            <div className={`transition-all duration-700 delay-200 ${contactInView ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-8'}`}>
              <ContactForm />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Index;
