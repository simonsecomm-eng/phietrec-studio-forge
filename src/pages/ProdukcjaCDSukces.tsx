import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { CheckCircle2 } from "lucide-react";

const ProdukcjaCDSukces = () => (
  <div className="min-h-[70vh] section-padding bg-background flex items-center">
    <div className="max-w-2xl mx-auto text-center">
      <CheckCircle2 className="h-16 w-16 text-primary mx-auto mb-6" />
      <h1 className="heading-lg mb-4">Dziękuję za zamówienie!</h1>
      <p className="text-lead mb-8">
        Płatność została przyjęta. Odezwę się mailowo w ciągu 24 godzin, żeby
        potwierdzić pliki graficzne, termin i adres wysyłki.
      </p>
      <div className="flex flex-col sm:flex-row gap-4 justify-center">
        <Button asChild className="cta-primary">
          <Link to="/">Wróć na stronę główną</Link>
        </Button>
        <Button asChild variant="outline" className="cta-outline">
          <Link to="/kontakt">Napisz do mnie</Link>
        </Button>
      </div>
    </div>
  </div>
);

export default ProdukcjaCDSukces;
