# 02 — PRD: Kairos (working name)

**One-liner:** A thesis-driven trading research terminal. It ingests the news, scores it against a structured macro thesis (v1: the AI-buildout thesis from *Situational Awareness*), finds direct and indirect movers across the supply chain, and pairs that intelligence with a backtested technical layer so a swing trader can plan, size, and time trades — with a public, verifiable track record.

**Name note:** "Kairos" (Greek: the opportune moment) is a placeholder pending trademark search. Do not ship copy using "Situational Awareness" — it is the essay/fund's identity and a legal risk.

---

## Assumptions made pending founder interview
*(flagged so they can be corrected — see interview questions at project handoff)*
- **A1:** Primary customer = serious retail / prosumer swing traders (not funds) at launch.
- **A2:** Asset scope v1 = US-listed stocks and ETFs only. No options, no crypto spot (crypto miners as equities are in-scope).
- **A3:** Delivery = research + alerts + TradingView companion script. **No auto-execution in v1** (compliance posture, Doc 04 §5).
- **A4:** Horizon = swing/position (days–months). EOD + 15-min-delayed data is acceptable.
- **A5:** Solo/small-team build, bootstrap budget (<$1k/mo burn pre-revenue).

## Problem statement
Thesis-driven traders (AI buildout, GLP-1, defense, etc.) drown in unstructured news and can't systematically (a) connect headlines to second- and third-order tickers, (b) know when their thesis is confirmed, stressed, or crowded, or (c) convert conviction into timed, sized, risk-managed trades. Existing tools split the job: news terminals have no thesis structure or technicals; charting platforms (TradingView) have technicals but no fundamental/news intelligence; "AI stock pickers" are black boxes with no verifiable track record. The cost of not solving it: traders either miss the rotation (long chips in 2026 while the thesis's own author was short them) or trade the right idea with no risk framework and give back the edge.

## Goals
1. **G1 — Daily decision-readiness:** a user reads the Daily Brief in <5 minutes and knows the thesis health, the marginal bottleneck layer, and today's 0–3 actionable setups. Target: 60% of WAU open the brief ≥4 days/week by day 60.
2. **G2 — Indirect discovery:** surface ≥3 credible 2nd/3rd-order movers per week that a user "wouldn't have found" (measured by save/watchlist rate ≥25% on radar items).
3. **G3 — Verifiable signal quality:** every published signal is timestamped pre-outcome into a public, immutable log; monthly report card published win rate, expectancy, and benchmark comparison from day 1 of paper trading.
4. **G4 — Revenue:** 200 paying subscribers within 90 days of paid launch (≈$10–20k MRR at Doc 04 pricing), contingent on the paper track record clearing the Doc 05 gates.
5. **G5 — Generalization:** the thesis is data, not code — a second thesis template (Doc 06) ships without engine changes by end of Phase 2.

## Non-goals (v1)
- **Auto-execution / broker integration.** Changes the regulatory and trust posture entirely; revisit post-track-record (P2).
- **Day-trading / real-time tick data.** Wrong horizon for the thesis; 10x the data cost for negative edge at our latency.
- **Options strategies.** High-value later; adds pricing/greeks complexity that would delay v1 by months.
- **Guaranteed-profit or performance-promising claims.** Never a goal, in any version. Marketing language is constrained by Doc 04 §5.
- **Portfolio management / personalized advice.** We publish impersonal research and signals; we do not advise individuals (compliance line, Doc 04 §5).
- **Social/community features.** Distribution happens in existing communities; building our own is premature.

## Personas
- **P1 "Thesis Trader" (primary):** 28–55, $25k–$500k account, swing trades around a macro view, uses TradingView daily, reads 3–5 newsletters, has been burned by unstructured conviction. Wants: filtered signal, honest stats, indirect ideas.
- **P2 "Prop/Semi-pro":** trades size, wants webhook alerts into their own stack, cares about expectancy math and data export.
- **P3 "Analyst at a small fund":** uses it as an idea/monitoring layer; needs sourcing, audit trail, CSV/API. (Served properly in Phase 3.)

## User stories (priority order)
1. As a thesis trader, I want a daily brief that scores overnight news against the thesis so that I know in 5 minutes whether today changes anything.
2. As a thesis trader, I want a radar of direct and indirect tickers ranked by thesis-linkage and momentum so that I find the 2nd/3rd-order plays before they're consensus.
3. As a thesis trader, I want each signal to come with entry, stop, target, and size-per-risk so that conviction converts to a plan I can actually execute.
4. As a prop trader, I want signals as TradingView alerts/webhooks so that they land in my existing workflow.
5. As a skeptical prospect, I want a public, timestamped record of every past signal (wins and losses) so that I can verify claims before paying.
6. As a thesis trader, I want a thesis-health score with falsification tracking so that I reduce exposure when the thesis is stressed or crowded, not after.
7. As a user with a different macro view, I want to load a different thesis template (e.g., GLP-1, defense) so that the same engine serves my sector.
8. As any user, when data is delayed or a source fails, I want the UI to say so explicitly so that I never act on silently stale data. *(edge case)*
9. As a new user with an empty watchlist, I want the radar pre-populated from the thesis layer map so that day one is not a blank screen. *(empty state)*

