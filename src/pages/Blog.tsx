import { Calendar, User, ArrowRight, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Link } from "react-router-dom";
import BackgroundWaves from "@/components/Graphics/BackgroundWaves";

const Blog = () => {
  const posts = [
    {
      title: "Twoja pierwsza sesja w studio - co musisz wiedzieć",
      excerpt: "Pamiętam swoją pierwszą sesję nagraniową. Byłem spięty, nie wiedziałem jak stanąć do mikrofonu, czy mogę prosić o powtórkę. Dziś dzielę się tym, co sam chciałbym wtedy usłyszeć - praktycznymi wskazówkami, które pomogą Ci poczuć się pewnie i wykorzystać czas w studio maksymalnie.",
      author: "Piotr Szymczak",
      date: "2 stycznia 2025",
      readTime: "6 min",
      category: "Poradniki",
      slug: "pierwsza-sesja-w-studio"
    },
    {
      title: "Dlaczego podcast z kiepskim dźwiękiem to stracona szansa", 
      excerpt: "Możesz mieć najlepsze treści na świecie, ale jeśli ludzie nie mogą Cię słuchać przez szum, echo czy trzaski - odpadną po dwóch minutach. Pokazuję jak nagrać podcast, który brzmi profesjonalnie i zatrzymuje uwagę słuchaczy od pierwszej do ostatniej sekundy.",
      author: "Piotr Szymczak", 
      date: "10 stycznia 2025",
      readTime: "8 min",
      category: "Podcast",
      slug: "dlaczego-jakosc-dzwieku-w-podcastach-ma-znaczenie"
    },
    {
      title: "Rap a technika mikrofonu - dystans ma znaczenie",
      excerpt: "Wielu raperów nie zdaje sobie sprawy, jak duży wpływ na brzmienie ma odległość od mikrofonu. Za blisko - przesterowanie i efekt 'bombowy'. Za daleko - brak intymności i energii. Pokazuję jak znaleźć sweet spot i wykorzystać charakterystykę mikrofonu do kreowania własnego brzmienia.",
      author: "Piotr Szymczak",
      date: "18 stycznia 2025",
      readTime: "5 min",
      category: "Rap",
      slug: "technika-mikrofonu-w-rapie"
    },
    {
      title: "Mastering pod streaming - głośno nie znaczy dobrze",
      excerpt: "Spotify, Apple Music, YouTube - każda platforma ma swoje standardy głośności. Próba 'wygrania wojny głośności' kończy się zniekształceniami i kompresją przez algorytmy platform. Wyjaśniam czym jest LUFS i dlaczego właściwy mastering to nie tylko 'zrobić głośniej'.",
      author: "Piotr Szymczak",
      date: "25 stycznia 2025",
      readTime: "7 min",
      category: "Technologia",
      slug: "mastering-pod-streaming-standardy-lufs"
    },
    {
      title: "3 błędy początkujących wokalistów (i jak ich uniknąć)",
      excerpt: "Po sesjach z dziesiątkami wokalistów widzę powtarzające się wzorce. Złe nawyki oddechowe, sztywna postawa, brak pewności siebie przy pierwszych próbach. Dzielę się obserwacjami i konkretnymi ćwiczeniami, które pomogą Ci zabrzmieć lepiej już podczas pierwszej sesji.",
      author: "Piotr Szymczak",
      date: "1 lutego 2025",
      readTime: "6 min",
      category: "Wokal",
      slug: "bledy-poczatkujacych-wokalistow"
    }
  ];

  const categories = ["Wszystkie", "Poradniki", "Podcast", "Rap", "Wokal", "Technologia"];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="section-padding bg-background section-with-graphics relative">
        <BackgroundWaves variant="subtle" color="red" />
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <h1 className="heading-xl mb-6">Blog - Notatki ze studia</h1>
          <p className="text-lead mb-8">
            To co wyciągnąłem z lat pracy w PhietRec. Praktyczne porady, błędy których sam się nauczyłem i rozwiązania, które sprawdzają się na co dzień. Bez teorii ze słowników - same rzeczy, które możesz zastosować już dziś.
          </p>
        </div>
      </section>

      {/* Categories Filter */}
      <section className="py-8 bg-secondary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap justify-center gap-3">
            {categories.map((category) => (
              <Button
                key={category}
                variant={category === "Wszystkie" ? "default" : "outline"}
                size="sm"
                className={category === "Wszystkie" ? "bg-primary text-primary-foreground" : ""}
              >
                {category}
              </Button>
            ))}
          </div>
        </div>
      </section>

      {/* Blog Posts */}
      <section className="section-padding bg-background section-with-graphics relative">
        <BackgroundWaves variant="subtle" color="black" />
        <div className="max-w-4xl mx-auto relative z-10">
          {posts.length === 0 ? (
            <div className="text-center py-16">
              <Calendar className="h-16 w-16 text-muted-foreground mx-auto mb-6" />
              <h2 className="text-2xl font-semibold text-foreground mb-4">Blog w przygotowaniu</h2>
              <p className="text-muted-foreground mb-8">
                Pracujemy nad wartościowymi artykułami dla naszych czytelników. 
                Wkrótce znajdziesz tutaj praktyczne porady dotyczące nagrań i produkcji muzycznej.
              </p>
              <Button asChild variant="outline" className="cta-outline">
                <Link to="/kontakt">Skontaktuj się z nami</Link>
              </Button>
            </div>
          ) : (
            <div className="space-y-8">
              {posts.map((post, index) => (
                <article key={index} className="service-card">
                  <div className="flex items-center space-x-4 mb-4">
                    <Badge variant="secondary">{post.category}</Badge>
                  </div>

                  <h2 className="text-2xl font-bold text-foreground mb-3 hover:text-primary transition-colors cursor-pointer">
                    <Link to={`/blog/${post.slug}`}>{post.title}</Link>
                  </h2>

                  <p className="text-muted-foreground leading-relaxed mb-4">
                    {post.excerpt}
                  </p>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                      <div className="flex items-center space-x-1">
                        <User className="h-4 w-4" />
                        <span>{post.author}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Calendar className="h-4 w-4" />
                        <span>{post.date}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Clock className="h-4 w-4" />
                        <span>{post.readTime} czytania</span>
                      </div>
                    </div>

                    <Button variant="ghost" size="sm" className="text-primary hover:text-primary/80">
                      <span className="mr-2">Czytaj więcej</span>
                      <ArrowRight className="h-4 w-4" />
                    </Button>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Newsletter Signup */}
      <section className="section-padding bg-secondary">
        <div className="max-w-4xl mx-auto">
          <div className="bg-card border border-border rounded-lg p-8 text-center">
            <h2 className="heading-md mb-4">Bądź na bieżąco</h2>
            <p className="text-muted-foreground mb-6 leading-relaxed">
              Chcesz być powiadamiany o nowych artykułach i poradnikach? 
              Zostaw swój adres email - napisujemy tylko gdy mamy coś wartościowego do przekazania.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center max-w-md mx-auto">
              <input
                type="email"
                placeholder="twoj@email.pl"
                className="flex-1 px-4 py-2 border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
              />
              <Button variant="default" className="cta-primary">
                Zapisz się
              </Button>
            </div>
            <p className="text-xs text-muted-foreground mt-4">
              Nie spamujemy. Możesz się wypisać w każdej chwili.
            </p>
          </div>
        </div>
      </section>

      {/* Featured Topics */}
      <section className="section-padding bg-background">
        <div className="max-w-6xl mx-auto">
          <h2 className="heading-lg text-center mb-12">Planowane tematy</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="service-card">
              <h3 className="text-lg font-semibold text-foreground mb-3">Techniki nagrania</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                Od podstawowych ustawień mikrofonu po zaawansowane techniki nagrania różnych instrumentów i głosu.
              </p>
            </div>
            <div className="service-card">
              <h3 className="text-lg font-semibold text-foreground mb-3">Home studio</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                Jak stworzyć funkcjonalne domowe studio nagraniowe bez wydawania fortuny na sprzęt.
              </p>
            </div>
            <div className="service-card">
              <h3 className="text-lg font-semibold text-foreground mb-3">Branża muzyczna</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                Porady dotyczące promocji, dystrybucji muzyki i budowania kariery artystycznej.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Blog;