# 03 — Technical Architecture

## 1. Shape of the system

Monolith-first. One deployable API + one worker process + one Postgres. Microservices are a Phase-3 problem.

```
                      ┌────────────────────────────────────────────┐
  Sources             │                INGEST WORKERS               │
  ────────            │  fetch → normalize → dedupe (minhash) →     │
  EDGAR full-text     │  entity extract → symbol-validate →         │──┐
  Company IR/RSS      │  LLM classify (layer/event/direction/conf)  │  │
  Polygon news API    └────────────────────────────────────────────┘  │
  Finnhub news/13F                                                    ▼
  GDELT (free)        ┌──────────────┐   ┌───────────────────────────────┐
  FRED (macro, free)  │  MARKET DATA │   │        POSTGRES (+ pgvector,   │
  Grid/PPA trackers   │  Polygon EOD │──▶│        TimescaleDB extension)  │
                      │  + delayed   │   │ articles, scores, prices,      │
                      └──────────────┘   │ signals, track_record (append- │
                                         │ only), theses (JSON templates) │
                                         └───────┬───────────────┬───────┘
                                                 ▼               ▼
                                    ┌────────────────┐  ┌─────────────────┐
                                    │ ANALYSIS JOBS  │  │  SIGNAL ENGINE  │
                                    │ nightly scores │  │ regime→setup→   │
                                    │ radar ranks    │  │ size→publish→   │
                                    │ daily brief    │  │ hash+timestamp  │
                                    └───────┬────────┘  └───────┬─────────┘
                                            ▼                   ▼
                              ┌──────────────────────────────────────────┐
                              │   API (FastAPI) + Web (Next.js)          │
                              │   brief · radar · signals · track record │
                              │   webhooks out ── TradingView alerts in  │
                              └──────────────────────────────────────────┘
```

## 2. Stack (chosen for one-to-two-person velocity)

| Concern | Choice | Why |
|---|---|---|
| Frontend | Next.js (App Router) + Tailwind, design tokens per Doc 08 | SSR for SEO on brief/track-record pages (they ARE the marketing) |
| API | FastAPI (Python) | Same language as quant/backtest code; typed; async |
| Workers/jobs | Celery or plain APScheduler on a worker dyno; upgrade to Temporal only if flows get gnarly | Boring, debuggable |
| DB | Postgres 16 + TimescaleDB (price series) + pgvector (article embeddings for dedupe/similarity) | One database, three superpowers |
| Cache/queue | Redis (Upstash) | Rate-limit buckets, job queue, hot brief cache |
| Backtesting | vectorbt (fast vectorized) for research; custom event-driven checker for signal replay parity | Two engines cross-validate each other (Doc 05 §4) |
| LLM | Claude API: Haiku-class for per-article classification (cheap, high volume); Sonnet-class for daily brief composition and radar rationales | Cost tiering; see §4 budget |
| Hosting | Vercel (web) + Fly.io/Railway (API+workers) + Neon or Supabase (Postgres) | ~$50–150/mo at MVP |
| Payments | Stripe | Standard |
| Observability | Sentry + a daily pipeline-health digest posted to admin | Silent pipeline failure = worst failure mode (PRD F2 criterion) |

## 3. Data sources & monthly cost (MVP → growth)

| Source | Purpose | MVP cost | Growth cost |
|---|---|---|---|
| Polygon.io | EOD + delayed intraday prices, splits, news | $29–79 | $199 (Advanced) |
| Finnhub | News, earnings calendar, basic fundamentals, 13F | $0 (free tier) | $50–150 |
| SEC EDGAR full-text | 8-K/10-Q/13F primary source | $0 | $0 |
| GDELT | Broad news firehose backup | $0 | $0 |
| FRED | Macro (rates, electricity, gas) | $0 | $0 |
| Company IR RSS + curated feeds | Primary announcements (PPAs, capex) | $0 | $0 |
| **Total data** | | **~$30–80/mo** | **~$250–400/mo** |

Deliberately excluded at MVP: real-time ticks (wrong horizon), Benzinga/Bloomberg-class news ($1k+/mo — revisit at revenue), alternative data (later differentiator).

## 4. The LLM pipeline (the actual "AI" in the product)

Five stages, each with a narrow contract and a validation step. **LLMs never touch prices or math** — they classify and compose; deterministic code computes.

1. **Dedupe (no LLM):** minhash/simhash on title+lede; embedding cosine >0.92 collapses syndicated copies. Target ≥90% collapse.
2. **Entity extraction & validation:** Haiku extracts companies/tickers → validated against the listed-symbol table. Unmatched entities go to a review queue; **a hallucinated ticker is a release-blocking bug** (PRD F1).
3. **Thesis scoring:** Haiku, with the thesis template (Doc 06 schema) in context, outputs JSON: `{layer, order, event_type, direction, persistence, confidence, one_line_rationale}`. Temperature 0; strict JSON schema; reject-and-retry on parse failure.
4. **Aggregation (no LLM):** deterministic roll-ups → per-ticker catalyst scores, per-layer heat, thesis-health sub-scores (Doc 01 §6 weights, versioned in config).
5. **Composition:** Sonnet writes the Daily Brief from *structured inputs only* (scored items + deltas), with instructions to cite item IDs, flag uncertainty, and never introduce facts not in inputs. A rules pass then checks: every claim has a source ID; banned phrases ("guaranteed", "can't lose", "sure thing") = hard fail.

