import { Shield, Headphones, Mic, Monitor, Settings, HardDrive } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import studioMain from "@/assets/studio-main.jpg";
import studioControl from "@/assets/studio-control.jpg";
import studioWide from "@/assets/studio-wide.jpg";
import studioDetail1 from "@/assets/studio-detail-1.jpg";
import studioDetail2 from "@/assets/studio-detail-2.jpg";
import studioDetail3 from "@/assets/studio-detail-3.jpg";
import studioDetail4 from "@/assets/studio-detail-4.jpg";
import studioDetail5 from "@/assets/studio-detail-5.jpg";
import studioDetail6 from "@/assets/studio-detail-6.jpg";

const Studio = () => {
  const acousticsFeatures = [
    {
      name: "Panele akustyczne",
      description: "Profesjonalne panele pochłaniające odbicia i eliminujące pogłos"
    },
    {
      name: "Basstrapy",
      description: "Skuteczne tłumienie niskich częstotliwości w narożnikach pomieszczenia"
    },
    {
      name: "Pianki akustyczne", 
      description: "Dodatkowa izolacja i kontrola akustyki pomieszczenia"
    },
    {
      name: "Dyfuzory",
      description: "Równomierne rozpraszanie dźwięku dla naturalnego brzmienia"
    }
  ];

  const equipment = [
    {
      category: "Mikrofony i preamp",
      icon: Mic,
      items: [
        "AKG C314 - mikrofon pojemnościowy",
        "Reflection filter SE - izolacja od odbić",
        "Pop-filter - eliminacja szmeru powietrza",
        "Interfejs Apollo - profesjonalna konwersja"
      ]
    },
    {
      category: "Monitory i słuchawki",
      icon: Headphones, 
      items: [
        "KRK G4 R8 - monitory studyjne",
        "Wzmacniacz Behringer HA400",
        "Słuchawki DT880 Pro",
        "Słuchawki Scarlett Studio"
      ]
    },
    {
      category: "Oprogramowanie i wtyczki",
      icon: Settings,
      items: [
        "DAW Reaper - główna stacja robocza",
        "Profesjonalne wtyczki kompresji",
        "Eqalizery i reverby",
        "Mastering suite"
      ]
    }
  ];

  const workflow = [
    {
      icon: Shield,
      title: "Bezpieczeństwo danych",
      description: "Wszystkie sesje automatycznie backupowane na kilku nośnikach. Dane klientów przechowywane zgodnie z RODO."
    },
    {
      icon: Monitor,
      title: "Flow pracy",
      description: "Sesje prowadzone w komfortowym tempie z przerwami. Możliwość podglądu nagrań na bieżąco."
    },
    {
      icon: HardDrive,
      title: "Archiwizacja",
      description: "Projekty przechowywane przez 12 miesięcy. Na życzenie dłużej lub przekazanie plików źródłowych."
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="section-padding bg-background">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="heading-xl mb-6">Studio i sprzęt</h1>
          <p className="text-lead mb-8">
            To tu powstają Twoje nagrania. Każdy element studia - od mikrofonów po akustykę - wybrałem z myślą o tym, żeby Twój głos brzmiał najlepiej jak to możliwe. Przygotowałem przestrzeń, w której czujesz się swobodnie i możesz skupić się na tym, co najważniejsze - na muzyce.
          </p>
        </div>
      </section>

      {/* Acoustics */}
      <section className="section-padding bg-secondary">
        <div className="max-w-6xl mx-auto">
          <h2 className="heading-lg text-center mb-12 text-white">Akustyka pomieszczenia</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
            {acousticsFeatures.map((feature, index) => (
              <div key={index} className="bg-card p-6 rounded-lg border border-border">
                <h3 className="text-lg font-semibold text-foreground mb-3">{feature.name}</h3>
                <p className="text-muted-foreground">{feature.description}</p>
              </div>
            ))}
          </div>
          
          {/* Studio Images */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="bg-muted rounded-lg p-4 text-center">
              <img 
                src={studioDetail1}
                alt="Sprzęt studyjny - detale produkcji muzycznej"
                className="w-full h-64 object-cover rounded-lg mb-4"
              />
              <p className="text-sm text-muted-foreground">Profesjonalny sprzęt produkcyjny</p>
            </div>
            <div className="bg-muted rounded-lg p-4 text-center">
              <img 
                src={studioDetail2}
                alt="Stanowisko producenckie z kolorowymi akcentami"
                className="w-full h-64 object-cover rounded-lg mb-4"
              />
              <p className="text-sm text-muted-foreground">Stanowisko produkcyjne</p>
            </div>
            <div className="bg-muted rounded-lg p-4 text-center">
              <img 
                src={studioDetail3}
                alt="Słuchawki Audio-Technica i sprzęt nagraniowy"
                className="w-full h-64 object-cover rounded-lg mb-4"
              />
              <p className="text-sm text-muted-foreground">Słuchawki i interfejs audio</p>
            </div>
            <div className="bg-muted rounded-lg p-4 text-center">
              <img 
                src={studioDetail4}
                alt="Praca w studiu - sesja nagraniowa"
                className="w-full h-64 object-cover rounded-lg mb-4"
              />
              <p className="text-sm text-muted-foreground">Sesja nagraniowa w trakcie</p>
            </div>
            <div className="bg-muted rounded-lg p-4 text-center">
              <img 
                src={studioDetail5}
                alt="Kabina nagraniowa z panelami akustycznymi"
                className="w-full h-64 object-cover rounded-lg mb-4"
              />
              <p className="text-sm text-muted-foreground">Kabina nagraniowa z pełnym wyposażeniem</p>
            </div>
            <div className="bg-muted rounded-lg p-4 text-center">
              <img 
                src={studioDetail6}
                alt="Stanowisko realizatora z monitorami KRK"
                className="w-full h-64 object-cover rounded-lg mb-4"
              />
              <p className="text-sm text-muted-foreground">Stanowisko realizatora z monitorami KRK</p>
            </div>
          </div>
        </div>
      </section>

      {/* Equipment */}
      <section className="section-padding bg-background">
        <div className="max-w-7xl mx-auto">
          <h2 className="heading-lg text-center mb-12">Profesjonalny sprzęt</h2>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {equipment.map((category, index) => (
              <div key={index} className="service-card">
                <div className="flex items-center space-x-3 mb-6">
                  <div className="p-3 bg-primary/10 rounded-lg">
                    <category.icon className="h-8 w-8 text-primary" />
                  </div>
                  <h3 className="text-xl font-semibold text-foreground">{category.category}</h3>
                </div>
                <ul className="space-y-3">
                  {category.items.map((item, itemIndex) => (
                    <li key={itemIndex} className="flex items-start space-x-2">
                      <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></div>
                      <span className="text-muted-foreground text-sm leading-relaxed">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Workflow & Security */}
      <section className="section-padding bg-secondary">
        <div className="max-w-6xl mx-auto">
          <h2 className="heading-lg text-center mb-12 text-white">Sposób pracy</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {workflow.map((item, index) => (
              <div key={index} className="text-center">
                <div className="w-16 h-16 bg-primary text-primary-foreground rounded-full flex items-center justify-center mx-auto mb-6">
                  <item.icon className="h-8 w-8" />
                </div>
                <h3 className="text-xl font-semibold text-white mb-4">{item.title}</h3>
                <p className="text-white/80 leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Technical Specs */}
      <section className="section-padding bg-background">
        <div className="max-w-4xl mx-auto">
          <h2 className="heading-lg text-center mb-12">Specyfikacja techniczna</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-card p-6 rounded-lg border border-border">
              <h3 className="text-lg font-semibold text-foreground mb-4">Parametry nagrania</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>• Rozdzielczość: 24-bit / 96kHz</li>
                <li>• Formaty wyjściowe: WAV, MP3, FLAC</li>
                <li>• Mastering pod LUFS streaming</li>
                <li>• Backup na 3 niezależnych dyskach</li>
              </ul>
            </div>
            <div className="bg-card p-6 rounded-lg border border-border">
              <h3 className="text-lg font-semibold text-foreground mb-4">Kompatybilność</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>• Spotify, Apple Music, YouTube</li>
                <li>• Tidal, Deezer, Amazon Music</li>
                <li>• Mastering pod CD i winyl</li>
                <li>• Formaty podcastów (Anchor, iTunes)</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-secondary">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="heading-md mb-6 text-white">Gotowy na profesjonalne nagranie?</h2>
          <p className="text-lead mb-8">
            Przyjedź, posłuchaj jak brzmi studio i przekonaj się, że to miejsce, gdzie Twój pomysł stanie się rzeczywistością. Zarezerwuj sesję i zacznijmy tworzyć.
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

export default Studio;