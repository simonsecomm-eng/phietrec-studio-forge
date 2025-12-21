import { useEffect, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useToast } from "@/hooks/use-toast";
import { LogOut, Users, Calendar, DollarSign, Plus, Edit, Gift, Check, Copy } from "lucide-react";
import ClientDialog from "@/components/Admin/ClientDialog";
import SessionDialog from "@/components/Admin/SessionDialog";
import PWAInstallPrompt from "@/components/Admin/PWAInstallPrompt";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

const Admin = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [user, setUser] = useState<any>(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [loading, setLoading] = useState(true);
  const [clients, setClients] = useState<any[]>([]);
  const [sessions, setSessions] = useState<any[]>([]);
  const [payments, setPayments] = useState<any[]>([]);
  const [vouchers, setVouchers] = useState<any[]>([]);
  const [voucherFilter, setVoucherFilter] = useState<string>("all");
  const [clientDialogOpen, setClientDialogOpen] = useState(false);
  const [sessionDialogOpen, setSessionDialogOpen] = useState(false);
  const [selectedClientId, setSelectedClientId] = useState<string | undefined>();
  const [selectedSessionId, setSelectedSessionId] = useState<string | undefined>();

  useEffect(() => {
    checkAuth();
  }, []);

  const checkAuth = async () => {
    try {
      const { data: { session } } = await supabase.auth.getSession();
      
      if (!session) {
        navigate("/auth");
        return;
      }

      setUser(session.user);

      // Check if user is admin
      const { data: roles, error } = await supabase
        .from('user_roles')
        .select('role')
        .eq('user_id', session.user.id)
        .eq('role', 'admin')
        .single();

      if (error || !roles) {
        toast({
          title: "Brak dostępu",
          description: "Nie masz uprawnień administratora",
          variant: "destructive",
        });
        navigate("/");
        return;
      }

      setIsAdmin(true);
      await loadData();
    } catch (error) {
      console.error("Auth error:", error);
      navigate("/auth");
    } finally {
      setLoading(false);
    }
  };

  const loadData = async () => {
    // Load clients
    const { data: clientsData } = await supabase
      .from('clients')
      .select('*')
      .order('created_at', { ascending: false });
    if (clientsData) setClients(clientsData);

    // Load sessions with client info
    const { data: sessionsData } = await supabase
      .from('sessions')
      .select('*, clients(*)')
      .order('session_date', { ascending: false });
    if (sessionsData) setSessions(sessionsData);

    // Load payments with session info
    const { data: paymentsData } = await supabase
      .from('payments')
      .select('*, sessions(*, clients(*))')
      .order('created_at', { ascending: false });
    if (paymentsData) setPayments(paymentsData);

    // Load vouchers
    const { data: vouchersData } = await supabase
      .from('vouchers')
      .select('*')
      .order('created_at', { ascending: false });
    if (vouchersData) setVouchers(vouchersData);
  };

  const updateVoucherStatus = async (id: string, status: string) => {
    const updateData: any = { status };
    if (status === 'redeemed') {
      updateData.redeemed_at = new Date().toISOString();
    }
    
    const { error } = await supabase
      .from('vouchers')
      .update(updateData)
      .eq('id', id);

    if (!error) {
      toast({ title: `Voucher oznaczony jako ${status}` });
      loadData();
    }
  };

  const copyVoucherCode = (code: string) => {
    navigator.clipboard.writeText(code);
    toast({ title: "Skopiowano kod do schowka" });
  };

  const filteredVouchers = vouchers.filter(v => {
    if (voucherFilter === "all") return true;
    return v.status === voucherFilter;
  });

  const handleLogout = async () => {
    await supabase.auth.signOut();
    navigate("/");
  };

  const deleteClient = async (id: string) => {
    const { error } = await supabase
      .from('clients')
      .delete()
      .eq('id', id);

    if (!error) {
      toast({ title: "Klient usunięty" });
      loadData();
    }
  };

  const deleteSession = async (id: string) => {
    const { error } = await supabase
      .from('sessions')
      .delete()
      .eq('id', id);

    if (!error) {
      toast({ title: "Sesja usunięta" });
      loadData();
    }
  };

  const openClientDialog = (id?: string) => {
    setSelectedClientId(id);
    setClientDialogOpen(true);
  };

  const openSessionDialog = (id?: string) => {
    setSelectedSessionId(id);
    setSessionDialogOpen(true);
  };

  if (loading) {
    return <div className="min-h-screen flex items-center justify-center">Ładowanie...</div>;
  }

  if (!isAdmin) {
    return null;
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-card border-b-2 border-foreground">
        <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
          <Link to="/" className="text-2xl font-display">PhietRec Admin</Link>
          <Button onClick={handleLogout} variant="outline" className="font-heading">
            <LogOut className="mr-2 h-4 w-4" />
            Wyloguj
          </Button>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 py-8">
        <h1 className="text-4xl font-display mb-8">Panel Zarządzania</h1>

        <Tabs defaultValue="clients" className="space-y-6">
          <TabsList className="grid w-full grid-cols-4 max-w-lg">
            <TabsTrigger value="clients" className="font-heading">
              <Users className="mr-2 h-4 w-4" />
              Klienci
            </TabsTrigger>
            <TabsTrigger value="sessions" className="font-heading">
              <Calendar className="mr-2 h-4 w-4" />
              Sesje
            </TabsTrigger>
            <TabsTrigger value="payments" className="font-heading">
              <DollarSign className="mr-2 h-4 w-4" />
              Płatności
            </TabsTrigger>
            <TabsTrigger value="vouchers" className="font-heading">
              <Gift className="mr-2 h-4 w-4" />
              Vouchery
            </TabsTrigger>
          </TabsList>

          {/* Clients Tab */}
          <TabsContent value="clients" className="space-y-4">
            <div className="flex justify-between items-center">
              <h2 className="text-2xl font-heading">Klienci ({clients.length})</h2>
              <Button onClick={() => openClientDialog()} className="cta-primary graffiti-border font-heading">
                <Plus className="mr-2 h-4 w-4" />
                Dodaj klienta
              </Button>
            </div>
            <div className="grid gap-4">
              {clients.map((client) => (
                <Card key={client.id} className="p-4">
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="font-heading text-xl">{client.full_name}</h3>
                      <p className="text-muted-foreground font-body">{client.email}</p>
                      {client.phone && (
                        <p className="text-muted-foreground font-body">{client.phone}</p>
                      )}
                      {client.notes && (
                        <p className="text-sm text-muted-foreground mt-2 font-body">{client.notes}</p>
                      )}
                    </div>
                    <div className="flex gap-2">
                      <Button variant="outline" size="sm" onClick={() => openClientDialog(client.id)} className="font-heading">
                        <Edit className="h-4 w-4 mr-1" />
                        Edytuj
                      </Button>
                      <Button
                        variant="destructive"
                        size="sm"
                        onClick={() => deleteClient(client.id)}
                        className="font-heading"
                      >
                        Usuń
                      </Button>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Sessions Tab */}
          <TabsContent value="sessions" className="space-y-4">
            <div className="flex justify-between items-center">
              <h2 className="text-2xl font-heading">Sesje ({sessions.length})</h2>
              <Button onClick={() => openSessionDialog()} className="cta-primary graffiti-border font-heading">
                <Plus className="mr-2 h-4 w-4" />
                Dodaj sesję
              </Button>
            </div>
            <div className="grid gap-4">
              {sessions.map((session: any) => (
                <Card key={session.id} className="p-4">
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="font-heading text-xl">{session.clients?.full_name}</h3>
                      <p className="text-muted-foreground font-body">
                        {new Date(session.session_date).toLocaleString('pl-PL')}
                      </p>
                      <p className="text-muted-foreground font-body">
                        {session.service_type} • {session.duration_hours}h
                      </p>
                      <p className="text-sm font-body">
                        Status: <span className="font-semibold">{session.status}</span>
                      </p>
                      {session.notes && (
                        <p className="text-sm text-muted-foreground mt-2 font-body">{session.notes}</p>
                      )}
                    </div>
                    <div className="flex gap-2">
                      <Button variant="outline" size="sm" onClick={() => openSessionDialog(session.id)} className="font-heading">
                        <Edit className="h-4 w-4 mr-1" />
                        Edytuj
                      </Button>
                      <Button
                        variant="destructive"
                        size="sm"
                        onClick={() => deleteSession(session.id)}
                        className="font-heading"
                      >
                        Usuń
                      </Button>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Payments Tab */}
          <TabsContent value="payments" className="space-y-4">
            <h2 className="text-2xl font-heading">Płatności ({payments.length})</h2>
            <div className="grid gap-4">
              {payments.map((payment: any) => (
                <Card key={payment.id} className="p-4">
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="font-heading text-xl">
                        {payment.sessions?.clients?.full_name} - {payment.amount} €
                      </h3>
                      <p className="text-muted-foreground font-body">
                        Sesja: {new Date(payment.sessions?.session_date).toLocaleString('pl-PL')}
                      </p>
                      <p className="text-sm font-body">
                        Status: <span className="font-semibold">{payment.status}</span>
                      </p>
                      {payment.payment_date && (
                        <p className="text-sm text-muted-foreground font-body">
                          Opłacono: {new Date(payment.payment_date).toLocaleString('pl-PL')}
                        </p>
                      )}
                      {payment.payment_method && (
                        <p className="text-sm text-muted-foreground font-body">
                          Metoda: {payment.payment_method}
                        </p>
                      )}
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Vouchers Tab */}
          <TabsContent value="vouchers" className="space-y-4">
            <div className="flex justify-between items-center flex-wrap gap-4">
              <h2 className="text-2xl font-heading">Vouchery ({filteredVouchers.length})</h2>
              <Select value={voucherFilter} onValueChange={setVoucherFilter}>
                <SelectTrigger className="w-48 font-heading">
                  <SelectValue placeholder="Filtruj status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Wszystkie</SelectItem>
                  <SelectItem value="pending">Oczekujące</SelectItem>
                  <SelectItem value="paid">Opłacone</SelectItem>
                  <SelectItem value="redeemed">Zrealizowane</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="grid gap-4">
              {filteredVouchers.map((voucher: any) => (
                <Card key={voucher.id} className="p-4">
                  <div className="flex justify-between items-start flex-wrap gap-4">
                    <div className="space-y-2">
                      <div className="flex items-center gap-3 flex-wrap">
                        <h3 className="font-heading text-xl">{voucher.amount}€</h3>
                        <Badge 
                          variant={
                            voucher.status === 'paid' ? 'default' : 
                            voucher.status === 'redeemed' ? 'secondary' : 
                            'outline'
                          }
                          className={
                            voucher.status === 'paid' ? 'bg-green-600' : 
                            voucher.status === 'redeemed' ? 'bg-blue-600' : 
                            ''
                          }
                        >
                          {voucher.status === 'paid' ? 'Opłacony' : 
                           voucher.status === 'redeemed' ? 'Zrealizowany' : 
                           'Oczekujący'}
                        </Badge>
                        {voucher.code && (
                          <div className="flex items-center gap-2">
                            <code className="bg-muted px-2 py-1 rounded text-sm font-mono">
                              {voucher.code}
                            </code>
                            <Button 
                              variant="ghost" 
                              size="sm" 
                              onClick={() => copyVoucherCode(voucher.code)}
                            >
                              <Copy className="h-4 w-4" />
                            </Button>
                          </div>
                        )}
                      </div>
                      <div className="text-muted-foreground font-body space-y-1">
                        <p><strong>Od:</strong> {voucher.purchaser_name} ({voucher.purchaser_email})</p>
                        <p><strong>Dla:</strong> {voucher.recipient_name} {voucher.recipient_email && `(${voucher.recipient_email})`}</p>
                        {voucher.message && (
                          <p className="text-sm italic">"{voucher.message}"</p>
                        )}
                        <p className="text-sm">
                          Utworzono: {new Date(voucher.created_at).toLocaleDateString('pl-PL')}
                          {voucher.expires_at && ` • Ważny do: ${new Date(voucher.expires_at).toLocaleDateString('pl-PL')}`}
                        </p>
                        {voucher.redeemed_at && (
                          <p className="text-sm text-green-600">
                            Zrealizowano: {new Date(voucher.redeemed_at).toLocaleDateString('pl-PL')}
                          </p>
                        )}
                      </div>
                    </div>
                    <div className="flex gap-2">
                      {voucher.status === 'paid' && (
                        <Button 
                          variant="default" 
                          size="sm" 
                          onClick={() => updateVoucherStatus(voucher.id, 'redeemed')}
                          className="font-heading bg-green-600 hover:bg-green-700"
                        >
                          <Check className="h-4 w-4 mr-1" />
                          Oznacz jako zrealizowany
                        </Button>
                      )}
                      {voucher.status === 'redeemed' && (
                        <Button 
                          variant="outline" 
                          size="sm" 
                          onClick={() => updateVoucherStatus(voucher.id, 'paid')}
                          className="font-heading"
                        >
                          Cofnij realizację
                        </Button>
                      )}
                    </div>
                  </div>
                </Card>
              ))}
              {filteredVouchers.length === 0 && (
                <p className="text-muted-foreground text-center py-8 font-body">
                  Brak voucherów do wyświetlenia
                </p>
              )}
            </div>
          </TabsContent>
        </Tabs>
      </main>

      {/* Dialogs */}
      <ClientDialog 
        open={clientDialogOpen}
        onOpenChange={setClientDialogOpen}
        clientId={selectedClientId}
        onSuccess={loadData}
      />
      <SessionDialog
        open={sessionDialogOpen}
        onOpenChange={setSessionDialogOpen}
        sessionId={selectedSessionId}
        onSuccess={loadData}
      />

      {/* PWA Install Prompt */}
      <PWAInstallPrompt />
    </div>
  );
};

export default Admin;
