import { useMemo } from "react";
import { Card } from "@/components/ui/card";
import { 
  Users, 
  TrendingUp, 
  TrendingDown,
  Clock, 
  Music, 
  Euro,
  CalendarCheck,
  Mic2,
  Home,
  ArrowUpRight,
  ArrowDownRight
} from "lucide-react";
import { format, startOfMonth, endOfMonth, isWithinInterval, addDays } from "date-fns";
import { pl } from "date-fns/locale";

interface Session {
  id: string;
  session_date: string;
  duration_hours: number;
  service_type: string;
  status: string;
  price: number | null;
  clients: {
    full_name: string;
  } | null;
}

interface Payment {
  id: string;
  amount: number;
  status: string;
  payment_date: string | null;
  created_at: string | null;
}

interface Client {
  id: string;
  full_name: string;
  created_at: string | null;
}

interface Voucher {
  id: string;
  amount: number;
  status: string;
  created_at: string;
}

interface AdminStatsProps {
  sessions: Session[];
  payments: Payment[];
  clients: Client[];
  vouchers: Voucher[];
}

const AdminStats = ({ sessions, payments, clients, vouchers }: AdminStatsProps) => {
  const stats = useMemo(() => {
    const now = new Date();
    const monthStart = startOfMonth(now);
    const monthEnd = endOfMonth(now);
    const next7Days = addDays(now, 7);

    // Sesje w tym miesiącu
    const sessionsThisMonth = sessions.filter((s) => {
      const date = new Date(s.session_date);
      return isWithinInterval(date, { start: monthStart, end: monthEnd });
    });

    // Nadchodzące sesje (następne 7 dni)
    const upcomingSessions = sessions
      .filter((s) => {
        const date = new Date(s.session_date);
        return date >= now && date <= next7Days && s.status !== "cancelled";
      })
      .sort((a, b) => new Date(a.session_date).getTime() - new Date(b.session_date).getTime())
      .slice(0, 5);

    // Przychody z sesji w tym miesiącu (z kolumny price)
    const sessionRevenueThisMonth = sessionsThisMonth
      .filter((s) => s.status !== "cancelled" && s.price != null)
      .reduce((sum, s) => sum + Number(s.price), 0);

    // Przychody z płatności w tym miesiącu (opłacone)
    const paymentRevenueThisMonth = payments
      .filter((p) => {
        if (p.status !== "paid") return false;
        const date = p.payment_date ? new Date(p.payment_date) : null;
        return date && isWithinInterval(date, { start: monthStart, end: monthEnd });
      })
      .reduce((sum, p) => sum + Number(p.amount), 0);

    // Przychody z voucherów w tym miesiącu
    const voucherRevenueThisMonth = vouchers
      .filter((v) => {
        if (v.status !== "paid" && v.status !== "redeemed") return false;
        const date = new Date(v.created_at);
        return isWithinInterval(date, { start: monthStart, end: monthEnd });
      })
      .reduce((sum, v) => sum + Number(v.amount), 0);

    // Łączne godziny w tym miesiącu
    const hoursThisMonth = sessionsThisMonth
      .filter((s) => s.status !== "cancelled")
      .reduce((sum, s) => sum + Number(s.duration_hours), 0);

    // Najpopularniejsze usługi
    const serviceCount: Record<string, number> = {};
    sessions.forEach((s) => {
      if (s.service_type) {
        serviceCount[s.service_type] = (serviceCount[s.service_type] || 0) + 1;
      }
    });
    const topServices = Object.entries(serviceCount)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 3);

    // Aktywne vouchery
    const activeVouchers = vouchers.filter((v) => v.status === "paid").length;

    // Łączny przychód z sesji (wszystkie)
    const totalSessionRevenue = sessions
      .filter((s) => s.status !== "cancelled" && s.price != null)
      .reduce((sum, s) => sum + Number(s.price), 0);

    // Łączny przychód z voucherów (wszystkie)
    const totalVoucherRevenue = vouchers
      .filter((v) => v.status === "paid" || v.status === "redeemed")
      .reduce((sum, v) => sum + Number(v.amount), 0);

    // Koszty stałe
    const monthlyRent = 200;

    // Zysk/strata miesiąc
    const totalRevenueThisMonth = sessionRevenueThisMonth + voucherRevenueThisMonth;
    const profitThisMonth = totalRevenueThisMonth - monthlyRent;

    // Ile miesięcy działalności (od pierwszej sesji)
    const allDates = sessions.map((s) => new Date(s.session_date).getTime());
    const firstSessionDate = allDates.length > 0 ? new Date(Math.min(...allDates)) : now;
    const monthsActive = Math.max(1, Math.ceil(
      (now.getTime() - firstSessionDate.getTime()) / (1000 * 60 * 60 * 24 * 30)
    ));

    const totalRevenue = totalSessionRevenue + totalVoucherRevenue;
    const totalCosts = monthlyRent * monthsActive;
    const totalProfit = totalRevenue - totalCosts;

    return {
      totalClients: clients.length,
      sessionsThisMonth: sessionsThisMonth.length,
      hoursThisMonth,
      sessionRevenueThisMonth,
      voucherRevenueThisMonth,
      totalRevenueThisMonth,
      totalSessionRevenue,
      totalRevenue,
      profitThisMonth,
      monthlyRent,
      totalCosts,
      totalProfit,
      monthsActive,
      upcomingSessions,
      topServices,
      activeVouchers,
    };
  }, [sessions, payments, clients, vouchers]);

  return (
    <div className="space-y-6 mb-8">
      {/* Main Stats Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Card className="p-4 bg-gradient-to-br from-primary/10 to-primary/5 border-primary/20">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-primary/20 rounded-lg">
              <Euro className="h-5 w-5 text-primary" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Przychód (miesiąc)</p>
              <p className="text-2xl font-display">{stats.totalRevenueThisMonth}€</p>
            </div>
          </div>
        </Card>

        <Card className="p-4 bg-gradient-to-br from-accent/10 to-accent/5 border-accent/20">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-accent/20 rounded-lg">
              <Mic2 className="h-5 w-5 text-accent-foreground" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Sesje (miesiąc)</p>
              <p className="text-2xl font-display">{stats.sessionsThisMonth}</p>
            </div>
          </div>
        </Card>

        <Card className="p-4 bg-gradient-to-br from-secondary/30 to-secondary/10 border-secondary/30">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-secondary rounded-lg">
              <Clock className="h-5 w-5 text-secondary-foreground" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Godzin (miesiąc)</p>
              <p className="text-2xl font-display">{stats.hoursThisMonth}h</p>
            </div>
          </div>
        </Card>

        <Card className="p-4 bg-gradient-to-br from-muted to-muted/50 border-border">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-foreground/10 rounded-lg">
              <Users className="h-5 w-5 text-foreground" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Klientów</p>
              <p className="text-2xl font-display">{stats.totalClients}</p>
            </div>
          </div>
        </Card>
      </div>

      {/* Profitability Card */}
      <Card className={`p-4 ${stats.profitThisMonth >= 0 ? 'bg-gradient-to-br from-green-900/20 to-green-900/5 border-green-700/30' : 'bg-gradient-to-br from-red-900/20 to-red-900/5 border-red-700/30'}`}>
        <div className="flex items-center gap-2 mb-3">
          {stats.profitThisMonth >= 0 ? (
            <TrendingUp className="h-5 w-5 text-green-400" />
          ) : (
            <TrendingDown className="h-5 w-5 text-red-400" />
          )}
          <h3 className="font-heading text-lg">Rentowność studia</h3>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div>
            <p className="text-xs text-muted-foreground">Przychód (miesiąc)</p>
            <p className="text-lg font-display">{stats.totalRevenueThisMonth}€</p>
          </div>
          <div>
            <p className="text-xs text-muted-foreground flex items-center gap-1"><Home className="h-3 w-3" />Czynsz</p>
            <p className="text-lg font-display text-red-400">-{stats.monthlyRent}€</p>
          </div>
          <div>
            <p className="text-xs text-muted-foreground">Zysk/Strata (miesiąc)</p>
            <p className={`text-xl font-display font-bold ${stats.profitThisMonth >= 0 ? 'text-green-400' : 'text-red-400'}`}>
              {stats.profitThisMonth >= 0 ? '+' : ''}{stats.profitThisMonth}€
            </p>
          </div>
          <div>
            <p className="text-xs text-muted-foreground">Bilans całkowity ({stats.monthsActive} mies.)</p>
            <p className={`text-xl font-display font-bold ${stats.totalProfit >= 0 ? 'text-green-400' : 'text-red-400'}`}>
              {stats.totalProfit >= 0 ? '+' : ''}{stats.totalProfit}€
            </p>
            <p className="text-xs text-muted-foreground">Przychód: {stats.totalRevenue}€ | Koszty: {stats.totalCosts}€</p>
          </div>
        </div>
      </Card>

      {/* Secondary Stats */}
      <div className="grid md:grid-cols-3 gap-4">
        {/* Upcoming Sessions */}
        <Card className="p-4 md:col-span-2">
          <div className="flex items-center gap-2 mb-4">
            <CalendarCheck className="h-5 w-5 text-primary" />
            <h3 className="font-heading text-lg">Nadchodzące sesje</h3>
          </div>
          {stats.upcomingSessions.length > 0 ? (
            <div className="space-y-3">
              {stats.upcomingSessions.map((session) => (
                <div
                  key={session.id}
                  className="flex items-center justify-between py-2 border-b border-border/50 last:border-0"
                >
                  <div className="flex items-center gap-3">
                    <div className="text-center min-w-[50px]">
                      <div className="text-lg font-display leading-none">
                        {format(new Date(session.session_date), "dd")}
                      </div>
                      <div className="text-xs text-muted-foreground uppercase">
                        {format(new Date(session.session_date), "MMM", { locale: pl })}
                      </div>
                    </div>
                    <div>
                      <p className="font-medium">{session.clients?.full_name}</p>
                      <p className="text-sm text-muted-foreground">
                        {format(new Date(session.session_date), "HH:mm")} • {session.service_type} • {session.duration_hours}h
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-muted-foreground text-sm">Brak sesji w najbliższych 7 dniach</p>
          )}
        </Card>

        {/* Quick Stats */}
        <Card className="p-4">
          <div className="flex items-center gap-2 mb-4">
            <TrendingUp className="h-5 w-5 text-primary" />
            <h3 className="font-heading text-lg">Podsumowanie</h3>
          </div>
          <div className="space-y-4">
            {/* Top Services */}
            <div>
              <p className="text-sm text-muted-foreground mb-2">Popularne usługi</p>
              <div className="space-y-2">
                {stats.topServices.length > 0 ? (
                  stats.topServices.map(([service, count]) => (
                    <div key={service} className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Music className="h-4 w-4 text-muted-foreground" />
                        <span className="text-sm">{service}</span>
                      </div>
                      <span className="text-sm font-medium">{count}x</span>
                    </div>
                  ))
                ) : (
                  <p className="text-sm text-muted-foreground">Brak danych</p>
                )}
              </div>
            </div>

            {/* Active Vouchers */}
            <div className="pt-3 border-t border-border/50">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="text-sm text-muted-foreground">Aktywne vouchery</span>
                </div>
                <span className="text-lg font-display">{stats.activeVouchers}</span>
              </div>
            </div>

            {/* Voucher Revenue */}
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">Vouchery (miesiąc)</span>
              <span className="text-lg font-display">{stats.voucherRevenueThisMonth}€</span>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default AdminStats;
