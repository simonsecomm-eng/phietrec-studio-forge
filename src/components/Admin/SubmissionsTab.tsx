import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";
import { Check, Mail, Phone, RotateCcw } from "lucide-react";

const PAGE_SIZE = 100;

const emailStatusLabel: Record<string, { label: string; variant: "default" | "secondary" | "destructive" }> = {
  sent: { label: "E-mail wysłany", variant: "secondary" },
  failed: { label: "E-mail nie wyszedł", variant: "destructive" },
  pending: { label: "E-mail w toku", variant: "default" },
};

const SubmissionsTab = () => {
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const { data, isLoading, error } = useQuery({
    queryKey: ["contact_submissions"],
    queryFn: async () => {
      const { data, error, count } = await supabase
        .from("contact_submissions")
        .select("*", { count: "exact" })
        .order("created_at", { ascending: false })
        .order("id", { ascending: false })
        .limit(PAGE_SIZE);
      if (error) throw error;
      return { rows: data ?? [], count: count ?? 0 };
    },
  });

  const setHandled = useMutation({
    mutationFn: async ({ id, handled }: { id: string; handled: boolean }) => {
      const { error } = await supabase.from("contact_submissions").update({ handled }).eq("id", id);
      if (error) throw error;
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["contact_submissions"] }),
    onError: () => toast({ title: "Nie udało się zapisać zmiany", variant: "destructive" }),
  });

  const rows = data?.rows ?? [];
  const total = data?.count ?? 0;

  return (
    <div className="space-y-4">
      <div>
        <h2 className="text-2xl font-heading">Zgłoszenia z formularzy ({total})</h2>
        {total > rows.length && (
          <p className="text-sm text-muted-foreground font-body">Widocznych jest {rows.length} najnowszych.</p>
        )}
      </div>

      {isLoading && <p className="text-muted-foreground text-center py-8 font-body">Ładowanie zgłoszeń…</p>}
      {error && (
        <p className="text-destructive text-center py-8 font-body">Nie udało się wczytać zgłoszeń. Odśwież stronę.</p>
      )}
      {!isLoading && !error && rows.length === 0 && (
        <p className="text-muted-foreground text-center py-8 font-body">Brak zgłoszeń do wyświetlenia</p>
      )}

      <div className="grid gap-4">
        {rows.map((s) => {
          const status = emailStatusLabel[s.email_status] ?? emailStatusLabel.pending;
          return (
            <Card key={s.id} className={`p-4 ${s.handled ? "opacity-60" : ""}`}>
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="min-w-0 space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="font-heading text-xl">{s.first_name} {s.last_name}</h3>
                    <Badge variant="outline">{s.form_type === "reservation" ? "Rezerwacja" : "Kontakt"}</Badge>
                    <Badge variant="outline">{s.language.toUpperCase()}</Badge>
                    <Badge variant={status.variant}>{status.label}</Badge>
                    {s.handled && <Badge variant="secondary">Obsłużone</Badge>}
                  </div>
                  <p className="text-sm text-muted-foreground font-body tabular-nums">
                    {new Date(s.created_at).toLocaleString("pl-PL")}
                  </p>
                  <div className="flex flex-wrap gap-x-4 gap-y-1 font-body text-sm">
                    <a href={`mailto:${s.email}`} className="inline-flex items-center gap-1 text-primary hover:underline break-all">
                      <Mail className="h-4 w-4" />{s.email}
                    </a>
                    <a href={`tel:${s.phone}`} className="inline-flex items-center gap-1 text-primary hover:underline">
                      <Phone className="h-4 w-4" />{s.phone}
                    </a>
                  </div>
                  {(s.service_type || s.preferred_date) && (
                    <p className="font-body text-sm">
                      {s.service_type && <><strong>Usługa:</strong> {s.service_type} </>}
                      {s.preferred_date && <><strong>Termin:</strong> {s.preferred_date.replace("T", " ")}</>}
                    </p>
                  )}
                  <p className="font-body text-sm whitespace-pre-wrap break-words">{s.message}</p>
                  <p className="text-xs text-muted-foreground font-body">
                    Zgoda marketingowa: {s.marketing_consent ? "tak" : "nie"}
                  </p>
                  {s.email_error && (
                    <p className="text-xs text-destructive font-body break-words">Błąd wysyłki: {s.email_error}</p>
                  )}
                </div>
                <Button
                  variant="outline"
                  size="sm"
                  className="font-heading"
                  disabled={setHandled.isPending}
                  onClick={() => setHandled.mutate({ id: s.id, handled: !s.handled })}
                >
                  {s.handled ? <RotateCcw className="h-4 w-4 mr-1" /> : <Check className="h-4 w-4 mr-1" />}
                  {s.handled ? "Przywróć" : "Obsłużone"}
                </Button>
              </div>
            </Card>
          );
        })}
      </div>
    </div>
  );
};

export default SubmissionsTab;
