import { useMemo, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { supabase } from "@/integrations/supabase/client";
import { ShoppingCart, Loader2 } from "lucide-react";
import {
  CD_PRODUCTS,
  CD_CATEGORIES,
  unitPriceFor,
  totalFor,
} from "@/data/cdPricing";

const eur = (v: number) =>
  new Intl.NumberFormat("pl-PL", { style: "currency", currency: "EUR" }).format(v);

const CdConfigurator = () => {
  const { toast } = useToast();
  const [category, setCategory] = useState(CD_CATEGORIES[0]);
  const productsInCategory = useMemo(
    () => CD_PRODUCTS.filter((p) => p.category === category),
    [category]
  );
  const [productId, setProductId] = useState(productsInCategory[0].id);
  const product =
    CD_PRODUCTS.find((p) => p.id === productId) ?? productsInCategory[0];
  const [quantity, setQuantity] = useState<number>(product.tiers[0].from);

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    notes: "",
    consent: false,
  });
  const [loading, setLoading] = useState(false);

  const unit = unitPriceFor(product, quantity);
  const total = totalFor(product, quantity);
  const minQty = product.tiers[0].from;

  const handleCategory = (value: string) => {
    setCategory(value);
    const first = CD_PRODUCTS.find((p) => p.category === value)!;
    setProductId(first.id);
    setQuantity(first.tiers[0].from);
  };

  const handleProduct = (value: string) => {
    setProductId(value);
    const p = CD_PRODUCTS.find((x) => x.id === value)!;
    setQuantity(p.tiers[0].from);
  };

  const handleOrder = async () => {
    if (!total || !unit) return;
    if (!form.name || !form.email) {
      toast({
        title: "Uzupełnij dane",
        description: "Imię, nazwisko i e-mail są wymagane.",
        variant: "destructive",
      });
      return;
    }
    if (!form.consent) {
      toast({
        title: "Wymagana zgoda",
        description: "Zaakceptuj przetwarzanie danych, żeby złożyć zamówienie.",
        variant: "destructive",
      });
      return;
    }

    setLoading(true);
    try {
      const { data, error } = await supabase.functions.invoke(
        "create-cd-order-checkout",
        {
          body: {
            productId: product.id,
            productName: product.name,
            quantity,
            unitPrice: unit,
            total,
            customerName: form.name,
            customerEmail: form.email,
            customerPhone: form.phone,
            shippingAddress: form.address,
            notes: form.notes,
          },
        }
      );
      if (error) throw error;
      if (!data?.url) throw new Error("Brak adresu płatności");
      window.location.href = data.url;
    } catch (e) {
      console.error("CD order error:", e);
      toast({
        title: "Błąd",
        description:
          "Nie udało się rozpocząć płatności. Spróbuj ponownie lub napisz do mnie.",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      {/* Steps 1 + 2 */}
      <div className="lg:col-span-2 space-y-8">
        <div className="bg-card border border-border rounded-xl p-6">
          <h3 className="text-lg font-heading uppercase tracking-wider mb-4">
            <span className="text-primary mr-2">1.</span> Parametry
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Label>Kategoria</Label>
              <Select value={category} onValueChange={handleCategory}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {CD_CATEGORIES.map((c) => (
                    <SelectItem key={c} value={c}>
                      {c}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label>Produkt</Label>
              <Select value={productId} onValueChange={handleProduct}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {productsInCategory.map((p) => (
                    <SelectItem key={p.id} value={p.id}>
                      {p.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
        </div>

        <div className="bg-card border border-border rounded-xl p-6">
          <h3 className="text-lg font-heading uppercase tracking-wider mb-4">
            <span className="text-primary mr-2">2.</span> Nakład
          </h3>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 mb-5">
            {product.tiers.map((t) => {
              const active = quantity >= t.from && quantity <= t.to;
              return (
                <button
                  key={t.from}
                  type="button"
                  onClick={() => setQuantity(t.from)}
                  className={`rounded-lg border p-3 text-left transition-all active:scale-95 ${
                    active
                      ? "border-primary bg-primary/10"
                      : "border-border hover:border-primary/60"
                  }`}
                >
                  <div className="text-sm font-semibold tabular-nums">
                    {t.from} – {t.to} szt.
                  </div>
                  <div className="text-primary font-bold tabular-nums">
                    {eur(t.unit)}
                  </div>
                  <div className="text-xs text-muted-foreground">za sztukę</div>
                </button>
              );
            })}
          </div>
          <div className="max-w-xs">
            <Label htmlFor="qty">Dokładna ilość (szt.)</Label>
            <Input
              id="qty"
              type="number"
              min={minQty}
              value={quantity}
              onChange={(e) => setQuantity(Number(e.target.value))}
              className="tabular-nums"
            />
            {quantity < minQty && (
              <p className="text-sm text-destructive mt-2">
                Minimalny nakład to {minQty} szt.
              </p>
            )}
          </div>
        </div>

        <div className="bg-card border border-border rounded-xl p-6 space-y-4">
          <h3 className="text-lg font-heading uppercase tracking-wider">
            <span className="text-primary mr-2">3.</span> Twoje dane
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="cdname">Imię i nazwisko *</Label>
              <Input
                id="cdname"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
              />
            </div>
            <div>
              <Label htmlFor="cdemail">E-mail *</Label>
              <Input
                id="cdemail"
                type="email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
              />
            </div>
            <div>
              <Label htmlFor="cdphone">Telefon</Label>
              <Input
                id="cdphone"
                type="tel"
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
              />
            </div>
            <div>
              <Label htmlFor="cdaddr">Adres wysyłki</Label>
              <Input
                id="cdaddr"
                value={form.address}
                onChange={(e) => setForm({ ...form, address: e.target.value })}
                placeholder="Ulica, kod, miasto, kraj"
              />
            </div>
          </div>
          <div>
            <Label htmlFor="cdnotes">Uwagi do zamówienia</Label>
            <Textarea
              id="cdnotes"
              rows={3}
              value={form.notes}
              onChange={(e) => setForm({ ...form, notes: e.target.value })}
              placeholder="Uszlachetnienia, termin, pliki graficzne..."
            />
          </div>
          <div className="flex items-start space-x-3">
            <Checkbox
              id="cdconsent"
              checked={form.consent}
              onCheckedChange={(c) => setForm({ ...form, consent: !!c })}
            />
            <Label htmlFor="cdconsent" className="text-sm leading-relaxed">
              Wyrażam zgodę na przetwarzanie danych w celu realizacji zamówienia
              zgodnie z{" "}
              <a href="/polityka-prywatnosci" className="text-primary hover:underline">
                polityką prywatności
              </a>
              . *
            </Label>
          </div>
        </div>
      </div>

      {/* Summary */}
      <div className="lg:col-span-1">
        <div className="bg-card border border-border rounded-xl p-6 lg:sticky lg:top-24">
          <h3 className="text-lg font-heading uppercase tracking-wider mb-4">
            Podsumowanie
          </h3>
          <div className="space-y-3 text-sm">
            <div className="flex justify-between gap-4">
              <span className="text-muted-foreground">Produkt</span>
              <span className="text-right font-medium">{product.name}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Nakład</span>
              <span className="tabular-nums font-medium">{quantity} szt.</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Cena za sztukę</span>
              <span className="tabular-nums font-medium">
                {unit ? eur(unit) : "—"}
              </span>
            </div>
            <div className="border-t border-border pt-3 flex justify-between items-baseline">
              <span className="font-heading uppercase tracking-wider">Razem</span>
              <span className="text-2xl font-bold text-primary tabular-nums">
                {total ? eur(total) : "—"}
              </span>
            </div>
            <p className="text-xs text-muted-foreground">
              Cena zawiera przygotowanie plików do druku i koordynację produkcji.
              Wysyłka wyceniana indywidualnie po zamówieniu.
            </p>
          </div>
          <Button
            className="cta-primary w-full mt-6"
            onClick={handleOrder}
            disabled={loading || !total || quantity < minQty}
          >
            {loading ? (
              <Loader2 className="h-4 w-4 mr-2 animate-spin" />
            ) : (
              <ShoppingCart className="h-4 w-4 mr-2" />
            )}
            {loading ? "Przekierowuję..." : "Zamów i zapłać"}
          </Button>
        </div>
      </div>
    </div>
  );
};

export default CdConfigurator;
