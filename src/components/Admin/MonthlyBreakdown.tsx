import { useMemo, useState } from "react";
import { Card } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableFooter, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { BarChart3, ChevronDown, ChevronUp } from "lucide-react";
import { format, parseISO } from "date-fns";
import { pl } from "date-fns/locale";

interface Session {
  id: string;
  session_date: string;
  duration_hours: number;
  service_type: string;
  status: string;
  price: number | null;
}

interface Voucher {
  id: string;
  amount: number;
  status: string;
  created_at: string;
}

interface MonthlyBreakdownProps {
  sessions: Session[];
  vouchers: Voucher[];
  monthlyRent?: number;
}

interface MonthData {
  key: string;
  label: string;
  sessionRevenue: number;
  voucherRevenue: number;
  totalRevenue: number;
  costs: number;
  profit: number;
  sessionCount: number;
  hours: number;
}

const MonthlyBreakdown = ({ sessions, vouchers, monthlyRent = 200 }: MonthlyBreakdownProps) => {
  const [expanded, setExpanded] = useState(true);

  const months = useMemo(() => {
    const monthMap: Record<string, MonthData> = {};

    // Process sessions
    sessions
      .filter((s) => s.status !== "cancelled")
      .forEach((s) => {
        const date = new Date(s.session_date);
        const key = format(date, "yyyy-MM");
        const label = format(date, "LLLL yyyy", { locale: pl });

        if (!monthMap[key]) {
          monthMap[key] = {
            key,
            label: label.charAt(0).toUpperCase() + label.slice(1),
            sessionRevenue: 0,
            voucherRevenue: 0,
            totalRevenue: 0,
            costs: monthlyRent,
            profit: 0,
            sessionCount: 0,
            hours: 0,
          };
        }

        monthMap[key].sessionCount++;
        monthMap[key].hours += Number(s.duration_hours);
        if (s.price != null) {
          monthMap[key].sessionRevenue += Number(s.price);
        }
      });

    // Process vouchers
    vouchers
      .filter((v) => v.status === "paid" || v.status === "redeemed")
      .forEach((v) => {
        const date = new Date(v.created_at);
        const key = format(date, "yyyy-MM");
        const label = format(date, "LLLL yyyy", { locale: pl });

        if (!monthMap[key]) {
          monthMap[key] = {
            key,
            label: label.charAt(0).toUpperCase() + label.slice(1),
            sessionRevenue: 0,
            voucherRevenue: 0,
            totalRevenue: 0,
            costs: monthlyRent,
            profit: 0,
            sessionCount: 0,
            hours: 0,
          };
        }

        monthMap[key].voucherRevenue += Number(v.amount);
      });

    // Calculate totals
    Object.values(monthMap).forEach((m) => {
      m.totalRevenue = m.sessionRevenue + m.voucherRevenue;
      m.profit = m.totalRevenue - m.costs;
    });

    return Object.values(monthMap).sort((a, b) => b.key.localeCompare(a.key));
  }, [sessions, vouchers, monthlyRent]);

  const totals = useMemo(() => {
    return months.reduce(
      (acc, m) => ({
        sessionRevenue: acc.sessionRevenue + m.sessionRevenue,
        voucherRevenue: acc.voucherRevenue + m.voucherRevenue,
        totalRevenue: acc.totalRevenue + m.totalRevenue,
        costs: acc.costs + m.costs,
        profit: acc.profit + m.profit,
        sessionCount: acc.sessionCount + m.sessionCount,
        hours: acc.hours + m.hours,
      }),
      { sessionRevenue: 0, voucherRevenue: 0, totalRevenue: 0, costs: 0, profit: 0, sessionCount: 0, hours: 0 }
    );
  }, [months]);

  if (months.length === 0) return null;

  return (
    <Card className="p-4">
      <button
        onClick={() => setExpanded(!expanded)}
        className="flex items-center gap-2 w-full text-left mb-2"
      >
        <BarChart3 className="h-5 w-5 text-primary" />
        <h3 className="font-heading text-lg flex-1">Przychody miesięczne</h3>
        {expanded ? <ChevronUp className="h-4 w-4 text-muted-foreground" /> : <ChevronDown className="h-4 w-4 text-muted-foreground" />}
      </button>

      {expanded && (
        <div className="overflow-x-auto -mx-4 px-4">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Miesiąc</TableHead>
                <TableHead className="text-right">Sesje</TableHead>
                <TableHead className="text-right">Godz.</TableHead>
                <TableHead className="text-right">Sesje €</TableHead>
                <TableHead className="text-right">Vouchery €</TableHead>
                <TableHead className="text-right">Przychód</TableHead>
                <TableHead className="text-right">Koszty</TableHead>
                <TableHead className="text-right">Zysk/Strata</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {months.map((m) => (
                <TableRow key={m.key}>
                  <TableCell className="font-medium whitespace-nowrap">{m.label}</TableCell>
                  <TableCell className="text-right">{m.sessionCount}</TableCell>
                  <TableCell className="text-right">{m.hours}h</TableCell>
                  <TableCell className="text-right">{m.sessionRevenue}€</TableCell>
                  <TableCell className="text-right">{m.voucherRevenue > 0 ? `${m.voucherRevenue}€` : "–"}</TableCell>
                  <TableCell className="text-right font-medium">{m.totalRevenue}€</TableCell>
                  <TableCell className="text-right text-red-400">-{m.costs}€</TableCell>
                  <TableCell className={`text-right font-bold ${m.profit >= 0 ? "text-green-400" : "text-red-400"}`}>
                    {m.profit >= 0 ? "+" : ""}{m.profit}€
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
            <TableFooter>
              <TableRow>
                <TableCell className="font-bold">Suma</TableCell>
                <TableCell className="text-right font-bold">{totals.sessionCount}</TableCell>
                <TableCell className="text-right font-bold">{totals.hours}h</TableCell>
                <TableCell className="text-right font-bold">{totals.sessionRevenue}€</TableCell>
                <TableCell className="text-right font-bold">{totals.voucherRevenue > 0 ? `${totals.voucherRevenue}€` : "–"}</TableCell>
                <TableCell className="text-right font-bold">{totals.totalRevenue}€</TableCell>
                <TableCell className="text-right font-bold text-red-400">-{totals.costs}€</TableCell>
                <TableCell className={`text-right font-bold ${totals.profit >= 0 ? "text-green-400" : "text-red-400"}`}>
                  {totals.profit >= 0 ? "+" : ""}{totals.profit}€
                </TableCell>
              </TableRow>
            </TableFooter>
          </Table>
        </div>
      )}
    </Card>
  );
};

export default MonthlyBreakdown;
