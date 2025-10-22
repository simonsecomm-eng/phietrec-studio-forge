import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, Phone, Shield } from "lucide-react";
import { Button } from "@/components/ui/button";
import { supabase } from "@/integrations/supabase/client";
import phietrecLogo from "@/assets/phietrec-logo-header.png";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);
  const location = useLocation();

  useEffect(() => {
    checkAdminStatus();

    const { data: { subscription } } = supabase.auth.onAuthStateChange(() => {
      checkAdminStatus();
    });

    return () => subscription.unsubscribe();
  }, []);

  const checkAdminStatus = async () => {
    const { data: { session } } = await supabase.auth.getSession();
    if (!session) {
      setIsAdmin(false);
      return;
    }

    const { data: roles } = await supabase
      .from('user_roles')
      .select('role')
      .eq('user_id', session.user.id)
      .eq('role', 'admin')
      .maybeSingle();

    setIsAdmin(!!roles);
  };

  const navigation = [
    { name: "Start", href: "/" },
    { name: "Oferta", href: "/oferta" },
    { name: "Studio", href: "/studio" },
    { name: "Realizacje", href: "/realizacje" },
    { name: "O nas", href: "/o-nas" },
  ];

  const isActiveRoute = (href: string) => {
    return location.pathname === href;
  };

  return (
    <header className="bg-background border-b-2 border-foreground sticky top-0 z-50 backdrop-blur-md bg-background/95">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2 hover-scale">
            <img 
              src={phietrecLogo} 
              alt="PhietRec Studio" 
              className="h-12 w-auto object-contain"
            />
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-6">
            {navigation.map((item) => (
              <Link
                key={item.name}
                to={item.href}
                className={`text-base font-heading uppercase tracking-wider transition-all hover:text-primary hover:scale-105 ${
                  isActiveRoute(item.href)
                    ? "text-primary font-bold"
                    : "text-foreground"
                }`}
              >
                {item.name}
              </Link>
            ))}
          </nav>

          {/* CTA Button */}
          <div className="hidden md:flex items-center space-x-4">
            {isAdmin && (
              <Button asChild variant="outline" className="font-heading uppercase tracking-wider">
                <Link to="/admin">
                  <Shield className="mr-2 h-4 w-4" />
                  Admin
                </Link>
              </Button>
            )}
            <a href="tel:+31658935803" className="flex items-center space-x-2 text-sm font-body hover:text-primary transition-colors">
              <Phone className="h-4 w-4" />
              <span className="font-semibold">065 893 5803</span>
            </a>
            <Button asChild variant="default" className="cta-primary graffiti-border font-heading uppercase tracking-wider">
              <Link to="/kontakt">Rezerwuj //</Link>
            </Button>
          </div>

          {/* Mobile menu button */}
          <div className="lg:hidden">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              aria-label="Toggle menu"
            >
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </Button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="lg:hidden border-t-2 border-foreground py-4 bg-background">
            <nav className="flex flex-col space-y-4">
              {navigation.map((item) => (
                <Link
                  key={item.name}
                  to={item.href}
                  onClick={() => setIsMenuOpen(false)}
                  className={`text-lg font-heading uppercase tracking-wider transition-colors hover:text-primary ${
                    isActiveRoute(item.href) ? "text-primary font-bold" : "text-foreground"
                  }`}
                >
                  {item.name}
                </Link>
              ))}
              <div className="pt-4 border-t-2 border-foreground">
                <a href="tel:+31658935803" className="flex items-center space-x-2 text-base font-body mb-4 hover:text-primary">
                  <Phone className="h-5 w-5" />
                  <span className="font-semibold">065 893 5803</span>
                </a>
                <Button asChild variant="default" className="w-full cta-primary graffiti-border font-heading uppercase">
                  <Link to="/kontakt" onClick={() => setIsMenuOpen(false)}>Rezerwuj //</Link>
                </Button>
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;