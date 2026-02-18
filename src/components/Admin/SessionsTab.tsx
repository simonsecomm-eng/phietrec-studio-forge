import { useState, useMemo } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Calendar, Plus, Edit, Search, Filter } from "lucide-react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Calendar as CalendarComponent } from "@/components/ui/calendar";
import { format } from "date-fns";
import { pl } from "date-fns/locale";
import { cn } from "@/lib/utils";
import {
  Table,
  TableBody,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

interface Session {
  id: string;
  session_date: string;
  duration_hours: number;
  service_type: string;
  status: string;
  notes: string | null;
  price: number | null;
  clients: {
    full_name: string;
    email: string;
    phone: string | null;
  } | null;
}

interface SessionsTabProps {
  sessions: Session[];
  onEdit: (id: string) => void;
  onDelete: (id: string) => void;
  onAdd: () => void;
}

const SessionsTab = ({ sessions, onEdit, onDelete, onAdd }: SessionsTabProps) => {
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [dateFrom, setDateFrom] = useState<Date | undefined>();
  const [dateTo, setDateTo] = useState<Date | undefined>();
  const [sortOrder, setSortOrder] = useState<"asc" | "desc">("desc");

  const filteredSessions = useMemo(() => {
    return sessions
      .filter((session) => {
        // Search filter
        const searchLower = searchQuery.toLowerCase();
        const matchesSearch =
          !searchQuery ||
          session.clients?.full_name?.toLowerCase().includes(searchLower) ||
          session.service_type?.toLowerCase().includes(searchLower) ||
          session.notes?.toLowerCase().includes(searchLower);

        // Status filter
        const matchesStatus =
          statusFilter === "all" || session.status === statusFilter;

        // Date filters
        const sessionDate = new Date(session.session_date);
        const matchesDateFrom = !dateFrom || sessionDate >= dateFrom;
        const matchesDateTo = !dateTo || sessionDate <= new Date(dateTo.setHours(23, 59, 59));

        return matchesSearch && matchesStatus && matchesDateFrom && matchesDateTo;
      })
      .sort((a, b) => {
        const dateA = new Date(a.session_date).getTime();
        const dateB = new Date(b.session_date).getTime();
        return sortOrder === "desc" ? dateB - dateA : dateA - dateB;
      });
  }, [sessions, searchQuery, statusFilter, dateFrom, dateTo, sortOrder]);

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "completed":
        return <Badge className="bg-green-600">Zakończona</Badge>;
      case "scheduled":
        return <Badge className="bg-blue-600">Zaplanowana</Badge>;
      case "cancelled":
        return <Badge variant="destructive">Anulowana</Badge>;
      case "in_progress":
        return <Badge className="bg-yellow-600">W trakcie</Badge>;
      default:
        return <Badge variant="outline">{status}</Badge>;
    }
  };

  const clearFilters = () => {
    setSearchQuery("");
    setStatusFilter("all");
    setDateFrom(undefined);
    setDateTo(undefined);
  };

  const hasActiveFilters = searchQuery || statusFilter !== "all" || dateFrom || dateTo;

  const totalPrice = useMemo(() => {
    return filteredSessions
      .filter((s) => s.price != null)
      .reduce((sum, s) => sum + Number(s.price), 0);
  }, [filteredSessions]);

  const totalHours = useMemo(() => {
    return filteredSessions
      .filter((s) => s.status !== "cancelled")
      .reduce((sum, s) => sum + Number(s.duration_hours), 0);
  }, [filteredSessions]);

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="flex justify-between items-center flex-wrap gap-4">
        <h2 className="text-2xl font-heading">Sesje ({filteredSessions.length})</h2>
        <Button onClick={onAdd} className="cta-primary graffiti-border font-heading">
          <Plus className="mr-2 h-4 w-4" />
          Dodaj sesję
        </Button>
      </div>

      {/* Filters */}
      <Card className="p-4">
        <div className="flex flex-wrap gap-4 items-end">
          {/* Search */}
          <div className="flex-1 min-w-[200px]">
            <label className="text-sm font-medium mb-1 block">Szukaj</label>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Klient, usługa, notatki..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-9"
              />
            </div>
          </div>

          {/* Status filter */}
          <div className="w-[180px]">
            <label className="text-sm font-medium mb-1 block">Status</label>
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger>
                <SelectValue placeholder="Wszystkie" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Wszystkie</SelectItem>
                <SelectItem value="scheduled">Zaplanowane</SelectItem>
                <SelectItem value="in_progress">W trakcie</SelectItem>
                <SelectItem value="completed">Zakończone</SelectItem>
                <SelectItem value="cancelled">Anulowane</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Date from */}
          <div className="w-[180px]">
            <label className="text-sm font-medium mb-1 block">Od daty</label>
            <Popover>
              <PopoverTrigger asChild>
                <Button
                  variant="outline"
                  className={cn(
                    "w-full justify-start text-left font-normal",
                    !dateFrom && "text-muted-foreground"
                  )}
                >
                  <Calendar className="mr-2 h-4 w-4" />
                  {dateFrom ? format(dateFrom, "dd.MM.yyyy") : "Wybierz"}
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-auto p-0" align="start">
                <CalendarComponent
                  mode="single"
                  selected={dateFrom}
                  onSelect={setDateFrom}
                  locale={pl}
                  className="pointer-events-auto"
                />
              </PopoverContent>
            </Popover>
          </div>

          {/* Date to */}
          <div className="w-[180px]">
            <label className="text-sm font-medium mb-1 block">Do daty</label>
            <Popover>
              <PopoverTrigger asChild>
                <Button
                  variant="outline"
                  className={cn(
                    "w-full justify-start text-left font-normal",
                    !dateTo && "text-muted-foreground"
                  )}
                >
                  <Calendar className="mr-2 h-4 w-4" />
                  {dateTo ? format(dateTo, "dd.MM.yyyy") : "Wybierz"}
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-auto p-0" align="start">
                <CalendarComponent
                  mode="single"
                  selected={dateTo}
                  onSelect={setDateTo}
                  locale={pl}
                  className="pointer-events-auto"
                />
              </PopoverContent>
            </Popover>
          </div>

          {/* Sort */}
          <div className="w-[150px]">
            <label className="text-sm font-medium mb-1 block">Sortuj</label>
            <Select value={sortOrder} onValueChange={(v) => setSortOrder(v as "asc" | "desc")}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="desc">Najnowsze</SelectItem>
                <SelectItem value="asc">Najstarsze</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Clear filters */}
          {hasActiveFilters && (
            <Button variant="ghost" onClick={clearFilters} className="text-muted-foreground">
              <Filter className="mr-2 h-4 w-4" />
              Wyczyść filtry
            </Button>
          )}
        </div>
      </Card>

      {/* Sessions Table */}
      <Card>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Data</TableHead>
              <TableHead>Klient</TableHead>
              <TableHead>Usługa</TableHead>
              <TableHead>Czas</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Cena</TableHead>
              <TableHead>Notatki</TableHead>
              <TableHead className="text-right">Akcje</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredSessions.map((session) => (
              <TableRow key={session.id}>
                <TableCell className="font-medium whitespace-nowrap">
                  {format(new Date(session.session_date), "dd.MM.yyyy", { locale: pl })}
                  <br />
                  <span className="text-muted-foreground text-sm">
                    {format(new Date(session.session_date), "HH:mm")}
                  </span>
                </TableCell>
                <TableCell>
                  <div>
                    <div className="font-medium">{session.clients?.full_name}</div>
                    {session.clients?.phone && (
                      <div className="text-sm text-muted-foreground">{session.clients.phone}</div>
                    )}
                  </div>
                </TableCell>
                <TableCell>{session.service_type}</TableCell>
                <TableCell>{session.duration_hours}h</TableCell>
                <TableCell>{getStatusBadge(session.status)}</TableCell>
                <TableCell className="font-medium">
                  {session.price != null ? `${session.price}€` : "-"}
                </TableCell>
                <TableCell className="max-w-[200px] truncate">
                  {session.notes || "-"}
                </TableCell>
                <TableCell className="text-right">
                  <div className="flex gap-2 justify-end">
                    <Button variant="outline" size="sm" onClick={() => onEdit(session.id)}>
                      <Edit className="h-4 w-4" />
                    </Button>
                    <Button variant="destructive" size="sm" onClick={() => onDelete(session.id)}>
                      Usuń
                    </Button>
                  </div>
                </TableCell>
              </TableRow>
            ))}
            {filteredSessions.length === 0 && (
              <TableRow>
                <TableCell colSpan={8} className="text-center py-8 text-muted-foreground">
                  Brak sesji do wyświetlenia
                </TableCell>
              </TableRow>
            )}
          </TableBody>
          {filteredSessions.length > 0 && (
            <TableFooter>
              <TableRow>
                <TableCell colSpan={3} className="font-heading">Podsumowanie</TableCell>
                <TableCell className="font-heading">{totalHours}h</TableCell>
                <TableCell></TableCell>
                <TableCell className="font-heading text-lg">{totalPrice}€</TableCell>
                <TableCell colSpan={2}></TableCell>
              </TableRow>
            </TableFooter>
          )}
        </Table>
      </Card>
    </div>
  );
};

export default SessionsTab;
