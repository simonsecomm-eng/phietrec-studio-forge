import { sessionPrices, packages, additionalServices, regularClientsNote } from "@/data/cennikPl";
import PriceTile from "@/components/Cards/PriceTile";
import { Button } from "@/components/ui/button";
import { Link, useNavigate } from "react-router-dom";

import { useInView } from "@/hooks/useInView";
import { useEffect } from "react";

const Cennik = () => {
  const navigate = useNavigate();
  const [heroRef, heroInView] = useInView();
  const [sessionsRef, sessionsInView] = useInView();
  const [packagesRef, packagesInView] = useInView();

  useEffect(() => {
    const animateElements = (selector: string, inView: boolean) => {
      const elements = document.querySelectorAll(selector);
      elements.forEach((el) => {
        if (inView) {
          el.classList.add('in-view');
        }
      });
    };

    if (heroInView) animateElements('.animate-fade-up', true);
    if (sessionsInView) animateElements('.animate-scale-in', true);
    if (packagesInView) animateElements('.animate-slide-in-left, .animate-slide-in-right', true);
  }, [heroInView, sessionsInView, packagesInView]);
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section ref={heroRef} className="page-hero bg-secondary overflow-hidden">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="heading-xl mb-6 text-white animate-fade-up">Cennik</h1>
          <p className="text-lead mx-auto text-white/80 animate-fade-up stagger-delay-1">
            Przejrzyste ceny bez ukrytych kosztów. Wszystkie kwoty w euro brutto.
          </p>
        </div>
      </section>

      {/* Session Prices */}
      <section ref={sessionsRef} className="section-padding bg-background overflow-hidden">
        <div className="max-w-6xl mx-auto">
          <h2 className="heading-lg text-center mb-12 animate-fade-up">Sesje nagraniowe</h2>
          <div className="flex flex-wrap justify-center gap-6">
            {sessionPrices.map((item, index) => (
              <div key={index} className={`w-full md:w-[calc(50%-0.75rem)] lg:w-[calc(33.333%-1rem)] bg-card p-6 rounded-lg border border-border hover-lift animate-scale-in stagger-delay-${index + 1}`}>
                <h3 className="text-xl font-semibold text-foreground mb-2">{item.name}</h3>
                <div className="text-2xl font-bold text-primary mb-3 num">{item.price}</div>
                <p className="text-sm text-muted-foreground">{item.description}</p>
              </div>
            ))}
          </div>
          <p className="mt-8 text-sm text-muted-foreground text-center">{regularClientsNote}</p>
          <div className="mt-4 p-4 bg-muted rounded-lg animate-fade-up stagger-delay-4">
            <p className="text-sm text-muted-foreground text-center">
              <strong>Ważne:</strong> Miks i master dostępne wyłącznie dla nagrań zrealizowanych w PhietRec
            </p>
          </div>
          <div className="mt-4 p-4 bg-primary/10 rounded-lg border border-primary/20 animate-fade-up stagger-delay-5">
            <p className="text-sm text-foreground text-center">
              <strong>Typowe sesje trwają 2-4 godziny</strong> - prawie nikt nie przychodzi na jedną godzinę. Rozważ pakiety oszczędnościowe.
            </p>
          </div>
        </div>
      </section>


      {/* Packages */}
      <section ref={packagesRef} className="section-padding bg-secondary overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <h2 className="heading-lg text-center mb-12 animate-fade-up text-white">Pakiety</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-8">
            {packages.map((pkg, index) => (
              <div key={index} className={`animate-slide-in-${index % 2 === 0 ? 'left' : 'right'} stagger-delay-${index + 1}`}>
                <PriceTile
                  title={pkg.title}
                  price={pkg.price}
                  description={pkg.description}
                  features={pkg.features}
                  isPopular={pkg.isPopular}
                  ctaText="Wybierz pakiet"
                  onCtaClick={() => navigate(`/kontakt?pakiet=${encodeURIComponent(pkg.title)}`)}
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Additional Services */}
      <section className="section-padding bg-secondary overflow-hidden">
        <div className="max-w-6xl mx-auto">
          <h2 className="heading-lg text-center mb-12 animate-fade-up text-white">Usługi dodatkowe</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {additionalServices.map((service, index) => (
              <div key={index} className={`bg-card p-6 rounded-lg border border-border hover-lift animate-scale-in stagger-delay-${index + 1}`}>
                <div className="flex justify-between items-start mb-3">
                  <h3 className="text-lg font-semibold text-foreground">{service.service}</h3>
                  <span className="text-xl font-bold text-primary num">{service.price}</span>

                </div>
                <p className="text-muted-foreground text-sm">{service.description}</p>
                {"link" in service && service.link && <Link to={service.link} className="text-primary text-sm font-semibold underline mt-2 inline-block">Kup voucher</Link>}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-secondary overflow-hidden">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="heading-md mb-6 animate-fade-up text-white">Masz pytania o cennik?</h2>
          <p className="text-lead mb-8 animate-fade-up stagger-delay-1 text-white/90">
            Skontaktuj się z nami, aby omówić indywidualne potrzeby i dopasować ofertę do Twojego budżetu.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-up stagger-delay-2">
            <Button asChild variant="default" className="cta-primary hover-scale">
              <Link to="/kontakt">Skontaktuj się</Link>
            </Button>
            <Button asChild variant="outline" className="cta-outline hover-scale">
              <Link to="/oferta">Zobacz ofertę</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Cennik;

