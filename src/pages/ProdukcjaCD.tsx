import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ArrowRight } from "lucide-react";
import BackgroundWaves from "@/components/Graphics/BackgroundWaves";
import { CD_PRODUCTS, CD_CATEGORIES } from "@/data/cdPricing";
import { getCategoryMeta } from "@/data/cdProductMeta";
import { useInView } from "@/hooks/useInView";
import studioDetail1 from "@/assets/studio-detail-1.jpg";

const steps = [
  {
    step: "1",
    title: "Ustalamy nakład i format",
    description:
      "Mówisz ile płyt potrzebujesz i w jakim opakowaniu. Doradzam, co ma sens przy Twoim budżecie.",
  },
  {
    step: "2",
    title: "Master i projekt graficzny",
    description:
      "Przygotowuję master pod tłocznię. Jeśli nie masz okładki - robimy ją razem z grafikiem.",
  },
  {
    step: "3",
    title: "Przygotowanie plików do druku",
    description:
      "Składam pliki na szablony tłoczni, sprawdzam spady, kolory i nacięcia. Zero odrzuconych projektów.",
  },
  {
    step: "4",
    title: "Produkcja i dostawa",
    description:
      "Pilnuję zamówienia w tłoczni i dostajesz gotowe płyty pod wskazany adres.",
  },
];

const ProdukcjaCD = () => {
  const [catRef, catInView] = useInView({ threshold: 0.1 });
  const [stepRef, stepInView] = useInView({ threshold: 0.1 });

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section
        className="section-padding relative"
        style={{
          backgroundImage: `linear-gradient(rgba(0,0,0,0.7), rgba(0,0,0,0.85)), url(${studioDetail1})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <BackgroundWaves variant="subtle" color="red" />
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <Badge className="mb-6 bg-primary text-primary-foreground uppercase tracking-widest">
            Nowość w ofercie
          </Badge>
          <h1 className="heading-xl mb-6 text-white drop-shadow-2xl">
            Tłoczenie i produkcja płyt CD
          </h1>
          <p className="text-lead text-white/90 drop-shadow-lg mb-8">
            Nagranie to dopiero połowa drogi. U mnie zamówisz też fizyczne
            wydawnictwo - płyty CD, DigiPaki, koperty, booklety, winylowe
            opakowania i pendrivy. Wszystko z jednego miejsca, bez szukania
            drukarni i tłoczni na własną rękę.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild className="cta-primary">
              <a href="#kalkulator">Wyceń i zamów online</a>
            </Button>

            <Button asChild variant="outline" className="cta-outline">
              <Link to="/oferta">Zobacz pełną ofertę</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Katalog produktów */}
      <section id="kalkulator" className="section-padding bg-muted/30">
        <div className="max-w-7xl mx-auto">
          <h2 className="heading-lg text-center mb-4">Wybierz produkt i zamów</h2>
          <p className="text-lead text-center max-w-2xl mx-auto mb-12">
            Kliknij produkt, żeby zobaczyć opis, ceny przy różnych nakładach i
            zamówić online.
          </p>
          {CD_CATEGORIES.map((cat) => {
            const meta = getCategoryMeta(cat);
            const items = CD_PRODUCTS.filter((p) => p.category === cat);
            return (
              <div key={cat} className="mb-14 last:mb-0">
                <h3 className="text-xl font-heading uppercase tracking-wider mb-6">
                  {cat}
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {items.map((p) => {
                    const from = Math.min(...p.tiers.map((t) => t.unit));
                    return (
                      <Link
                        key={p.id}
                        to={`/produkcja-cd/${p.id}`}
                        className="group bg-card border border-border rounded-xl overflow-hidden flex flex-col transition-all duration-300 hover:-translate-y-1 hover:border-primary/60 hover:shadow-xl active:scale-[0.98]"
                      >
                        <img
                          src={meta.image}
                          alt={p.name}
                          width={1024}
                          height={768}
                          loading="lazy"
                          className="w-full h-40 object-cover"
                        />
                        <div className="p-5 flex flex-col flex-1">
                          <h4 className="font-semibold mb-2 text-balance group-hover:text-primary transition-colors">
                            {p.name}
                          </h4>
                          <p className="text-sm text-muted-foreground mb-4">
                            Od {p.tiers[0].from} szt.
                          </p>
                          <div className="mt-auto flex items-baseline justify-between">
                            <span className="text-xs text-muted-foreground">
                              już od
                            </span>
                            <span className="text-xl font-bold text-primary tabular-nums">
                              {new Intl.NumberFormat("pl-PL", {
                                style: "currency",
                                currency: "EUR",
                              }).format(from)}
                              <span className="text-xs text-muted-foreground font-normal">
                                {" "}
                                / szt.
                              </span>
                            </span>
                          </div>
                        </div>
                      </Link>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </section>




      {/* Process */}
      <section
        ref={stepRef as React.RefObject<HTMLElement>}
        className="section-padding bg-secondary relative"
      >
        <BackgroundWaves variant="subtle" color="black" />
        <div className="max-w-6xl mx-auto relative z-10">
          <h2 className="heading-lg text-center mb-4 text-white">
            Jak przebiega zamówienie
          </h2>
          <p className="text-center text-white/80 mb-12 max-w-2xl mx-auto">
            Nie musisz znać się na spadach, szablonach ani formatach druku. To
            moja robota.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((s, index) => (
              <div
                key={s.step}
                className={`text-center transition-all duration-700 ${
                  stepInView ? "opacity-100 scale-100" : "opacity-0 scale-90"
                }`}
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                <div className="w-16 h-16 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-xl font-bold mx-auto mb-4 shadow-red">
                  {s.step}
                </div>
                <h3 className="text-lg font-semibold text-white mb-3">{s.title}</h3>
                <p className="text-sm text-white/80 leading-relaxed">{s.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding bg-background">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="heading-md mb-6">Chcesz mieć swoją muzykę na płycie?</h2>
          <p className="text-lead mb-8">
            Napisz ile płyt potrzebujesz i w jakim opakowaniu - przygotuję
            wycenę i podpowiem, co wygląda najlepiej przy Twoim nakładzie.
          </p>
          <Button asChild className="cta-primary">
            <Link to="/kontakt">
              Zapytaj o wycenę <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>
      </section>
    </div>
  );
};

export default ProdukcjaCD;
