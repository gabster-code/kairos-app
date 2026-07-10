import type { Metadata } from "next";
import {
  Badge,
  Card,
  CardHeader,
  CardTitle,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui";

export const metadata: Metadata = {
  title: "Track Record — Kairos",
  description:
    "Public, timestamped record of every Kairos trading signal. Verify win rate, expectancy, and benchmark comparison from day one.",
  openGraph: {
    title: "Kairos Track Record",
    description: "Every signal, wins and losses, published from day one.",
  },
};

interface Signal {
  id: string;
  ticker: string;
  mode: string;
  entry_price: number;
  stop_price: number;
  target_price: number | null;
  risk_pct: number;
  regime: string;
  status: string;
  exit_price: number | null;
  pnl: number | null;
  pnl_pct: number | null;
  exit_date: string | null;
  exit_reason: string | null;
  created_at: string;
}

interface Stats {
  total: number;
  closed: number;
  open: number;
  wins: number;
  losses: number;
  win_rate: number;
  avg_pnl_pct: number;
}

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";

async function fetchSignals(): Promise<Signal[]> {
  try {
    const res = await fetch(`${API_URL}/api/v1/signals?limit=100`, {
      next: { revalidate: 300 },
    });
    if (!res.ok) return [];
    return res.json();
  } catch {
    return [];
  }
}

async function fetchStats(): Promise<Stats> {
  try {
    const res = await fetch(`${API_URL}/api/v1/signals/stats`, {
      next: { revalidate: 300 },
    });
    if (!res.ok)
      return {
        total: 0,
        closed: 0,
        open: 0,
        wins: 0,
        losses: 0,
        win_rate: 0,
        avg_pnl_pct: 0,
      };
    return res.json();
  } catch {
    return {
      total: 0,
      closed: 0,
      open: 0,
      wins: 0,
      losses: 0,
      win_rate: 0,
      avg_pnl_pct: 0,
    };
  }
}

function formatDate(iso: string | null): string {
  if (!iso) return "—";
  return new Date(iso).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

function statusVariant(
  status: string
): "signal" | "pos" | "neg" | "dim" {
  switch (status) {
    case "open":
      return "signal";
    case "closed":
      return "pos";
    case "stopped":
      return "neg";
    default:
      return "dim";
  }
}

export default async function TrackRecordPage() {
  const [signals, stats] = await Promise.all([fetchSignals(), fetchStats()]);

  return (
    <main className="flex-1 max-w-6xl mx-auto w-full px-6 py-12">
      <header className="mb-8">
        <h1 className="text-3xl font-display font-bold text-ink mb-2">
          Track Record
        </h1>
        <p className="text-ink-dim font-body">
          Every signal, wins and losses, published from day one. This record is
          append-only and publicly verifiable.
        </p>
      </header>

      <section className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        <Card>
          <CardHeader>
            <CardTitle>Total Signals</CardTitle>
          </CardHeader>
          <span className="text-2xl font-display font-bold font-mono text-ink">
            {stats.total}
          </span>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Win Rate</CardTitle>
          </CardHeader>
          <span className="text-2xl font-display font-bold font-mono text-signal">
            {stats.win_rate}%
          </span>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Wins / Losses</CardTitle>
          </CardHeader>
          <div className="flex gap-2 font-mono text-lg">
            <span className="text-pos">{stats.wins}W</span>
            <span className="text-ink-dim">/</span>
            <span className="text-neg">{stats.losses}L</span>
          </div>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Avg P&amp;L</CardTitle>
          </CardHeader>
          <span
            className={`text-2xl font-display font-bold font-mono ${
              stats.avg_pnl_pct >= 0 ? "text-pos" : "text-neg"
            }`}
          >
            {stats.avg_pnl_pct >= 0 ? "+" : ""}
            {stats.avg_pnl_pct}%
          </span>
        </Card>
      </section>

      {signals.length === 0 ? (
        <Card padding="lg">
          <div className="text-center py-12">
            <p className="text-ink-dim font-mono text-sm">
              No signals published yet. The track record begins when the first
              signal fires.
            </p>
          </div>
        </Card>
      ) : (
        <Card padding="none">
          <Table>
            <TableHead>
              <TableRow>
                <TableHeader>Date</TableHeader>
                <TableHeader>Ticker</TableHeader>
                <TableHeader>Mode</TableHeader>
                <TableHeader>Entry</TableHeader>
                <TableHeader>Stop</TableHeader>
                <TableHeader>Regime</TableHeader>
                <TableHeader>Status</TableHeader>
                <TableHeader>P&amp;L</TableHeader>
              </TableRow>
            </TableHead>
            <TableBody>
              {signals.map((s) => (
                <TableRow key={s.id}>
                  <TableCell className="font-mono text-xs">
                    {formatDate(s.created_at)}
                  </TableCell>
                  <TableCell className="font-mono font-bold">
                    {s.ticker}
                  </TableCell>
                  <TableCell>
                    <Badge
                      variant={s.mode === "breakout" ? "signal" : "pos"}
                    >
                      {s.mode}
                    </Badge>
                  </TableCell>
                  <TableCell className="font-mono">
                    ${s.entry_price.toFixed(2)}
                  </TableCell>
                  <TableCell className="font-mono text-ink-dim">
                    ${s.stop_price.toFixed(2)}
                  </TableCell>
                  <TableCell>
                    <Badge
                      variant={s.regime === "risk_on" ? "pos" : "neg"}
                    >
                      {s.regime === "risk_on" ? "ON" : "OFF"}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <Badge variant={statusVariant(s.status)}>
                      {s.status}
                    </Badge>
                  </TableCell>
                  <TableCell
                    className={`font-mono font-bold ${
                      s.pnl_pct !== null
                        ? s.pnl_pct >= 0
                          ? "text-pos"
                          : "text-neg"
                        : "text-ink-dim"
                    }`}
                  >
                    {s.pnl_pct !== null
                      ? `${s.pnl_pct >= 0 ? "+" : ""}${s.pnl_pct.toFixed(1)}%`
                      : "—"}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </Card>
      )}
    </main>
  );
}
