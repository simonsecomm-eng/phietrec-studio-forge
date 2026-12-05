import { useEffect, useRef } from "react";
import { HOURS_LINES } from "@/lib/openingHours";
import { useSearchParams } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Phone, Mail, MapPin, Clock, Calendar } from "lucide-react";
import ContactForm from "@/components/Forms/ContactForm";

const Kontakt = () => {
  const [searchParams] = useSearchParams();
  const formSectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const hasBookingParams = (searchParams.get('date') && searchParams.get('time')) || searchParams.get('pakiet') || searchParams.get('rezerwuj');
    if (hasBookingParams && formSectionRef.current) {
      setTimeout(() => {
        formSectionRef.current?.scrollIntoView({ 
          behavior: 'smooth', 
          block: 'start' 
        });
      }, 100);
    }
  }, [searchParams]);

  const contactInfo = [
    {
      icon: MapPin,
      title: "Adres studia",
      content: ["Laurens Janszoon Costerstraat 16", "5916 PS Venlo", "Holandia"],
      link: "https://maps.google.com/?q=Laurens+Janszoon+Costerstraat+16,+5916+PS+Venlo"
    },
    {
      icon: Phone,
      title: "Telefon",
      content: ["065 893 5803"],
      link: "tel:+31658935803"
    },
    {
      icon: Mail,
      title: "E-mail",
      content: ["info@phietrec.nl"],
      link: "mailto:info@phietrec.nl"
    },
    {
      icon: Clock,
      title: "Godziny pracy",
      content: HOURS_LINES,
      link: null
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="section-padding bg-background">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="heading-xl mb-6">Kontakt i rezerwacje</h1>
          <p className="text-lead mb-8">
            Skontaktuj się ze mną, aby omówić Twój projekt lub zarezerwować termin sesji nagraniowej.
          </p>
        </div>
      </section>

      {/* Quick Contact */}
      <section className="section-padding bg-secondary">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {contactInfo.map((info, index) => (
              <div key={index} className="bg-card p-6 rounded-lg border border-border text-center">
                <div className="w-12 h-12 bg-primary text-primary-foreground rounded-full flex items-center justify-center mx-auto mb-4">
                  <info.icon className="h-6 w-6" />
                </div>
                <h3 className="font-semibold text-foreground mb-3">{info.title}</h3>
                <div className="space-y-1">
                  {info.content.map((line, lineIndex) => (
                    <div key={lineIndex} className="text-sm text-muted-foreground">
                      {info.link && lineIndex === 0 ? (
                        <a 
                          href={info.link}
                          className="hover:text-primary transition-colors"
                          target={info.link.startsWith('http') ? '_blank' : undefined}
                          rel={info.link.startsWith('http') ? 'noopener noreferrer' : undefined}
                        >
                          {line}
                        </a>
                      ) : (
                        line
                      )}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Forms */}
      <section ref={formSectionRef} className="section-padding bg-background">
        <div className="max-w-4xl mx-auto">
          <Tabs defaultValue="reservation" className="w-full">
            <TabsList className="grid w-full grid-cols-2 mb-8">
              <TabsTrigger value="reservation" className="flex items-center space-x-2">
                <Calendar className="h-4 w-4" />
                <span>Rezerwacja sesji</span>
              </TabsTrigger>
              <TabsTrigger value="contact" className="flex items-center space-x-2">
                <Mail className="h-4 w-4" />
                <span>Kontakt ogólny</span>
              </TabsTrigger>
            </TabsList>

            <TabsContent value="reservation" className="mt-8">
              <div className="bg-card border border-border rounded-lg p-8">
                <h2 className="text-2xl font-semibold text-foreground mb-4">Zarezerwuj sesję nagraniową</h2>
                <p className="text-muted-foreground mb-6">
                  Wypełnij formularz, aby zarezerwować termin sesji. Skontaktuję się z Tobą w ciągu 24 godzin 
                  w celu potwierdzenia terminu i omówienia szczegółów.
                </p>
                <ContactForm type="reservation" />
              </div>
            </TabsContent>

            <TabsContent value="contact" className="mt-8">
              <div className="bg-card border border-border rounded-lg p-8">
                <h2 className="text-2xl font-semibold text-foreground mb-4">Kontakt ogólny</h2>
                <p className="text-muted-foreground mb-6">
                  Masz pytania o moje usługi? Chcesz poznać szczegóły cennika? 
                  Napisz do mnie - odpowiem na wszystkie Twoje pytania.
                </p>
                <ContactForm type="contact" />
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </section>

      {/* Map and Additional Info */}
      <section className="section-padding bg-secondary">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div>
              <h2 className="heading-md mb-6 text-white">Lokalizacja studia</h2>
              <div className="space-y-4 mb-6">
                <p className="text-white/80 leading-relaxed">
                  Moje studio znajduje się w Venlo, w łatwo dostępnej lokalizacji. 
                  Oferuję miejsca parkingowe dla klientów.
                </p>
                <div className="space-y-2">
                  <div className="flex items-start space-x-3">
                    <MapPin className="h-5 w-5 text-primary mt-0.5" />
                    <div>
                      <div className="font-medium text-white">Adres studia</div>
                      <div className="text-white/70 text-sm">
                        Laurens Janszoon Costerstraat 16<br />
                        5916 PS Venlo, Holandia
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="space-y-4">
                <h3 className="text-lg font-semibold text-white">Informacje dodatkowe</h3>
                <ul className="space-y-2 text-sm text-white/70">
                  <li>• Parking dostępny na miejscu</li>
                  <li>• Łatwy dojazd komunikacją publiczną</li>
                  <li>• Studio na parterze - bez barier architektonicznych</li>
                  <li>• Możliwość kawy/herbaty podczas przerw</li>
                </ul>
              </div>
            </div>

            <div className="bg-muted rounded-lg p-6">
              {/* [ZDJĘCIE REFERENCYJNE – DO PODMIANY] */}
              <div className="w-full h-80 bg-gradient-to-br from-gray-300 to-gray-400 rounded-lg flex items-center justify-center text-gray-600 mb-4">
                Mapa z lokalizacją studia PhietRec
              </div>
              <Button asChild variant="outline" className="w-full">
                <a 
                  href="https://maps.google.com/?q=Laurens+Janszoon+Costerstraat+16,+5916+PS+Venlo"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Otwórz w Google Maps
                </a>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* GDPR & Consent Info */}
      <section className="section-padding bg-background">
        <div className="max-w-4xl mx-auto">
          <div className="bg-muted border border-border rounded-lg p-6">
            <h3 className="text-lg font-semibold text-foreground mb-4">Informacja o przetwarzaniu danych</h3>
            <div className="text-sm text-muted-foreground space-y-2">
              <p>
                Dane osobowe podane w formularzach przetwarzamy zgodnie z RODO w celu:
              </p>
              <ul className="list-disc list-inside space-y-1 ml-4">
                <li>Realizacji usługi i kontaktu związanego z rezerwacją</li>
                <li>Prowadzenia rozliczeń i wystawienia faktury</li>
                <li>Kontaktu marketingowego (tylko za zgodą)</li>
              </ul>
              <p className="pt-2">
                Szczegóły w{" "}
                <a href="/polityka-prywatnosci" className="text-primary hover:underline">
                  polityce prywatności
                </a>
                . Masz prawo do wycofania zgody w każdej chwili.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Business Info */}
      <section className="section-padding bg-secondary">
        <div className="max-w-4xl mx-auto text-center">
          <h3 className="text-lg font-semibold text-foreground mb-4">Dane firmowe</h3>
          <div className="text-sm text-muted-foreground space-y-1">
            <div>PhietRec</div>
            <div>Właściciel: Piotr Szymczak</div>
            <div>KVK: 86582488</div>
            <div>Laurens Janszoon Costerstraat 16, 5916 PS Venlo</div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Kontakt;

