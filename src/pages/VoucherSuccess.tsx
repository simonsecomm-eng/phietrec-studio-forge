import { useEffect, useState } from "react";
import { useSearchParams, Link } from "react-router-dom";
import { CheckCircle, Gift, Mail, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

const VoucherSuccess = () => {
  const [searchParams] = useSearchParams();
  const sessionId = searchParams.get("session_id");
  const [showConfetti, setShowConfetti] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setShowConfetti(false), 3000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      <section className="min-h-[80vh] flex items-center justify-center py-24 relative overflow-hidden">
        {/* Background effects */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_30%,hsl(var(--primary)/0.2),transparent_60%)]" />
        
        {/* Animated confetti */}
        {showConfetti && (
          <div className="absolute inset-0 pointer-events-none">
            {[...Array(20)].map((_, i) => (
              <div
                key={i}
                className="absolute w-3 h-3 rounded-full animate-bounce"
                style={{
                  left: `${Math.random() * 100}%`,
                  top: `${Math.random() * 50}%`,
                  backgroundColor: i % 2 === 0 ? 'hsl(var(--primary))' : 'hsl(var(--secondary))',
                  animationDelay: `${Math.random() * 2}s`,
                  animationDuration: `${1 + Math.random()}s`,
                }}
              />
            ))}
          </div>
        )}

        <div className="container mx-auto px-4 relative z-10">
          <Card className="max-w-2xl mx-auto bg-card/80 backdrop-blur border-primary/20">
            <CardContent className="p-8 md:p-12 text-center">
              {/* Success Icon */}
              <div className="relative inline-block mb-8">
                <div className="w-24 h-24 rounded-full bg-primary/20 flex items-center justify-center mx-auto">
                  <CheckCircle className="h-12 w-12 text-primary" />
                </div>
                <Gift className="absolute -right-2 -bottom-2 h-10 w-10 text-primary animate-bounce" />
              </div>

              <h1 className="text-3xl md:text-4xl font-bold mb-4">
                Dziękujemy za zakup! 🎉
              </h1>
              
              <p className="text-lg text-muted-foreground mb-8 max-w-md mx-auto">
                Twój voucher podarunkowy został pomyślnie zakupiony i jest już w drodze!
              </p>

              {/* Email Info */}
              <div className="bg-primary/10 border border-primary/20 rounded-xl p-6 mb-8">
                <div className="flex items-center justify-center gap-3 mb-3">
                  <Mail className="h-5 w-5 text-primary" />
                  <span className="font-semibold">Sprawdź swoją skrzynkę email</span>
                </div>
                <p className="text-sm text-muted-foreground">
                  Wysłaliśmy voucher z unikalnym kodem na podany adres email. 
                  Jeśli podałeś email obdarowanego, on również otrzyma wiadomość.
                </p>
              </div>

              {/* What's next */}
              <div className="space-y-4 text-left mb-8">
                <h3 className="font-semibold text-center mb-4">Co dalej?</h3>
                <div className="space-y-3">
                  {[
                    "Obdarowany otrzyma voucher z unikalnym kodem",
                    "Przy rezerwacji sesji wystarczy podać kod vouchera",
                    "Voucher ważny jest przez 12 miesięcy",
                  ].map((item, index) => (
                    <div key={index} className="flex items-start gap-3">
                      <div className="w-6 h-6 rounded-full bg-primary/20 text-primary flex items-center justify-center flex-shrink-0 text-sm font-medium">
                        {index + 1}
                      </div>
                      <span className="text-muted-foreground">{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button asChild size="lg">
                  <Link to="/">
                    Strona główna
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
                <Button asChild variant="outline" size="lg">
                  <Link to="/voucher">
                    <Gift className="mr-2 h-4 w-4" />
                    Kup kolejny voucher
                  </Link>
                </Button>
              </div>

              {sessionId && (
                <p className="text-xs text-muted-foreground mt-8">
                  ID transakcji: {sessionId.slice(0, 20)}...
                </p>
              )}
            </CardContent>
          </Card>
        </div>
      </section>
    </>
  );
};

export default VoucherSuccess;
