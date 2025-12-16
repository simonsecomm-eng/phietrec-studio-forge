import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import { Gift, Heart, Mail, User, Euro, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import { supabase } from "@/integrations/supabase/client";

const PRESET_AMOUNTS = [50, 100, 150, 200, 300];

const Voucher = () => {
  const [searchParams] = useSearchParams();
  const canceled = searchParams.get("canceled");
  const { toast } = useToast();

  const [selectedAmount, setSelectedAmount] = useState<number | null>(100);
  const [customAmount, setCustomAmount] = useState("");
  const [isCustom, setIsCustom] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const [formData, setFormData] = useState({
    purchaserName: "",
    purchaserEmail: "",
    recipientName: "",
    recipientEmail: "",
    message: "",
  });

  const finalAmount = isCustom ? Number(customAmount) : selectedAmount;

  const handleAmountSelect = (amt: number) => {
    setSelectedAmount(amt);
    setIsCustom(false);
    setCustomAmount("");
  };

  const handleCustomAmountChange = (value: string) => {
    setCustomAmount(value);
    setIsCustom(true);
    setSelectedAmount(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!finalAmount || finalAmount < 10 || finalAmount > 1000) {
      toast({
        title: "Nieprawidłowa kwota",
        description: "Kwota musi wynosić od 10€ do 1000€",
        variant: "destructive",
      });
      return;
    }

    if (!formData.purchaserName || !formData.purchaserEmail || !formData.recipientName) {
      toast({
        title: "Uzupełnij wymagane pola",
        description: "Imię kupującego, email i imię obdarowanego są wymagane",
        variant: "destructive",
      });
      return;
    }

    setIsLoading(true);

    try {
      const { data, error } = await supabase.functions.invoke("create-voucher-checkout", {
        body: {
          amount: finalAmount,
          purchaserName: formData.purchaserName,
          purchaserEmail: formData.purchaserEmail,
          recipientName: formData.recipientName,
          recipientEmail: formData.recipientEmail || undefined,
          message: formData.message || undefined,
        },
      });

      if (error) throw error;

      if (data?.url) {
        window.location.href = data.url;
      } else {
        throw new Error("No checkout URL returned");
      }
    } catch (error) {
      console.error("Checkout error:", error);
      toast({
        title: "Błąd",
        description: "Nie udało się utworzyć płatności. Spróbuj ponownie.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      {/* Hero Section */}
      <section className="relative pt-32 pb-16 bg-gradient-to-b from-background to-background/95">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,hsl(var(--primary)/0.15),transparent_50%)]" />
        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center max-w-3xl mx-auto">
            <div className="inline-flex items-center gap-2 bg-primary/10 border border-primary/20 rounded-full px-4 py-2 mb-6">
              <Gift className="h-4 w-4 text-primary" />
              <span className="text-sm text-primary font-medium">Voucher Podarunkowy</span>
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
              Podaruj <span className="text-primary">muzyczny prezent</span>
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Idealny prezent dla osoby, która marzy o nagraniu własnej muzyki. 
              Voucher ważny przez 12 miesięcy od zakupu.
            </p>
          </div>
        </div>
      </section>

      {canceled && (
        <div className="container mx-auto px-4 -mt-8 mb-8">
          <div className="bg-destructive/10 border border-destructive/20 rounded-lg p-4 text-center">
            <p className="text-destructive">Płatność została anulowana. Możesz spróbować ponownie.</p>
          </div>
        </div>
      )}

      {/* Main Content */}
      <section className="pb-24">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
            {/* Amount Selection */}
            <div className="space-y-8">
              <div>
                <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
                  <Euro className="h-6 w-6 text-primary" />
                  Wybierz wartość vouchera
                </h2>
                <div className="grid grid-cols-3 gap-3">
                  {PRESET_AMOUNTS.map((amount) => (
                    <button
                      key={amount}
                      onClick={() => handleAmountSelect(amount)}
                      className={`p-4 rounded-xl border-2 transition-all font-bold text-lg ${
                        selectedAmount === amount && !isCustom
                          ? "border-primary bg-primary/10 text-primary"
                          : "border-border hover:border-primary/50 text-foreground"
                      }`}
                    >
                      {amount}€
                    </button>
                  ))}
                  <div className="col-span-3">
                    <div className="relative">
                      <Input
                        type="number"
                        placeholder="Własna kwota (10-1000€)"
                        value={customAmount}
                        onChange={(e) => handleCustomAmountChange(e.target.value)}
                        className={`text-center text-lg h-14 ${
                          isCustom ? "border-primary bg-primary/10" : ""
                        }`}
                        min={10}
                        max={1000}
                      />
                      <span className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground">€</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Preview Card */}
              <Card className="bg-gradient-to-br from-primary to-primary/80 text-primary-foreground overflow-hidden">
                <CardContent className="p-8 relative">
                  <div className="absolute top-4 right-4">
                    <Sparkles className="h-8 w-8 opacity-50" />
                  </div>
                  <div className="space-y-4">
                    <div className="flex items-center gap-2">
                      <Gift className="h-6 w-6" />
                      <span className="font-semibold">Phietrec Studio</span>
                    </div>
                    <div className="text-5xl font-bold">
                      {finalAmount || 0}€
                    </div>
                    <p className="text-primary-foreground/80 text-sm">
                      Voucher podarunkowy do studia nagrań
                    </p>
                    <div className="pt-4 border-t border-primary-foreground/20">
                      <p className="text-sm opacity-80">
                        Dla: {formData.recipientName || "..."}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Form */}
            <div>
              <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
                <Heart className="h-6 w-6 text-primary" />
                Dane do vouchera
              </h2>
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Purchaser Info */}
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold flex items-center gap-2 text-muted-foreground">
                    <User className="h-4 w-4" />
                    Twoje dane
                  </h3>
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="purchaserName">Imię *</Label>
                      <Input
                        id="purchaserName"
                        value={formData.purchaserName}
                        onChange={(e) => setFormData({ ...formData, purchaserName: e.target.value })}
                        placeholder="Twoje imię"
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="purchaserEmail">Email *</Label>
                      <Input
                        id="purchaserEmail"
                        type="email"
                        value={formData.purchaserEmail}
                        onChange={(e) => setFormData({ ...formData, purchaserEmail: e.target.value })}
                        placeholder="twoj@email.com"
                        required
                      />
                    </div>
                  </div>
                </div>

                {/* Recipient Info */}
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold flex items-center gap-2 text-muted-foreground">
                    <Gift className="h-4 w-4" />
                    Dane obdarowanego
                  </h3>
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="recipientName">Imię obdarowanego *</Label>
                      <Input
                        id="recipientName"
                        value={formData.recipientName}
                        onChange={(e) => setFormData({ ...formData, recipientName: e.target.value })}
                        placeholder="Imię osoby obdarowanej"
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="recipientEmail">Email obdarowanego (opcjonalnie)</Label>
                      <Input
                        id="recipientEmail"
                        type="email"
                        value={formData.recipientEmail}
                        onChange={(e) => setFormData({ ...formData, recipientEmail: e.target.value })}
                        placeholder="email@obdarowanego.com"
                      />
                    </div>
                  </div>
                </div>

                {/* Message */}
                <div className="space-y-2">
                  <Label htmlFor="message" className="flex items-center gap-2">
                    <Mail className="h-4 w-4" />
                    Dedykacja (opcjonalnie)
                  </Label>
                  <Textarea
                    id="message"
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value.slice(0, 200) })}
                    placeholder="Napisz osobistą wiadomość dla obdarowanego..."
                    rows={3}
                    maxLength={200}
                  />
                  <p className="text-xs text-muted-foreground text-right">
                    {formData.message.length}/200 znaków
                  </p>
                </div>

                <Button
                  type="submit"
                  size="lg"
                  className="w-full h-14 text-lg"
                  disabled={isLoading || !finalAmount}
                >
                  {isLoading ? (
                    "Przekierowuję do płatności..."
                  ) : (
                    <>
                      <Gift className="mr-2 h-5 w-5" />
                      Kup voucher za {finalAmount || 0}€
                    </>
                  )}
                </Button>

                <p className="text-xs text-muted-foreground text-center">
                  Płatność obsługiwana przez Stripe. Po zakupie otrzymasz voucher na email.
                </p>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Info Section */}
      <section className="py-16 bg-card/50">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-2xl font-bold text-center mb-12">Jak to działa?</h2>
            <div className="grid md:grid-cols-3 gap-8">
              {[
                {
                  step: "1",
                  title: "Wybierz wartość",
                  description: "Wybierz kwotę vouchera od 10€ do 1000€",
                },
                {
                  step: "2",
                  title: "Opłać voucher",
                  description: "Bezpieczna płatność przez Stripe",
                },
                {
                  step: "3",
                  title: "Gotowe!",
                  description: "Voucher zostanie wysłany na email",
                },
              ].map((item) => (
                <div key={item.step} className="text-center">
                  <div className="w-12 h-12 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-xl font-bold mx-auto mb-4">
                    {item.step}
                  </div>
                  <h3 className="font-semibold mb-2">{item.title}</h3>
                  <p className="text-muted-foreground text-sm">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Voucher;
