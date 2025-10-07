import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import { Shield } from "lucide-react";

const AdminSetup = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    checkUser();
  }, []);

  const checkUser = async () => {
    const { data: { session } } = await supabase.auth.getSession();
    
    if (!session) {
      navigate("/auth");
      return;
    }

    setUser(session.user);
    
    // Check if user already has admin role
    const { data: roles } = await supabase
      .from('user_roles')
      .select('role')
      .eq('user_id', session.user.id)
      .eq('role', 'admin')
      .maybeSingle();

    if (roles) {
      navigate("/admin");
      return;
    }

    setLoading(false);
  };

  const makeAdmin = async () => {
    if (!user) return;

    const { error } = await supabase
      .from('user_roles')
      .insert({
        user_id: user.id,
        role: 'admin'
      });

    if (error) {
      toast({
        title: "Błąd",
        description: error.message,
        variant: "destructive",
      });
      return;
    }

    toast({
      title: "Sukces!",
      description: "Masz teraz uprawnienia administratora",
    });

    navigate("/admin");
  };

  if (loading) {
    return <div className="min-h-screen flex items-center justify-center">Ładowanie...</div>;
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-background px-4">
      <Card className="w-full max-w-md p-8 graffiti-border text-center">
        <Shield className="h-16 w-16 text-primary mx-auto mb-4" />
        <h1 className="text-3xl font-display mb-4">Konfiguracja Admina</h1>
        <p className="text-muted-foreground font-body mb-6">
          Nadaj sobie uprawnienia administratora, aby zarządzać studiem
        </p>
        <Button
          onClick={makeAdmin}
          className="w-full cta-primary graffiti-border font-heading"
        >
          Zostań administratorem
        </Button>
      </Card>
    </div>
  );
};

export default AdminSetup;
