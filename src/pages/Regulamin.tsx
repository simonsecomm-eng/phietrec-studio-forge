import { FileText, Scale, Shield, AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const Regulamin = () => {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="section-padding bg-background">
        <div className="max-w-4xl mx-auto text-center">
          <FileText className="h-16 w-16 text-primary mx-auto mb-6" />
          <h1 className="heading-xl mb-6">Regulamin świadczenia usług</h1>
          <p className="text-lead mb-8">
            Zasady współpracy i świadczenia usług w studiu nagraniowym PhietRec.
          </p>
        </div>
      </section>

      {/* Terms Content */}
      <section className="section-padding bg-secondary">
        <div className="max-w-4xl mx-auto prose prose-gray max-w-none">
          <div className="bg-card border border-border rounded-lg p-8 space-y-8">
            
            {/* Section 1: General Terms */}
            <div>
              <h2 className="text-2xl font-bold text-foreground mb-4 flex items-center">
                <Scale className="h-6 w-6 text-primary mr-3" />
                § 1. Postanowienia ogólne
              </h2>
              <div className="space-y-3 text-muted-foreground">
                <p><strong>1.1.</strong> Niniejszy regulamin określa zasady świadczenia usług przez PhietRec z siedzibą pod adresem Laurens Janszoon Costerstraat 16, 5916 PS Venlo, KVK: 86582488.</p>
                <p><strong>1.2.</strong> Usługodawca świadczy usługi nagraniowe, miksowania, masteringu oraz powiązane usługi muzyczne i dźwiękowe.</p>
                <p><strong>1.3.</strong> Korzystanie z usług oznacza akceptację niniejszego regulaminu.</p>
              </div>
            </div>

            {/* Section 2: Reservations */}
            <div>
              <h2 className="text-2xl font-bold text-foreground mb-4 flex items-center">
                <AlertCircle className="h-6 w-6 text-primary mr-3" />
                § 2. Rezerwacje i płatności
              </h2>
              <div className="space-y-3 text-muted-foreground">
                <p><strong>2.1.</strong> Rezerwacja terminu wymaga wpłaty zaliczki w wysokości 50% wartości usługi.</p>
                <p><strong>2.2.</strong> Zaliczka płatna jest przelewem, gotówką lub kartą w ciągu 24h od potwierdzenia terminu.</p>
                <p><strong>2.3.</strong> Pozostała część płatności należna jest przed zakończeniem sesji.</p>
                <p><strong>2.4.</strong> Faktury wystawiane są na życzenie klienta zgodnie z obowiązującymi przepisami podatkowymi.</p>
                <p><strong>2.5.</strong> Ceny podane są w euro brutto i mogą ulec zmianie po wcześniejszym powiadomieniu.</p>
              </div>
            </div>

            {/* Section 3: Cancellations */}
            <div>
              <h2 className="text-2xl font-bold text-foreground mb-4">§ 3. Odwołania i zmiany terminów</h2>
              <div className="space-y-3 text-muted-foreground">
                <p><strong>3.1.</strong> Odwołanie lub przełożenie terminu możliwe jest do 24 godzin przed rozpoczęciem sesji bez dodatkowych opłat.</p>
                <p><strong>3.2.</strong> Odwołanie w krótszym terminie wiąże się z zatrzymaniem 50% zaliczki.</p>
                <p><strong>3.3.</strong> W przypadku niestawienia się klienta, zaliczka nie podlega zwrotowi.</p>
                <p><strong>3.4.</strong> W uzasadnionych przypadkach losowych możliwe są indywidualne ustalenia.</p>
              </div>
            </div>

            {/* Section 4: Services */}
            <div>
              <h2 className="text-2xl font-bold text-foreground mb-4">§ 4. Zakres usług</h2>
              <div className="space-y-3 text-muted-foreground">
                <p><strong>4.1.</strong> Usługi obejmują nagranie, obróbkę, miks i master materiału audio.</p>
                <p><strong>4.2.</strong> Miks i master wykonywane są wyłącznie dla materiałów nagranych w PhietRec.</p>
                <p><strong>4.3.</strong> Czas realizacji ustalany jest indywidualnie, standardowo 2-7 dni roboczych.</p>
                <p><strong>4.4.</strong> Klient otrzymuje materiał w uzgodnionych formatach (MP3, WAV, FLAC).</p>
                <p><strong>4.5.</strong> Usługi dodatkowe (grafika, tłocznia) realizowane są przez zewnętrznych partnerów.</p>
              </div>
            </div>

            {/* Section 5: Responsibilities */}
            <div>
              <h2 className="text-2xl font-bold text-foreground mb-4">§ 5. Odpowiedzialność</h2>
              <div className="space-y-3 text-muted-foreground">
                <p><strong>5.1.</strong> Usługodawca zobowiązuje się do zachowania należytej staranności przy wykonywaniu usług.</p>
                <p><strong>5.2.</strong> Odpowiedzialność ograniczona jest do wysokości faktycznie zapłaconej kwoty za usługę.</p>
                <p><strong>5.3.</strong> Usługodawca nie ponosi odpowiedzialności za treść nagrywanych materiałów.</p>
                <p><strong>5.4.</strong> Klient ponosi pełną odpowiedzialność za posiadanie praw do nagrywanych utworów.</p>
              </div>
            </div>

            {/* Section 6: Data Protection */}
            <div>
              <h2 className="text-2xl font-bold text-foreground mb-4 flex items-center">
                <Shield className="h-6 w-6 text-primary mr-3" />
                § 6. Ochrona danych i materiałów
              </h2>
              <div className="space-y-3 text-muted-foreground">
                <p><strong>6.1.</strong> Materiały klienta przechowywane są przez 12 miesięcy od daty realizacji.</p>
                <p><strong>6.2.</strong> Wszystkie nagrania wykonywane są backup na minimum 3 niezależnych nośnikach.</p>
                <p><strong>6.3.</strong> Dane osobowe przetwarzane są zgodnie z RODO i polityką prywatności.</p>
                <p><strong>6.4.</strong> Materiały nie są udostępniane osobom trzecim bez zgody klienta.</p>
                <p><strong>6.5.</strong> Po upływie okresu przechowywania materiały są bezpowrotnie usuwane.</p>
              </div>
            </div>

            {/* Section 7: Rights */}
            <div>
              <h2 className="text-2xl font-bold text-foreground mb-4">§ 7. Prawa autorskie</h2>
              <div className="space-y-3 text-muted-foreground">
                <p><strong>7.1.</strong> Klient zachowuje pełne prawa autorskie do nagrywanych utworów.</p>
                <p><strong>7.2.</strong> Usługodawca może wykorzystać fragmenty materiałów do celów promocyjnych za zgodą klienta.</p>
                <p><strong>7.3.</strong> Klient gwarantuje posiadanie wszelkich praw do nagrywanych materiałów.</p>
                <p><strong>7.4.</strong> Usługodawca nie ponosi odpowiedzialności za naruszenie praw autorskich przez klienta.</p>
              </div>
            </div>

            {/* Section 8: Final Provisions */}
            <div>
              <h2 className="text-2xl font-bold text-foreground mb-4">§ 8. Postanowienia końcowe</h2>
              <div className="space-y-3 text-muted-foreground">
                <p><strong>8.1.</strong> Regulamin może być zmieniany z 7-dniowym wyprzedzeniem.</p>
                <p><strong>8.2.</strong> Wszelkie spory rozstrzygane są na drodze polubownej lub przed sądem właściwym dla siedziby usługodawcy.</p>
                <p><strong>8.3.</strong> W sprawach nieuregulowanych stosuje się prawo holenderskie.</p>
                <p><strong>8.4.</strong> Regulamin wchodzi w życie z dniem publikacji.</p>
              </div>
            </div>

            {/* Document Info */}
            <div className="border-t pt-6 mt-8">
              <div className="text-sm text-muted-foreground text-center">
                <p>Ostatnia aktualizacja: 1 stycznia 2024</p>
                <p>PhietRec - Piotr Szymczak</p>
                <p>KVK: 86582488</p>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="section-padding bg-background">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="heading-md mb-6">Pytania dotyczące regulaminu?</h2>
          <p className="text-lead mb-8">
            Jeśli masz pytania dotyczące regulaminu lub warunków współpracy, skontaktuj się z nami.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild variant="default" className="cta-primary">
              <Link to="/kontakt">Zadaj pytanie</Link>
            </Button>
            <Button asChild variant="outline" className="cta-outline">
              <Link to="/polityka-prywatnosci">Polityka prywatności</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Regulamin;