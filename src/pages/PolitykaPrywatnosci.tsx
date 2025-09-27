import { Shield, Lock, Eye, Database } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const PolitykaPrywatnosci = () => {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="section-padding bg-background">
        <div className="max-w-4xl mx-auto text-center">
          <Shield className="h-16 w-16 text-primary mx-auto mb-6" />
          <h1 className="heading-xl mb-6">Polityka prywatności</h1>
          <p className="text-lead mb-8">
            Informacje o przetwarzaniu danych osobowych zgodnie z RODO.
          </p>
        </div>
      </section>

      {/* Privacy Policy Content */}
      <section className="section-padding bg-secondary">
        <div className="max-w-4xl mx-auto">
          <div className="bg-card border border-border rounded-lg p-8 space-y-8">
            
            {/* Section 1: Controller Info */}
            <div>
              <h2 className="text-2xl font-bold text-foreground mb-4 flex items-center">
                <Database className="h-6 w-6 text-primary mr-3" />
                § 1. Administrator danych osobowych
              </h2>
              <div className="space-y-3 text-muted-foreground">
                <p><strong>1.1.</strong> Administratorem Twoich danych osobowych jest:</p>
                <div className="ml-4 bg-muted p-4 rounded-lg">
                  <p><strong>PhietRec</strong><br />
                  Piotr Szymczak<br />
                  Laurens Janszoon Costerstraat 16<br />
                  5916 PS Venlo, Holandia<br />
                  KVK: 86582488<br />
                  E-mail: info@phietrec.nl</p>
                </div>
                <p><strong>1.2.</strong> W sprawach dotyczących ochrony danych osobowych możesz kontaktować się pod adresem e-mail: info@phietrec.nl</p>
              </div>
            </div>

            {/* Section 2: Data Processing Purposes */}
            <div>
              <h2 className="text-2xl font-bold text-foreground mb-4 flex items-center">
                <Eye className="h-6 w-6 text-primary mr-3" />
                § 2. Cele przetwarzania danych
              </h2>
              <div className="space-y-4 text-muted-foreground">
                <p><strong>2.1.</strong> Twoje dane osobowe przetwarzamy w następujących celach:</p>
                <ul className="space-y-2 ml-6">
                  <li><strong>a)</strong> <strong>Realizacja umowy o świadczenie usług</strong> - podstawa prawna: art. 6 ust. 1 lit. b RODO</li>
                  <li><strong>b)</strong> <strong>Kontakt w sprawach związanych z usługą</strong> - podstawa prawna: art. 6 ust. 1 lit. b RODO</li>
                  <li><strong>c)</strong> <strong>Wystawienie faktury i rozliczenia</strong> - podstawa prawna: art. 6 ust. 1 lit. c RODO (obowiązek prawny)</li>
                  <li><strong>d)</strong> <strong>Marketing bezpośredni</strong> - podstawa prawna: art. 6 ust. 1 lit. a RODO (zgoda)</li>
                  <li><strong>e)</strong> <strong>Archiwizacja dla celów dowodowych</strong> - podstawa prawna: art. 6 ust. 1 lit. f RODO (prawnie uzasadniony interes)</li>
                </ul>
              </div>
            </div>

            {/* Section 3: Data Categories */}
            <div>
              <h2 className="text-2xl font-bold text-foreground mb-4">§ 3. Rodzaje przetwarzanych danych</h2>
              <div className="space-y-3 text-muted-foreground">
                <p><strong>3.1.</strong> Przetwarzamy następujące kategorie danych osobowych:</p>
                <ul className="space-y-1 ml-6">
                  <li>• Dane identyfikacyjne (imię, nazwisko)</li>
                  <li>• Dane kontaktowe (adres e-mail, telefon)</li>
                  <li>• Dane rozliczeniowe (dla faktury, jeśli wymagane)</li>
                  <li>• Dane dotyczące realizowanej usługi</li>
                </ul>
                <p><strong>3.2.</strong> Nie zbieramy szczególnych kategorii danych osobowych (dane wrażliwe).</p>
              </div>
            </div>

            {/* Section 4: Data Retention */}
            <div>
              <h2 className="text-2xl font-bold text-foreground mb-4 flex items-center">
                <Lock className="h-6 w-6 text-primary mr-3" />
                § 4. Okres przechowywania danych
              </h2>
              <div className="space-y-3 text-muted-foreground">
                <p><strong>4.1.</strong> Twoje dane osobowe przechowujemy przez:</p>
                <ul className="space-y-2 ml-6">
                  <li><strong>a)</strong> <strong>Dane do realizacji umowy:</strong> przez okres wykonywania umowy + 3 lata (przedawnienie roszczeń)</li>
                  <li><strong>b)</strong> <strong>Dane księgowe:</strong> 7 lat (wymogi prawa podatkowego)</li>
                  <li><strong>c)</strong> <strong>Zgody marketingowe:</strong> do czasu wycofania zgody lub 3 lata od ostatniego kontaktu</li>
                  <li><strong>d)</strong> <strong>Materiały audio:</strong> 12 miesięcy od daty realizacji (o ile nie uzgodniono inaczej)</li>
                </ul>
              </div>
            </div>

            {/* Section 5: Data Recipients */}
            <div>
              <h2 className="text-2xl font-bold text-foreground mb-4">§ 5. Odbiorcy danych</h2>
              <div className="space-y-3 text-muted-foreground">
                <p><strong>5.1.</strong> Twoje dane mogą być przekazywane:</p>
                <ul className="space-y-1 ml-6">
                  <li>• Dostawcom usług IT (hosting, poczta elektroniczna)</li>
                  <li>• Biuru księgowemu (dla potrzeb rozliczeń)</li>
                  <li>• Instytucjom uprawnionym na podstawie prawa</li>
                </ul>
                <p><strong>5.2.</strong> Wszyscy odbiorcy zobowiązani są do zachowania poufności i ochrony danych.</p>
                <p><strong>5.3.</strong> Dane nie są przekazywane do państw trzecich poza UE.</p>
              </div>
            </div>

            {/* Section 6: Your Rights */}
            <div>
              <h2 className="text-2xl font-bold text-foreground mb-4">§ 6. Twoje prawa</h2>
              <div className="space-y-3 text-muted-foreground">
                <p><strong>6.1.</strong> Zgodnie z RODO przysługują Ci następujące prawa:</p>
                <ul className="space-y-2 ml-6">
                  <li><strong>a)</strong> <strong>Prawo dostępu</strong> - możesz uzyskać informację o przetwarzanych danych</li>
                  <li><strong>b)</strong> <strong>Prawo sprostowania</strong> - możesz żądać poprawy nieprawidłowych danych</li>
                  <li><strong>c)</strong> <strong>Prawo usunięcia</strong> - w określonych przypadkach możesz żądać usunięcia danych</li>
                  <li><strong>d)</strong> <strong>Prawo ograniczenia przetwarzania</strong> - możesz żądać wstrzymania przetwarzania</li>
                  <li><strong>e)</strong> <strong>Prawo sprzeciwu</strong> - możesz sprzeciwić się przetwarzaniu w celach marketingowych</li>
                  <li><strong>f)</strong> <strong>Prawo przenoszenia danych</strong> - możesz otrzymać dane w ustrukturyzowanym formacie</li>
                  <li><strong>g)</strong> <strong>Prawo wycofania zgody</strong> - w każdej chwili możesz wycofać zgodę</li>
                </ul>
                <p><strong>6.2.</strong> Aby skorzystać z swoich praw, skontaktuj się z nami: info@phietrec.nl</p>
                <p><strong>6.3.</strong> Masz także prawo wniesienia skargi do organu nadzorczego (Autoriteit Persoonsgegevens w Holandii).</p>
              </div>
            </div>

            {/* Section 7: Cookies and Website */}
            <div>
              <h2 className="text-2xl font-bold text-foreground mb-4">§ 7. Strona internetowa i pliki cookies</h2>
              <div className="space-y-3 text-muted-foreground">
                <p><strong>7.1.</strong> Nasza strona internetowa wykorzystuje podstawowe pliki cookies niezbędne do funkcjonowania.</p>
                <p><strong>7.2.</strong> Nie używamy plików cookies analitycznych ani marketingowych bez Twojej zgody.</p>
                <p><strong>7.3.</strong> Możesz w każdej chwili zmienić ustawienia przeglądarki dotyczące plików cookies.</p>
              </div>
            </div>

            {/* Section 8: Security */}
            <div>
              <h2 className="text-2xl font-bold text-foreground mb-4">§ 8. Bezpieczeństwo danych</h2>
              <div className="space-y-3 text-muted-foreground">
                <p><strong>8.1.</strong> Stosujemy odpowiednie środki techniczne i organizacyjne w celu ochrony danych osobowych.</p>
                <p><strong>8.2.</strong> Dane są przechowywane na zabezpieczonych serwerach z regularnym backupem.</p>
                <p><strong>8.3.</strong> Dostęp do danych mają wyłącznie upoważnione osoby.</p>
                <p><strong>8.4.</strong> Regularne aktualizujemy systemy bezpieczeństwa i procedury ochrony danych.</p>
              </div>
            </div>

            {/* Section 9: Changes */}
            <div>
              <h2 className="text-2xl font-bold text-foreground mb-4">§ 9. Zmiany polityki prywatności</h2>
              <div className="space-y-3 text-muted-foreground">
                <p><strong>9.1.</strong> Niniejsza polityka prywatności może być zmieniana w celu dostosowania do zmian prawnych lub organizacyjnych.</p>
                <p><strong>9.2.</strong> O istotnych zmianach poinformujemy Cię drogą elektroniczną.</p>
                <p><strong>9.3.</strong> Aktualna wersja polityki prywatności jest zawsze dostępna na stronie internetowej.</p>
              </div>
            </div>

            {/* Document Info */}
            <div className="border-t pt-6 mt-8">
              <div className="text-sm text-muted-foreground text-center">
                <p>Ostatnia aktualizacja: 1 stycznia 2024</p>
                <p>Wersja: 1.0</p>
                <p>PhietRec - Piotr Szymczak, KVK: 86582488</p>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="section-padding bg-background">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="heading-md mb-6">Pytania o przetwarzanie danych?</h2>
          <p className="text-lead mb-8">
            Jeśli masz pytania dotyczące przetwarzania Twoich danych osobowych, skontaktuj się z nami.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild variant="default" className="cta-primary">
              <Link to="/kontakt">Zadaj pytanie</Link>
            </Button>
            <Button asChild variant="outline" className="cta-outline">
              <a href="mailto:info@phietrec.nl">Napisz bezpośrednio</a>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default PolitykaPrywatnosci;