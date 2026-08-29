import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Disc3,
  Package,
  BookOpen,
  Usb,
  Layers,
  Sparkles,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";
import BackgroundWaves from "@/components/Graphics/BackgroundWaves";
import { CD_PRODUCTS, CD_CATEGORIES } from "@/data/cdPricing";
import { getCategoryMeta } from "@/data/cdProductMeta";
import { useInView } from "@/hooks/useInView";
import studioDetail1 from "@/assets/studio-detail-1.jpg";

const categories = [
  {
    icon: Disc3,
    title: "Płyty CD, DVD i Blu-ray",
    description:
      "Nagrywanie płyt z nadrukiem (od pojedynczych sztuk) oraz tłoczenie przy większych nakładach. Nadruk w pełnym kolorze bezpośrednio na płycie.",
    items: [
      "Płyty nagrywane z nadrukiem",
      "Płyty tłoczone z nadrukiem",
      "Zestawy: płyta + koperta",
    ],
  },
  {
    icon: Package,
    title: "DigiPaki i UniPaki",
    description:
      "Kartonowe opakowania jedno- i dwułamowe na 1, 2 lub 3 płyty. Z kieszeniami, nacięciem na booklet, w wersji CD i DVD.",
    items: [
      "DigiPaki CD4P / CD6P",
      "UniPaki CD4P / CD6P",
      "DigiPaki i UniPaki DVD4P / DVD6P",
    ],
  },
  {
    icon: Layers,
    title: "Koperty i opakowania winylowe",
    description:
      "Koperty kartonowe na CD (standard, z klapką, na 2 płyty) oraz komplet opakowań i labeli do winyli 7\", 10\" i 12\".",
    items: [
      "Koperty CD standard i z klapką",
      "Koperty winyl 7\" / 10\" / 12\"",
      "Labele (etykiety) na winyl",
    ],
  },
  {
    icon: BookOpen,
    title: "Poligrafia i książeczki",
    description:
      "Booklety, książeczki do opakowań kartonowych, poligrafia do pudełek plastikowych oraz DigiBooki w twardej oprawie.",
    items: [
      "Książeczki i booklety",
      "Poligrafia do pudełek jewel case",
      "DigiBooki",
    ],
  },
  {
    icon: Usb,
    title: "Muzyka na pendrive",
    description:
      "Album na nośniku USB - pendrive z Twoim nagraniem, w opakowaniu Penpack, Woodpack lub futerale.",
    items: ["Pendrivy z nadrukiem", "Penpaki i Woodpaki", "Gniazda piankowe"],
  },
  {
    icon: Sparkles,
    title: "Wersje ekologiczne i premium",
    description:
      "EcoDigiPaki z kartonu z recyklingu, futerały Music Box oraz uszlachetnienia: folia mat, soft touch, lakier UV, hot-stamping.",
    items: ["EcoDigiPaki", "Futerały Music Box", "Uszlachetnienia druku"],
  },
];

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

      {/* Categories */}
      <section
        ref={catRef as React.RefObject<HTMLElement>}
        className="section-padding bg-background"
      >
        <div className="max-w-7xl mx-auto">
          <h2 className="heading-lg text-center mb-4">Co mogę dla Ciebie wyprodukować</h2>
          <p className="text-lead text-center max-w-2xl mx-auto mb-12">
            Od pojedynczej płyty demo po pełny nakład albumu w DigiPaku.
            Nakłady już od kilku sztuk.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {categories.map((cat, index) => (
              <div
                key={cat.title}
                className={`service-card graffiti-border text-left transition-all duration-700 hover:-translate-y-2 ${
                  catInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
                }`}
                style={{ transitionDelay: `${index * 80}ms` }}
              >
                <div className="flex items-center space-x-3 mb-4">
                  <div className="p-2 bg-primary/10 rounded-lg graffiti-border">
                    <cat.icon className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="text-lg font-heading uppercase tracking-wider text-foreground">
                    {cat.title}
                  </h3>
                </div>
                <p className="text-muted-foreground font-body leading-relaxed mb-4">
                  {cat.description}
                </p>
                <ul className="space-y-2">
                  {cat.items.map((item) => (
                    <li key={item} className="flex items-start gap-2 text-sm text-foreground">
                      <CheckCircle2 className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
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
