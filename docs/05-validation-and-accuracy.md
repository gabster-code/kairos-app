# 05 — Validation Protocol & Honest Accuracy Expectations

## 1. The direct answer to "how accurate can we make it, and can it make traders profitable?"

**No tool can guarantee trader profitability, and this one will never claim to.** Markets are adversarial and partly efficient; edges are small, decay, and are paid for in drawdowns. Anyone promising otherwise is lying or selling. What a well-built system *can* honestly deliver:

1. **Positive expectancy after costs on a defined setup class** — realistically a **52–58% directional hit rate** on filtered swing setups, with average winner > average loser via asymmetric exits. Edge lives in **expectancy (R × frequency)**, not hit rate. A 45%-win system with 2.2R winners beats a 60%-win system with 0.7R winners.
2. **Risk discipline** — enforced stops and sizing, which for most retail traders is worth more than signal quality.
3. **Faster, structured situational awareness** — measurable as time-to-insight and discovery rate (PRD G1/G2), independent of trading P&L.

**Realistic performance targets** (for the basket strategy, after commissions + slippage, on out-of-sample data): profit factor 1.4–1.9; Sharpe 0.9–1.5; max drawdown 15–25%; and it must **beat buy-and-hold SMH risk-adjusted** to justify existing — during a raging bull in the sector, that bar is brutally high, and we say so. If backtests show PF > 3 or Sharpe > 2.5, the correct reaction is suspicion (§3), not celebration.

## 2. Two claims we keep separate forever
- **Claim A (thesis quality):** the macro thesis has been directionally right and monetizable — externally evidenced (Doc 01 §1). We report this, we did not cause it.
- **Claim B (tool quality):** *our* signals produce positive expectancy. Only our own forward, timestamped record can support this. Marketing may never let A do B's work.

## 3. The seven ways backtests lie (and our controls)

| Failure mode | Control |
|---|---|
| Look-ahead bias | Event-driven replay uses only data stamped before decision time; news timestamps from source, not ingest |
| Survivorship bias | Basket membership by **rule** (Doc 03 §5), reconstructed point-in-time; delisted tickers stay in history |
| Overfitting | Parameter grid capped (≤3 free params tuned); walk-forward only; sensitivity plots must be flat-ish around chosen params |
| Cost blindness | Commissions + slippage (2× spread estimate) + borrow where relevant, always on |
| Regime cherry-picking | Full period incl. 2022 drawdown and Jan-2025 DeepSeek shock; report per-regime splits |
| Engine bugs | Twin engines (Python + Pine) must match trades on golden fixtures (Doc 03 §5) |
| Data snooping across ideas | Ideas ledger: every tested variant logged; final report discloses how many variants were tried |

## 4. The protocol (in order, no skipping)

1. **In-sample design** (e.g., 2018–2022): build, tune within capped grid.
2. **Walk-forward** (rolling 24-mo train / 6-mo test through 2023–2025): concatenated out-of-sample equity curve is the *only* quoted backtest.
3. **Hold-out** (most recent 6–9 months, touched exactly once).
4. **Paper trading, 90 days minimum, public** (PRD F6): live data, real latency, timestamped.
5. **Small live capital** (founder's own, disclosed) before any "we trade this ourselves" claim.
6. **Ongoing:** monthly report card; parameter re-tune at most quarterly, each re-tune logged as a version.

## 5. Go/no-go gates (pre-registered here so we can't move them later)
Paid signal launch requires the 90-day paper period to show: expectancy > 0 after costs; PF ≥ 1.3; max DD within 1.25× of walk-forward expectation; ≥ 25 closed trades (else extend period); and no gate is evaluated on fewer than 25 trades. **Kill/iterate criteria** post-launch: 3 consecutive monthly report cards with negative expectancy, or live DD > 1.5× walk-forward max → signals pause publicly, back to §4 step 2.

## 6. Measuring the AI layer itself (separate from P&L)
- **Classification accuracy:** weekly human audit of 20 random items (layer/event/direction tags); target ≥85% agreement; published monthly.
- **Hallucination rate:** invalid-ticker or unsourced-claim escapes per 1,000 items; target 0 (hard validation should make this structural, Doc 03 §4).
- **Event value test:** do high-confidence news scores predict abnormal 5-day forward returns vs the layer's beta? Reported as information coefficient with confidence intervals — if the news layer adds nothing over the technical layer, we say so and simplify.
- **Brief usefulness:** reader panel rating + G1 behavioral metrics.

## 7. Statistical honesty notes
- 25–50 trades is a *tiny* sample; report cards show confidence intervals, not just point estimates.
- Expect live results ≈ 60–80% of walk-forward metrics (impact, regime drift). We publish that expectation in advance.
- A single thesis basket is one big correlated bet; Sharpe here is regime-dependent by construction. The regime filter's job is capping left tail, and its cost (whipsaws) is reported too.

## 8. What "applying to other industries" does to accuracy
Generalization (Doc 06) does not transfer the *backtest* — each thesis template gets its own basket rules and must independently pass §4–§5 before its signals are sold. The engine generalizes; the evidence never does. This sentence appears in the product wherever a new thesis template is offered.