**Token budget @ 500 articles/day:** classification ≈ 500 × ~1.5k in / 150 out ≈ 0.8M in + 0.08M out daily on Haiku-class ≈ **$1–3/day**. Brief + radar rationales on Sonnet-class ≈ **$1–2/day**. **LLM total ≈ $60–150/mo MVP.** (Order-of-magnitude; re-price against current API rates at build time.)

**Hallucination controls:** symbol whitelist (stage 2), claims-need-source rule (stage 5), human spot-check of 20 random classifications/week with logged accuracy — published in the monthly report card (Doc 05 §6).

## 5. Signal engine (deterministic, spec'd here, implemented in Pine + Python twins)

- **Regime filter (gate):** risk-on iff `SMH/SPY ratio > 50-day SMA of ratio` AND `SMH > its 200-day SMA`. No new longs when risk-off; open positions exit. (Simple by design — the regime's job is avoiding the DeepSeek-type drawdowns, not adding alpha.)
- **Universe:** thesis basket = top-N radar tickers per layer meeting liquidity floor (>$5M median daily dollar volume), rebalanced monthly by rule (no hindsight picks — Doc 05 §3 survivorship control).
- **Entry (two modes):** (a) 55-day Donchian breakout with volume confirmation; (b) pullback-in-trend: EMA20>EMA50, price tags EMA20–EMA50 zone, RSI(14) crosses back above 45.
- **Exit:** chandelier trail = highest(high, 22) − 3×ATR(22), ratcheting only upward; plus regime-off exit.
- **Sizing:** risk fixed % of equity per trade (default 0.75%); qty = risk$ / stop distance; max concurrent positions and per-layer exposure caps.
- **Event overlay (the AI × TA fusion):** news-engine confidence ≥ threshold on a ticker widens its eligibility window and can raise size tier one notch — never overrides the stop.
- Python engine and Pine script must produce matching trades on shared fixtures (golden-file test) — this is the "twins" contract.

## 6. TradingView integration — what's actually possible (honest constraints)

- **Pine cannot call external APIs or run models.** No LLM inside TradingView, full stop. Anyone selling "AI inside Pine" is selling packaging.
- **Realistic pattern A (v1): companion strategy + alerts.** We publish `kairos-strategy.pine` as an **invite-only script** (TradingView's supported paid-script mechanism → distribution channel, Doc 04 §3). Users run it on TradingView data; its alerts fire webhooks (JSON in the script) to their own endpoints or to our API for logging/notification.
- **Realistic pattern B (v1): our signals → user, out-of-band.** Web/app/email/Telegram deliver the AI-layer signals; user executes manually or via their own automation.
- **Realistic pattern C (Phase 2): Pine Seeds.** TradingView's GitHub-backed custom EOD data facility can publish our daily thesis-health and per-ticker scores as chartable series, so users can overlay "AI score" directly on charts. Access is gated/limited by TradingView — treat as an experiment, not a dependency.
- **Marketing language:** we sell a "TradingView-integrated system," not a "TradingView AI plugin" — the latter overpromises what the platform permits.

## 7. Infra cost summary

| Line | MVP (/mo) | Growth (/mo) |
|---|---|---|
| Hosting (web+api+workers+db+redis) | $50–150 | $300–800 |
| Market/news data | $30–80 | $250–400 |
| LLM API | $60–150 | $300–1,000 |
| Email/Telegram/Stripe/monitoring | $20–50 | $100–300 |
| **Total burn** | **~$160–430** | **~$950–2,500** |

One-time/periodic: incorporation + securities-attorney review (budget $3–8k, Doc 04 §5), design/domain (~$500).

## 8. Security & integrity
- Track-record table is **append-only** (no UPDATE grant to the app role); each signal row stores a SHA-256 of its content + server timestamp; monthly digest of hashes posted publicly (cheap tamper-evidence).
- Webhook payloads signed (HMAC); per-user secrets.
- API keys in secret manager; least-privilege DB roles; rate limits on all public endpoints.
- No storage of user brokerage credentials in v1 (there is no execution).

## 9. Build-order sanity (maps to PRD phasing)
Week 1–2: schema + ingest + dedupe + classify (F1). Week 3–4: brief composer + free site (F2). Week 5–7: radar scoring + UI (F3). Week 6–8 (parallel): Python signal engine + Pine twin + golden tests (F4/F5). Week 8–10: track-record page + hashing (F6). Week 11+: Stripe, tiers, hardening (F7/F8). Every week ends with the pipeline-health digest green.