## Requirements

### P0 — Must have (v1 cannot ship without)
| ID | Requirement | Acceptance criteria |
|---|---|---|
| F1 | **News ingestion & thesis scoring pipeline** (RSS/EDGAR/API sources → dedupe → entity extraction → layer classification → event-type tagging per Doc 01 §5 → relevance/direction/confidence scores) | Given 500+ raw items/day, pipeline outputs ≤30 scored items with layer, order (1st/2nd/3rd), event type, direction, confidence; dedupe rate ≥90% on syndicated stories; every item links to source; hallucinated tickers = release blocker (validation against listed-symbol table). |
| F2 | **Daily Brief** (LLM-composed, human-readable, ≤600 words) | Published by 8:00 am ET each trading day; contains thesis-health delta, top 3 developments with layer tags, crowding note, and 0–3 setups; every factual claim carries a source link; if pipeline fails, brief states "degraded" rather than silently omitting. |
| F3 | **Movers Radar** (ranked table of thesis-linked tickers) | Filterable by layer and order; each row: composite score (thesis-linkage × catalyst recency × technical posture), 1D/5D change, sparkline; scores recompute nightly; a documented methodology page exists. |
| F4 | **Signal engine + trade planner** (regime filter + technical setups on the thesis basket) | Signals only fire when regime = risk-on (per Pine spec); each signal includes entry, ATR stop, target, R-multiple, and $-risk sizing given user's account size input; signals are written to the immutable log (F6) at creation time. |
| F5 | **TradingView companion** (invite-only Pine v6 strategy + alert-webhook JSON spec) | Script compiles on Pine v6; alerts POST valid JSON to user webhook; strategy backtest reproducible by any user on TradingView with documented settings; script text = `kairos-strategy.pine`. |
| F6 | **Public track record page** | Every signal timestamped (server time + content hash) at publication; closed trades show outcome, R, and running expectancy vs SMH & SPY benchmarks; no retroactive edits (edits append, never overwrite). |
| F7 | **Auth + billing + tiers** | Stripe subscriptions; free tier = delayed brief (24h) + track record; paid tiers per Doc 04. |
| F8 | **Compliance surface** | Disclaimers on every signal and page footer ("research/education, not investment advice"); no performance promises anywhere in product or marketing copy; risk disclosure on onboarding. |

### P1 — Should have (fast follows)
- Backtest explorer UI (walk-forward results, per Doc 05 protocol) — the Pine script + a published report covers v1.
- Crowding dashboard (layer valuation z-scores, flows, short interest).
- 13F tracker for thesis-aligned funds (45-day-lag caveat rendered on every view).
- Email/Telegram delivery of brief + signals.
- Watchlists, per-user alert thresholds.

### P2 — Future (design for, don't build)
- Thesis Engine self-serve: user-defined theses via the Doc 06 ontology (schema must be thesis-agnostic from day 1 — this is the architectural insurance).
- Options overlay (defined-risk structures on signals).
- Broker paper-trading API integration (Alpaca) → later, gated live execution.
- Team/fund seats, API access, white-label.

## Success metrics
**Leading (weeks):** brief open rate ≥60% of WAU 4+ days/wk; radar item save rate ≥25%; signal→plan click-through ≥40%; free→paid conversion ≥4% after track-record page exists.
**Lagging (months):** 90-day paper track record clears Doc 05 gates (published either way); churn <6%/mo; MRR per G4; at least one non-AI thesis template live (G5).
**Counter-metrics (watch for harm):** users sizing above suggested risk (add friction), complaint rate about stale data, any user interpreting output as personalized advice (copy audit trigger).

## Open questions
- **[Founder]** A1–A5 assumptions above — confirmed or corrected? (Interview at handoff.)
- **[Legal — blocking before *paid* launch]** Jurisdiction-specific review of signals-as-publication posture (Doc 04 §5); company formation; terms of service.
- **[Data — blocking F1]** Final source list vs budget: Polygon tier, Finnhub, EDGAR, GDELT mix (Doc 03 §3).
- **[Design — non-blocking]** Mobile app vs responsive web for v1 (v1 = responsive web).
- **[Quant — blocking F4 go-live]** Walk-forward results must clear Doc 05 gates before signals are sold (paper period can run while product is free).

## Timeline / phasing
- **Phase 0 (wk 1–4):** pipeline (F1), brief (F2), static thesis basket, Pine v0 (F5). Ship free.
- **Phase 1 (wk 5–10):** radar (F3), signal engine + planner (F4), track record page (F6). Begin 90-day public paper period. Still free.
- **Phase 2 (wk 11–16):** billing (F7), compliance hardening (F8), P1 fast-follows as capacity allows. Paid launch **only if** Doc 05 gates pass; otherwise iterate in public.
- Hard dependency chain: F1 → F2/F3 → F4 → F6 → paid launch. The track record is the launch gate, not the calendar.
