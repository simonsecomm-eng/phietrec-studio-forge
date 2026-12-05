import { Link, useLocation } from "react-router-dom";
import LanguageSwitch from "@/components/LanguageSwitch";
import { NL, langFromPath } from "@/i18n/paths";
import { HOURS_SHORT } from "@/lib/openingHours";
import { Phone, Mail, MapPin, Clock, Facebook, Instagram, MessageCircle } from "lucide-react";
import phietrecLogo from "@/assets/phietrec-logo-footer.png";

const Footer = () => {
  const { pathname } = useLocation();
  const nl = langFromPath(pathname) === "nl";
  const plMainLinks = [
    { name: "Start", href: "/" },
    { name: "Oferta", href: "/oferta" },
    { name: "Studio", href: "/studio" },
    { name: "Produkcja CD", href: "/produkcja-cd" },
    { name: "O nas", href: "/o-nas" },
    { name: "Kontakt", href: "/kontakt" },
  ];

  const plAdditionalLinks = [
    { name: "Cennik", href: "/cennik" },
    { name: "Voucher 🎁", href: "/voucher" },
    { name: "Blog", href: "/blog" },
    { name: "FAQ", href: "/faq" },
  ];

  const mainLinks = nl ? NL.footerPages : plMainLinks;
  const additionalLinks = nl ? NL.footerMore : plAdditionalLinks;

  return (
    <footer className="relative border-t-2 border-foreground distressed overflow-hidden" style={{ background: 'linear-gradient(135deg, hsl(240 5% 18%) 0%, hsl(240 5% 22%) 100%)' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Logo and Description */}
          <div>
            <Link to={nl ? "/nl" : "/"} className="flex items-center space-x-2 mb-4 hover-scale">
              <div className="bg-white/10 backdrop-blur-sm rounded-lg p-2 border border-white/20">
                <img 
                  src={phietrecLogo} 
                  alt="PhietRec Studio" 
                  className="h-10 w-auto object-contain brightness-0 invert"
                />
              </div>
            </Link>
            <p className="text-sm text-white mb-4 font-body">
              {nl ? NL.footerSlogan : "Studio nagraniowe w Venlo. Od pomysłu do gotowego materiału."}
            </p>
            <div className="flex items-center space-x-2 text-sm text-white font-body">
              <Clock className="h-4 w-4" />
              <span>{nl ? <>{NL.hoursTitle}: {NL.hours}</> : HOURS_SHORT}</span>
            </div>
          </div>

          {/* Main Navigation */}
          <div>
            <h3 className="text-sm font-heading uppercase tracking-wider text-white mb-4">{nl ? NL.footerPagesTitle : "Nawigacja"}</h3>
            <nav className="flex flex-col space-y-2">
              {mainLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.href}
                  className="text-sm font-body text-white/80 hover:text-primary transition-colors"
                >
                  {link.name}
                </Link>
              ))}
            </nav>
          </div>

          {/* Additional Links */}
          <div>
            <h3 className="text-sm font-heading uppercase tracking-wider text-white mb-4">{nl ? NL.footerMoreTitle : "Więcej"}</h3>
            <nav className="flex flex-col space-y-2">
              {additionalLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.href}
                  className="text-sm font-body text-white/80 hover:text-primary transition-colors"
                >
                  {link.name}
                </Link>
              ))}
            </nav>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-sm font-heading uppercase tracking-wider text-white mb-4">{nl ? "Contact" : "Kontakt"}</h3>
            <div className="space-y-3">
              <div className="flex items-start space-x-3">
                <MapPin className="h-4 w-4 text-primary mt-0.5" />
                <div className="text-sm text-white font-body">
                  <div>Laurens Janszoon Costerstraat 16</div>
                  <div>5916 PS Venlo</div>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <Phone className="h-4 w-4 text-primary" />
                <a href="tel:+31658935803" className="text-sm font-body text-white hover:text-primary transition-colors">
                  {nl ? <>{NL.phoneLabel}: {NL.phone}</> : "065 893 5803"}
                </a>
              </div>
              {nl && (
                <div className="flex items-center space-x-3">
                  <MessageCircle className="h-4 w-4 text-primary" />
                  <a href={NL.whatsappHref} target="_blank" rel="noopener noreferrer" className="text-sm font-body text-white hover:text-primary transition-colors">
                    {NL.whatsappLabel}: {NL.whatsapp}
                  </a>
                </div>
              )}
              <div className="flex items-center space-x-3">
                <Mail className="h-4 w-4 text-primary" />
                <a href="mailto:info@phietrec.nl" className="text-sm font-body text-white hover:text-primary transition-colors">
                  {nl && <>{NL.emailLabel}: </>}info@phietrec.nl
                </a>
              </div>
            </div>
            <div className="mt-4 text-xs text-white font-body">
              {nl && <div className="mb-1">{NL.region}</div>}
              <div>KVK: 86582488</div>
            </div>
            
            {/* Social Media */}
            <div className="flex items-center space-x-4 mt-4">
              <a 
                href="https://www.facebook.com/people/Phietrec-Studio/61582519446649/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="transition-transform hover:scale-110"
                aria-label="Facebook"
              >
                <Facebook className="h-6 w-6 text-[#1877F2] hover:text-[#1877F2]/80 transition-colors" />
              </a>
              <a 
                href="https://www.instagram.com/phietrec_studio/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="transition-transform hover:scale-110"
                aria-label="Instagram"
              >
                <Instagram className="h-6 w-6 text-[#E4405F] hover:text-[#E4405F]/80 transition-colors" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t-2 border-foreground pt-6 mt-8">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
            <div className="text-xs text-white/70 font-body">
              © {new Date().getFullYear()} PhietRec // Wszystkie prawa zastrzeżone
            </div>
            <div className="flex flex-col sm:flex-row items-center gap-4">
              <div className="flex space-x-4">
                <Link to={nl ? "/nl/algemene-voorwaarden" : "/regulamin"} className="text-xs font-body text-white/70 hover:text-primary transition-colors">
                  {nl ? NL.terms : "Regulamin"}
                </Link>
                <Link to={nl ? "/nl/privacybeleid" : "/polityka-prywatnosci"} className="text-xs font-body text-white/70 hover:text-primary transition-colors">
                  {nl ? NL.privacy : "Polityka prywatności"}
                </Link>
              </div>
              <LanguageSwitch className="text-white/80 text-xs" />
              <a 
                href="https://simonszymczak.nl" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-xs font-body text-white/50 hover:text-primary transition-colors"
              >
                {nl ? NL.credit : "Simonszymczak.nl Strony internetowe | Marketing | Holandia"}
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;