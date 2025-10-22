import { Link } from "react-router-dom";
import { Phone, Mail, MapPin, Clock } from "lucide-react";
import phietrecLogo from "@/assets/phietrec-logo-footer.png";

const Footer = () => {
  const mainLinks = [
    { name: "Start", href: "/" },
    { name: "Oferta", href: "/oferta" },
    { name: "Studio", href: "/studio" },
    { name: "Realizacje", href: "/realizacje" },
    { name: "O nas", href: "/o-nas" },
    { name: "Kontakt", href: "/kontakt" },
  ];

  const additionalLinks = [
    { name: "Cennik", href: "/cennik" },
    { name: "Blog", href: "/blog" },
    { name: "FAQ", href: "/faq" },
  ];

  return (
    <footer className="relative border-t-2 border-foreground distressed overflow-hidden" style={{ background: 'linear-gradient(135deg, hsl(var(--secondary)) 0%, hsl(var(--muted)) 100%)' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Logo and Description */}
          <div>
            <Link to="/" className="flex items-center space-x-2 mb-4 hover-scale">
              <img 
                src={phietrecLogo} 
                alt="PhietRec Studio" 
                className="h-10 w-auto object-contain"
              />
            </Link>
            <p className="text-sm text-muted-foreground mb-4 font-body">
              Studio nagraniowe w Venlo. Od pomysłu do gotowego materiału.
            </p>
            <div className="flex items-center space-x-2 text-sm text-muted-foreground font-body">
              <Clock className="h-4 w-4" />
              <span>pn–pt 18:00–23:00</span>
            </div>
          </div>

          {/* Main Navigation */}
          <div>
            <h3 className="text-sm font-heading uppercase tracking-wider text-foreground mb-4">Nawigacja</h3>
            <nav className="flex flex-col space-y-2">
              {mainLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.href}
                  className="text-sm font-body text-muted-foreground hover:text-primary transition-colors"
                >
                  {link.name}
                </Link>
              ))}
            </nav>
          </div>

          {/* Additional Links */}
          <div>
            <h3 className="text-sm font-heading uppercase tracking-wider text-foreground mb-4">Więcej</h3>
            <nav className="flex flex-col space-y-2">
              {additionalLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.href}
                  className="text-sm font-body text-muted-foreground hover:text-primary transition-colors"
                >
                  {link.name}
                </Link>
              ))}
            </nav>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-sm font-heading uppercase tracking-wider text-foreground mb-4">Kontakt</h3>
            <div className="space-y-3">
              <div className="flex items-start space-x-3">
                <MapPin className="h-4 w-4 text-primary mt-0.5" />
                <div className="text-sm text-muted-foreground font-body">
                  <div>Laurens Janszoon</div>
                  <div>Costerstraat 16</div>
                  <div>5916 PS Venlo</div>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <Phone className="h-4 w-4 text-primary" />
                <a href="tel:+31658935803" className="text-sm font-body text-muted-foreground hover:text-primary transition-colors">
                  065 893 5803
                </a>
              </div>
              <div className="flex items-center space-x-3">
                <Mail className="h-4 w-4 text-primary" />
                <a href="mailto:info@phietrec.nl" className="text-sm font-body text-muted-foreground hover:text-primary transition-colors">
                  info@phietrec.nl
                </a>
              </div>
            </div>
            <div className="mt-4 text-xs text-muted-foreground font-body">
              <div>KVK: 86582488</div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t-2 border-foreground pt-6 mt-8">
          <div className="flex flex-col sm:flex-row justify-between items-center">
            <div className="text-xs text-muted-foreground font-body">
              © {new Date().getFullYear()} PhietRec // Wszystkie prawa zastrzeżone
            </div>
            <div className="flex space-x-4 mt-4 sm:mt-0">
              <Link to="/regulamin" className="text-xs font-body text-muted-foreground hover:text-primary transition-colors">
                Regulamin
              </Link>
              <Link to="/polityka-prywatnosci" className="text-xs font-body text-muted-foreground hover:text-primary transition-colors">
                Polityka prywatności
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;