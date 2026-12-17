import { useState, useEffect } from "react";
import { Link, useLocation, useSearchParams } from "react-router-dom";
import { langFromPath } from "@/i18n/paths";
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
  const nl = langFromPath(useLocation().pathname) === "nl";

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

  useEffect(() => {
    const pkg = searchParams.get("pakiet");
    if (!pkg) return;
    const line = nl ? pkg.slice(0, 60) : `Wybrany pakiet: ${pkg.slice(0, 60)}`;
    setFormData(prev => prev.projectDescription.includes(line) ? prev : ({
      ...prev,
      projectDescription: prev.projectDescription ? `${line}\n${prev.projectDescription}` : line,
    }));
  }, [searchParams, nl]);

  const serviceTypes = nl ? [
    "Rap- of zangopname", "Podcast", "Voice-over / luisterboek", "Interview", "Mixen en masteren", "Hoesontwerp", "Studio huren", "Anders",
  ] : [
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
        title: nl ? "Vink het akkoord voor de verwerking van je gegevens aan." : "Błąd",
        description: nl ? undefined : "Musisz wyrazić zgodę na przetwarzanie danych osobowych",
        variant: "destructive"
      });
      return;
    }

    setIsSubmitting(true);

    try {
      const { data, error } = await supabase.functions.invoke('send-contact-email', {
        body: {
          ...formData,
          type,
          language: nl ? "nl" : "pl"
        }
      });

      if (error) throw error;

      if (!data?.success) {
        throw new Error(data?.error || "Failed to send email");
      }

      window.gtag?.('event', 'generate_lead', { method: type });

      toast({
        title: nl ? "Verstuurd!" : "Formularz wysłany!",
        description: nl
          ? (type === "reservation" ? "Je aanvraag is binnen. Je hoort binnen 24 uur van me." : "Bedankt voor je bericht. Je krijgt binnen 24 uur antwoord.")
          : type === "reservation" 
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
        title: nl ? "Er ging iets mis bij het versturen. Probeer het nog een keer." : "Błąd",
        description: nl ? undefined : "Wystąpił błąd podczas wysyłania formularza. Spróbuj ponownie.",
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
          <Label htmlFor="firstName">{nl ? "Voornaam *" : "Imię *"}</Label>
          <Input
            id="firstName"
            value={formData.firstName}
            onChange={(e) => handleInputChange("firstName", e.target.value)}
            required
            placeholder={nl ? "Je voornaam" : "Twoje imię"}
          />
        </div>
        <div>
          <Label htmlFor="lastName">{nl ? "Achternaam *" : "Nazwisko *"}</Label>
          <Input
            id="lastName"
            value={formData.lastName}
            onChange={(e) => handleInputChange("lastName", e.target.value)}
            required
            placeholder={nl ? "Je achternaam" : "Twoje nazwisko"}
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
            placeholder={nl ? undefined : "twoj@email.pl"}
          />
        </div>
        <div>
          <Label htmlFor="phone">{nl ? "Telefoon *" : "Telefon *"}</Label>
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
              <Label htmlFor="serviceType">{nl ? "Soort dienst *" : "Rodzaj usługi *"}</Label>
              <Select value={formData.serviceType} onValueChange={(value) => handleInputChange("serviceType", value)}>
                <SelectTrigger>
                  <SelectValue placeholder={nl ? "Kies een dienst" : "Wybierz usługę"} />
                </SelectTrigger>
                <SelectContent>
                  {serviceTypes.map((service) => (
                    <SelectItem key={service} value={service}>{service}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label htmlFor="preferredDate">{nl ? "Voorkeursdatum en -tijd" : "Preferowany termin"}</Label>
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
          {nl ? "Over je project" : type === "reservation" ? "Opis projektu" : "Wiadomość"} *
        </Label>
        <Textarea
          id="projectDescription"
          value={formData.projectDescription}
          onChange={(e) => handleInputChange("projectDescription", e.target.value)}
          required
          placeholder={nl ? (type === "reservation" ? "Vertel kort over je project: hoeveel nummers, wat voor sound, wat je verwacht…" : "Waarmee kan ik je helpen?") : type === "reservation" 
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
            {nl ? (
              <>Ik ga akkoord met de verwerking van mijn persoonsgegevens volgens het <Link to="/nl/privacybeleid" className="text-primary hover:underline">privacybeleid</Link>, zodat mijn aanvraag behandeld kan worden. *</>
            ) : (<>
            Wyrażam zgodę na przetwarzanie moich danych osobowych zgodnie z{" "}
            <a href="/polityka-prywatnosci" className="text-primary hover:underline">
              polityką prywatności
            </a>{" "}
            w celu realizacji usługi. *
            </>)}
          </Label>
        </div>
        
        <div className="flex items-start space-x-3">
          <Checkbox
            id="marketingConsent"
            checked={formData.marketingConsent}
            onCheckedChange={(checked) => handleInputChange("marketingConsent", !!checked)}
          />
          <Label htmlFor="marketingConsent" className="text-sm leading-relaxed">
            {nl ? "Je mag me af en toe mailen over acties en nieuws (optioneel)." : "Wyrażam zgodę na kontakt w celach marketingowych (opcjonalne)."}
          </Label>
        </div>
      </div>

      <Button
        type="submit"
        disabled={isSubmitting}
        className="cta-primary w-full"
      >
        <Send className="h-4 w-4 mr-2" />
        {nl ? (type === "reservation" ? "Verstuur aanvraag" : "Verstuur bericht") : isSubmitting ? "Wysyłanie..." : type === "reservation" ? "Wyślij rezerwację" : "Wyślij wiadomość"}
      </Button>
    </form>
  );
};

export default ContactForm;