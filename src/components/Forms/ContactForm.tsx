import { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { Send } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

interface ContactFormProps {
  type?: "contact" | "reservation";
  onSuccess?: () => void;
}

const ContactForm = ({ type = "contact", onSuccess }: ContactFormProps) => {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    serviceType: "",
    preferredDate: "",
    projectDescription: "",
    gdprConsent: false,
    marketingConsent: false,
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();
  const [searchParams] = useSearchParams();

  useEffect(() => {
    if (type !== "reservation") return;
    const dateParam = searchParams.get("date");
    if (!dateParam) return;
    const timeParam = searchParams.get("time");

    // Parse in local time so the selected calendar day does not shift
    let datePart: string;
    if (/^\d{4}-\d{2}-\d{2}$/.test(dateParam)) {
      datePart = dateParam;
    } else {
      const parsed = new Date(dateParam);
      if (isNaN(parsed.getTime())) return;
      const y = parsed.getFullYear();
      const m = String(parsed.getMonth() + 1).padStart(2, "0");
      const d = String(parsed.getDate()).padStart(2, "0");
      datePart = `${y}-${m}-${d}`;
    }

    const timePart = timeParam && /^\d{2}:\d{2}$/.test(timeParam) ? timeParam : "00:00";
    setFormData(prev => ({ ...prev, preferredDate: `${datePart}T${timePart}` }));
  }, [type, searchParams]);

  const serviceTypes = [
    "Nagranie rap/wokal",
    "Podcast",
    "Lektor/audiobook", 
    "Wywiad",
    "Miks i master",
    "Projekt okładki",
    "Inne"
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.gdprConsent) {
      toast({
        title: "Błąd",
        description: "Musisz wyrazić zgodę na przetwarzanie danych osobowych",
        variant: "destructive"
      });
      return;
    }

    setIsSubmitting(true);

    try {
      const { data, error } = await supabase.functions.invoke('send-contact-email', {
        body: {
          ...formData,
          type
        }
      });

      if (error) throw error;

      if (!data?.success) {
        throw new Error(data?.error || "Failed to send email");
      }

      window.gtag?.('event', 'generate_lead', { method: type });

      toast({
        title: "Formularz wysłany!",
        description: type === "reservation" 
          ? "Otrzymaliśmy Twoją rezerwację. Skontaktujemy się w ciągu 24 godzin."
          : "Dziękujemy za wiadomość. Odpowiemy w ciągu 24 godzin."
      });

      // Reset form
      setFormData({
        firstName: "",
        lastName: "",
        email: "",
        phone: "",
        serviceType: "",
        preferredDate: "",
        projectDescription: "",
        gdprConsent: false,
        marketingConsent: false,
      });

      onSuccess?.();
    } catch (error) {
      console.error("Contact form error:", error);
      toast({
        title: "Błąd",
        description: "Wystąpił błąd podczas wysyłania formularza. Spróbuj ponownie.",
        variant: "destructive"
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleInputChange = (field: string, value: string | boolean) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <Label htmlFor="firstName">Imię *</Label>
          <Input
            id="firstName"
            value={formData.firstName}
            onChange={(e) => handleInputChange("firstName", e.target.value)}
            required
            placeholder="Twoje imię"
          />
        </div>
        <div>
          <Label htmlFor="lastName">Nazwisko *</Label>
          <Input
            id="lastName"
            value={formData.lastName}
            onChange={(e) => handleInputChange("lastName", e.target.value)}
            required
            placeholder="Twoje nazwisko"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <Label htmlFor="email">E-mail *</Label>
          <Input
            id="email"
            type="email"
            value={formData.email}
            onChange={(e) => handleInputChange("email", e.target.value)}
            required
            placeholder="twoj@email.pl"
          />
        </div>
        <div>
          <Label htmlFor="phone">Telefon *</Label>
          <Input
            id="phone"
            type="tel"
            value={formData.phone}
            onChange={(e) => handleInputChange("phone", e.target.value)}
            required
            placeholder="+31 6 1234 5678"
          />
        </div>
      </div>

      {type === "reservation" && (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="serviceType">Rodzaj usługi *</Label>
              <Select value={formData.serviceType} onValueChange={(value) => handleInputChange("serviceType", value)}>
                <SelectTrigger>
                  <SelectValue placeholder="Wybierz usługę" />
                </SelectTrigger>
                <SelectContent>
                  {serviceTypes.map((service) => (
                    <SelectItem key={service} value={service}>{service}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label htmlFor="preferredDate">Preferowany termin</Label>
              <Input
                id="preferredDate"
                type="datetime-local"
                value={formData.preferredDate}
                onChange={(e) => handleInputChange("preferredDate", e.target.value)}
              />
            </div>
          </div>
        </>
      )}

      <div>
        <Label htmlFor="projectDescription">
          {type === "reservation" ? "Opis projektu" : "Wiadomość"} *
        </Label>
        <Textarea
          id="projectDescription"
          value={formData.projectDescription}
          onChange={(e) => handleInputChange("projectDescription", e.target.value)}
          required
          placeholder={type === "reservation" 
            ? "Opisz swój projekt, liczbę utworów, oczekiwania..." 
            : "Opisz w czym możemy pomóc..."
          }
          rows={4}
        />
      </div>

      <div className="space-y-4">
        <div className="flex items-start space-x-3">
          <Checkbox
            id="gdprConsent"
            checked={formData.gdprConsent}
            onCheckedChange={(checked) => handleInputChange("gdprConsent", !!checked)}
          />
          <Label htmlFor="gdprConsent" className="text-sm leading-relaxed">
            Wyrażam zgodę na przetwarzanie moich danych osobowych zgodnie z{" "}
            <a href="/polityka-prywatnosci" className="text-primary hover:underline">
              polityką prywatności
            </a>{" "}
            w celu realizacji usługi. *
          </Label>
        </div>
        
        <div className="flex items-start space-x-3">
          <Checkbox
            id="marketingConsent"
            checked={formData.marketingConsent}
            onCheckedChange={(checked) => handleInputChange("marketingConsent", !!checked)}
          />
          <Label htmlFor="marketingConsent" className="text-sm leading-relaxed">
            Wyrażam zgodę na kontakt w celach marketingowych (opcjonalne).
          </Label>
        </div>
      </div>

      <Button
        type="submit"
        disabled={isSubmitting}
        className="cta-primary w-full"
      >
        <Send className="h-4 w-4 mr-2" />
        {isSubmitting ? "Wysyłanie..." : type === "reservation" ? "Wyślij rezerwację" : "Wyślij wiadomość"}
      </Button>
    </form>
  );
};

export default ContactForm;