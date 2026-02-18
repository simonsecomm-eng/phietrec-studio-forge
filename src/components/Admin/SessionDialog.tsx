import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";
import { Loader2 } from "lucide-react";

interface SessionDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  sessionId?: string;
  onSuccess: () => void;
}

const SessionDialog = ({ open, onOpenChange, sessionId, onSuccess }: SessionDialogProps) => {
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);
  const [clients, setClients] = useState<any[]>([]);
  const [formData, setFormData] = useState({
    client_id: "",
    session_date: "",
    duration_hours: "1",
    service_type: "nagranie",
    status: "scheduled",
    notes: "",
    price: "",
  });

  useEffect(() => {
    if (open) {
      loadClients();
      if (sessionId) {
        loadSession();
      } else {
        resetForm();
      }
    }
  }, [sessionId, open]);

  const loadClients = async () => {
    const { data } = await supabase
      .from('clients')
      .select('id, full_name')
      .order('full_name');

    if (data) setClients(data);
  };

  const loadSession = async () => {
    const { data, error } = await supabase
      .from('sessions')
      .select('*')
      .eq('id', sessionId)
      .single();

    if (data && !error) {
      setFormData({
        ...data,
        session_date: new Date(data.session_date).toISOString().slice(0, 16),
        duration_hours: data.duration_hours.toString(),
        price: data.price != null ? data.price.toString() : "",
      });
    }
  };

  const resetForm = () => {
    setFormData({
      client_id: "",
      session_date: "",
      duration_hours: "1",
      service_type: "nagranie",
      status: "scheduled",
      notes: "",
      price: "",
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const sessionData = {
        ...formData,
        session_date: new Date(formData.session_date).toISOString(),
        duration_hours: parseFloat(formData.duration_hours),
        price: formData.price ? parseFloat(formData.price) : null,
      };

      if (sessionId) {
        const { error } = await supabase
          .from('sessions')
          .update(sessionData)
          .eq('id', sessionId);

        if (error) throw error;
        toast({ title: "Sesja zaktualizowana" });
      } else {
        const { error } = await supabase
          .from('sessions')
          .insert([sessionData]);

        if (error) throw error;
        toast({ title: "Sesja dodana" });
      }

      onSuccess();
      onOpenChange(false);
      resetForm();
    } catch (error: any) {
      toast({
        title: "Błąd",
        description: error.message,
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="font-display text-2xl">
            {sessionId ? "Edytuj sesję" : "Nowa sesja"}
          </DialogTitle>
          <DialogDescription className="font-body">
            {sessionId ? "Zaktualizuj szczegóły sesji" : "Zaplanuj nową sesję nagraniową"}
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <Label htmlFor="client_id" className="font-heading">Klient *</Label>
            <Select
              value={formData.client_id}
              onValueChange={(value) => setFormData({ ...formData, client_id: value })}
              required
            >
              <SelectTrigger>
                <SelectValue placeholder="Wybierz klienta" />
              </SelectTrigger>
              <SelectContent>
                {clients.map((client) => (
                  <SelectItem key={client.id} value={client.id}>
                    {client.full_name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div>
            <Label htmlFor="session_date" className="font-heading">Data i godzina *</Label>
            <Input
              id="session_date"
              type="datetime-local"
              value={formData.session_date}
              onChange={(e) => setFormData({ ...formData, session_date: e.target.value })}
              required
            />
          </div>

          <div>
            <Label htmlFor="duration_hours" className="font-heading">Czas trwania (godziny) *</Label>
            <Input
              id="duration_hours"
              type="number"
              step="0.5"
              min="0.5"
              value={formData.duration_hours}
              onChange={(e) => setFormData({ ...formData, duration_hours: e.target.value })}
              required
            />
          </div>

          <div>
            <Label htmlFor="service_type" className="font-heading">Rodzaj usługi *</Label>
            <Select
              value={formData.service_type}
              onValueChange={(value) => setFormData({ ...formData, service_type: value })}
              required
            >
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="nagranie">Nagranie</SelectItem>
                <SelectItem value="miks">Miks</SelectItem>
                <SelectItem value="master">Master</SelectItem>
                <SelectItem value="nagranie_miks_master">Nagranie + Miks + Master</SelectItem>
                <SelectItem value="podcast">Podcast</SelectItem>
                <SelectItem value="lektor">Lektor</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div>
            <Label htmlFor="status" className="font-heading">Status</Label>
            <Select
              value={formData.status}
              onValueChange={(value) => setFormData({ ...formData, status: value })}
            >
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="scheduled">Zaplanowana</SelectItem>
                <SelectItem value="in_progress">W trakcie</SelectItem>
                <SelectItem value="completed">Ukończona</SelectItem>
                <SelectItem value="cancelled">Anulowana</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div>
            <Label htmlFor="price" className="font-heading">Cena (€)</Label>
            <Input
              id="price"
              type="number"
              step="0.01"
              min="0"
              placeholder="np. 150"
              value={formData.price}
              onChange={(e) => setFormData({ ...formData, price: e.target.value })}
            />
          </div>

          <div>
            <Label htmlFor="notes" className="font-heading">Notatki</Label>
            <Textarea
              id="notes"
              value={formData.notes}
              onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
              rows={3}
            />
          </div>

          <div className="flex gap-2 justify-end">
            <Button
              type="button"
              variant="outline"
              onClick={() => onOpenChange(false)}
              className="font-heading"
            >
              Anuluj
            </Button>
            <Button
              type="submit"
              disabled={loading}
              className="cta-primary graffiti-border font-heading"
            >
              {loading ? (
                <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> Zapisywanie...</>
              ) : (
                sessionId ? "Zaktualizuj" : "Dodaj"
              )}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default SessionDialog;
