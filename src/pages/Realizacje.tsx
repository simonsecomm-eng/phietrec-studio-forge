import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Play, Filter } from "lucide-react";
import { Link } from "react-router-dom";
import BackgroundWaves from "@/components/Graphics/BackgroundWaves";
import { useInView } from "@/hooks/useInView";

const Realizacje = () => {
  const [selectedFilter, setSelectedFilter] = useState("Wszystkie");
  const [gridRef, gridInView] = useInView({ threshold: 0.1 });

  const filters = ["Wszystkie", "Rap", "Wokal", "Podcast", "Lektor", "Wywiad"];

  const projects = [
    {
      title: "Singiel 'Miasto Snów'",
      artist: "MC Krzysiek",
      type: "Rap",
      description: "Nagranie, miks i master singla. Pełne prowadzenie artysty od pomysłu do gotowego utworu.",
      duration: "3:42",
      year: 2024,
      services: ["Nagranie", "Miks", "Master", "Okładka"]
    },
    {
      title: "EP 'Nowe Początki'", 
      artist: "Anna Kowalska",
      type: "Wokal",
      description: "Trzypiosenkowy EP z wokalami pop. Kompletna produkcja od nagrań po mastering.",
      duration: "11:23",
      year: 2024,
      services: ["Nagranie", "Miks", "Master", "Projekt graficzny"]
    },
    {
      title: "Podcast 'Tech Talks PL'",
      artist: "Marcin Tech",
      type: "Podcast", 
      description: "Cykl 12 odcinków podcastu technologicznego. Nagranie i obróbka dla platformy Spotify.",
      duration: "45:00 avg",
      year: 2024,
      services: ["Nagranie", "Obróbka", "Mastering"]
    },
    {
      title: "Audiobook 'Historia Polski'",
      artist: "Prof. Jan Nowak",
      type: "Lektor",
      description: "Nagranie i obróbka 8-godzinnego audiobooka historycznego.",
      duration: "8:15:00", 
      year: 2023,
      services: ["Nagranie", "Obróbka", "Mastering"]
    },
    {
      title: "Album 'Uliczne Opowieści'",
      artist: "Banda z Venlo",
      type: "Rap",
      description: "Pełny album 10 utworów. Kompletna produkcja z przygotowaniem do tłoczni CD.",
      duration: "42:18",
      year: 2023,
      services: ["Nagranie", "Miks", "Master", "Okładka", "Tłocznia"]
    },
    {
      title: "Wywiad z Burmistrzem",
      artist: "Radio Venlo",
      type: "Wywiad",
      description: "Nagranie wywiadu z opcją wideo. Materiał dla stacji lokalnej.",
      duration: "28:45",
      year: 2024,
      services: ["Nagranie", "Obróbka audio", "Wideo"]
    }
  ];

  const filteredProjects = selectedFilter === "Wszystkie" 
    ? projects 
    : projects.filter(project => project.type === selectedFilter);

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="section-padding bg-background section-with-graphics relative">
        <BackgroundWaves variant="subtle" color="red" />
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <h1 className="heading-xl mb-6">Co już zrobiłem</h1>
          <p className="text-lead mb-8">
            Każdy projekt to historia. Każdy artysta miał swoje wyzwanie, swój cel, swoją wizję. Tutaj kilka przykładów tego, co udało mi się wspólnie z artystami stworzyć - od pojedynczych tracków po kompletne albumy.
          </p>
        </div>
      </section>

      {/* Filters */}
      <section className="py-8 bg-secondary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap justify-center gap-3">
            <Filter className="h-5 w-5 text-muted-foreground mt-2" />
            {filters.map((filter) => (
              <Button
                key={filter}
                variant={selectedFilter === filter ? "default" : "outline"}
                size="sm"
                onClick={() => setSelectedFilter(filter)}
                className={selectedFilter === filter ? "bg-primary text-primary-foreground" : ""}
              >
                {filter}
              </Button>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      <section ref={gridRef as React.RefObject<HTMLElement>} className="section-padding bg-background section-with-graphics relative">
        <BackgroundWaves variant="subtle" color="black" />
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProjects.map((project, index) => (
              <div 
                key={index} 
                className={`service-card transition-all duration-700 ${gridInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                {/* Project Image Placeholder */}
                <div className="w-full h-48 bg-gradient-to-br from-gray-300 to-gray-400 rounded-lg flex items-center justify-center text-gray-600 mb-4 relative group">
                  {/* [ZDJĘCIE REFERENCYJNE – DO PODMIANY] */}
                  <span className="text-sm">Okładka projektu</span>
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/50 transition-all duration-300 rounded-lg flex items-center justify-center opacity-0 group-hover:opacity-100">
                    <Play className="h-12 w-12 text-white" />
                  </div>
                </div>

                <div className="space-y-3">
                  <div className="flex items-start justify-between">
                    <Badge variant="secondary" className="text-xs">
                      {project.type}
                    </Badge>
                    <span className="text-xs text-muted-foreground">{project.year}</span>
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold text-foreground mb-1">{project.title}</h3>
                    <p className="text-sm text-muted-foreground font-medium">{project.artist}</p>
                  </div>

                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {project.description}
                  </p>

                  <div className="flex justify-between items-center text-xs text-muted-foreground">
                    <span>Czas: {project.duration}</span>
                  </div>

                  <div className="flex flex-wrap gap-1">
                    {project.services.map((service, serviceIndex) => (
                      <Badge key={serviceIndex} variant="outline" className="text-xs">
                        {service}
                      </Badge>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {filteredProjects.length === 0 && (
            <div className="text-center py-12">
              <p className="text-muted-foreground">
                Brak projektów w wybranej kategorii.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-secondary">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="heading-md mb-6 text-white">Twój projekt może być następny</h2>
          <p className="text-lead mb-8 text-white/90">
            Każda z tych realizacji zaczynała się od rozmowy. Może czas na Twoją? Skontaktuj się, opowiedz mi o swoim pomyśle - zobaczmy co możemy razem stworzyć.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild variant="default" className="cta-primary">
              <Link to="/kontakt">Rozpocznij projekt</Link>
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

export default Realizacje;