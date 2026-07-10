import { Badge, Button, Card, CardHeader, CardTitle } from "@/components/ui";

export default function Home() {
  return (
    <main className="flex-1 max-w-6xl mx-auto w-full px-6 py-12">
      <header className="mb-12">
        <h1 className="text-4xl font-display font-bold text-ink mb-2">
          Kairos
        </h1>
        <p className="text-ink-dim font-body">
          Thesis-driven trading research terminal
        </p>
      </header>

      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
        <Card>
          <CardHeader>
            <CardTitle>Thesis Health</CardTitle>
            <Badge variant="signal">LIVE</Badge>
          </CardHeader>
          <div className="space-y-3">
            <div className="flex items-baseline gap-2">
              <span className="text-3xl font-display font-bold text-signal">
                72
              </span>
              <span className="text-sm text-ink-dim font-mono">/100</span>
            </div>
            <div className="text-xs text-ink-dim font-mono">
              AI Buildout Thesis — Confirmed
            </div>
          </div>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Regime</CardTitle>
            <Badge variant="pos">RISK-ON</Badge>
          </CardHeader>
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-ink-dim font-mono">SMH/SPY</span>
              <span className="font-mono text-pos">above MA</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-ink-dim font-mono">SMH &gt; 200d</span>
              <span className="font-mono text-pos">yes</span>
            </div>
          </div>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Active Signals</CardTitle>
            <Badge variant="dim">3 / 6</Badge>
          </CardHeader>
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span className="font-mono">NVDA</span>
              <Badge variant="signal">breakout</Badge>
            </div>
            <div className="flex justify-between text-sm">
              <span className="font-mono">VRT</span>
              <Badge variant="pos">pullback</Badge>
            </div>
            <div className="flex justify-between text-sm">
              <span className="font-mono">CEG</span>
              <Badge variant="signal">breakout</Badge>
            </div>
          </div>
        </Card>
      </section>

      <section className="flex gap-3 mb-8">
        <Button variant="primary">View Daily Brief</Button>
        <Button variant="secondary">Open Radar</Button>
        <Button variant="ghost">Track Record</Button>
        <Button variant="danger" disabled>
          Risk-Off
        </Button>
      </section>
    </main>
  );
}
