import { Link, useParams } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft, CheckCircle2 } from "lucide-react";
import CdConfigurator from "@/components/CD/CdConfigurator";
import { CD_PRODUCTS } from "@/data/cdPricing";
import { getCategoryMeta, PRODUCT_FEATURES } from "@/data/cdProductMeta";

const eur = (v: number) =>
  new Intl.NumberFormat("pl-PL", { style: "currency", currency: "EUR" }).format(v);

const ProduktCD = () => {
  const { productId } = useParams();
  const product = CD_PRODUCTS.find((p) => p.id === productId);

  if (!product) {
    return (
      <div className="section-padding bg-background text-center">
        <h1 className="heading-md mb-4">Nie znalazłem takiego produktu</h1>
        <Button asChild className="cta-primary">
          <Link to="/produkcja-cd">Wróć do katalogu</Link>
        </Button>
      </div>
    );
  }

  const meta = getCategoryMeta(product.category);
  const features = PRODUCT_FEATURES[product.category] ?? [];
  const cheapest = Math.min(...product.tiers.map((t) => t.unit));
  const minQty = product.tiers[0].from;

  return (
    <div className="min-h-screen">
      {/* Hero produktu */}
      <section className="section-padding bg-secondary">
        <div className="max-w-6xl mx-auto">
          <Link
            to="/produkcja-cd"
            className="inline-flex items-center gap-2 text-white/70 hover:text-white transition-colors mb-8"
          >
            <ArrowLeft className="h-4 w-4" /> Wszystkie produkty
          </Link>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
            <div>
              <Badge className="mb-4 bg-primary text-primary-foreground uppercase tracking-widest">
                {product.category}
              </Badge>
              <h1 className="heading-lg text-white mb-5 text-balance">
                {product.name}
              </h1>
              <p className="text-white/80 leading-relaxed mb-6">{meta.intro}</p>
              <ul className="space-y-2 mb-8">
                {features.map((f) => (
                  <li key={f} className="flex items-start gap-2 text-white/90">
                    <CheckCircle2 className="h-4 w-4 text-primary mt-1 flex-shrink-0" />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
              <div className="flex flex-wrap items-baseline gap-x-6 gap-y-2">
                <div>
                  <span className="text-white/60 text-sm block">już od</span>
                  <span className="text-3xl font-bold text-primary tabular-nums">
                    {eur(cheapest)}
                  </span>
                  <span className="text-white/70 text-sm"> / szt.</span>
                </div>
                <div className="text-white/70 text-sm">
                  minimalny nakład:{" "}
                  <span className="tabular-nums font-semibold text-white">
                    {minQty} szt.
                  </span>
                </div>
              </div>
            </div>
            <img
              src={meta.image}
              alt={product.name}
              width={1024}
              height={768}
              loading="lazy"
              className="rounded-xl w-full object-cover shadow-2xl"
            />
          </div>
        </div>
      </section>

      {/* Konfigurator */}
      <section id="konfigurator" className="section-padding bg-background">
        <div className="max-w-7xl mx-auto">
          <h2 className="heading-md mb-4">Skonfiguruj i zamów</h2>
          <p className="text-muted-foreground mb-10 max-w-2xl">
            Wybierz nakład - cena przeliczy się automatycznie. Płatność kartą
            online, resztą zajmę się ja.
          </p>
          <CdConfigurator product={product} />
        </div>
      </section>
    </div>
  );
};

export default ProduktCD;
