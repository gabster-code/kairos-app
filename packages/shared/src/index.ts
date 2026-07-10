export type SignalMode = "breakout" | "pullback";

export type RegimeState = "risk_on" | "risk_off";

export interface KairosAlert {
  sys: "kairos";
  evt: "entry" | "exit";
  ticker: string;
  mode?: SignalMode;
  price: number;
  stop?: number;
  atr?: number;
  qty?: number;
  riskPct?: number;
  regime?: RegimeState;
  reason?: string;
}

export interface ThesisLayer {
  id: string;
  name: string;
  description: string;
  tickers: string[];
  order: number;
}

export interface Signal {
  id: string;
  ticker: string;
  mode: SignalMode;
  entryPrice: number;
  stopPrice: number;
  targetPrice?: number;
  riskPct: number;
  regime: RegimeState;
  timestamp: string;
  newsConfidence?: number;
}

export interface TrackRecordEntry {
  signalId: string;
  ticker: string;
  entryPrice: number;
  exitPrice?: number;
  pnl?: number;
  pnlPct?: number;
  entryDate: string;
  exitDate?: string;
  status: "open" | "closed" | "stopped";
}
