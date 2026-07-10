# 04 — Business Model, GTM, Proof & Compliance

## 1. Monetization

**Model:** subscription SaaS. No ads, no order-flow games, no "lifetime deals" (they cap upside and attract the wrong cohort).

| Tier | Price (launch) | Gets |
|---|---|---|
| **Observer** (free) | $0 | Daily Brief on 24h delay, full public track record, thesis-health history. *The free tier is the marketing.* |
| **Trader** | $49/mo or $490/yr | Same-day brief, Movers Radar, thesis-health live, watchlists, email/Telegram delivery |
| **Pro** | $149/mo or $1,490/yr | Everything + signals with trade plans, TradingView invite-only script access, webhooks, backtest reports, crowding dashboard |
| **Desk** (Phase 3) | $499+/mo | API access, CSV export, multi-thesis, seats, priority support |

Pricing logic: the reference set (premium trading newsletters $30–100/mo, signal services $100–300/mo, terminal-lite tools $50–250/mo) supports these points *only after* the track record exists. Until then everything is free — charging for unproven signals is both unethical and brand-destroying.

**Unit economics sketch:** at 200 subs (~70% Trader / 30% Pro) ≈ **$15.8k MRR** against ~$1–2.5k/mo burn (Doc 03 §7) → healthy from small numbers. Break-even ≈ 25–40 subs.

## 2. How we prove it works (the whole GTM hangs on this)

1. **90-day public paper period before any paid signal.** Every signal timestamped + content-hashed at publication (Doc 03 §8). Losses stay on the page forever.
2. **Monthly report card** (public): win rate, average R, expectancy, profit factor, max drawdown, and — non-negotiable — **comparison vs buy-and-hold SMH and SPY**. If we don't beat the lazy benchmark risk-adjusted, we say so.
3. **Reproducibility:** the TradingView strategy is runnable by anyone with documented settings; the walk-forward methodology (Doc 05) is published.
4. **Classification accuracy audit:** weekly human spot-check of LLM tagging, accuracy % published (Doc 03 §4).
5. **What we never do:** cherry-pick windows, quote in-sample backtests as expected returns, delete losers, or use the word "guaranteed."

Gate: paid launch requires passing Doc 05 §5 thresholds on the paper period. If it fails, we publish the failure and iterate — which, done in public, is itself credibility.

## 3. Go-to-market channels (ranked)

1. **The free Daily Brief as content** — the brief is genuinely useful alone; publish to site + X + Substack. Thesis-following audiences (readers of the essay, fund 13F watchers) are large, identifiable, and starved for structured tooling. SEO pages: "thesis health," per-layer explainers, 13F breakdowns.
2. **TradingView invite-only script** — TradingView's own marketplace mechanism; the public script page + ideas feed is a discovery channel of exactly-right users. Script access bundles with Pro.
3. **Track-record page as the landing page** — most competitors can't show one; ours is the differentiator, win or lose.
4. **Communities** — measured participation (not spam) in trading Discords/subreddits, fintwit; monthly report card is inherently shareable.
5. **Partnerships (later):** newsletters co-marketing, data-provider affiliate, prop-firm education.

**Positioning line:** "The research terminal for thesis traders. We turn a macro thesis into tracked, tested, risk-managed trade plans — and publish every result."
**Anti-positioning:** we are not "AI that trades for you," not a get-rich system, not financial advice.

## 4. Competitive frame

| Alternative | Their gap |
|---|---|
| TradingView alone | No news intelligence, no thesis structure, no cross-supply-chain discovery |
| Bloomberg/Koyfin-class terminals | Price point / no thesis engine / no signal accountability |
| AI stock-picker apps | Black box, no verifiable record, usually momentum-chasing |
| Newsletters (incl. 13F trackers) | Narrative without a technical/risk layer; 45-day-stale copy-trading |
| DIY (ChatGPT + spreadsheets) | No pipeline, no timestamped record, no backtests, huge time cost |

Moat order: (1) accumulated public track record (time-gated, un-fakeable), (2) thesis-template ontology + supply-chain graph (Doc 06), (3) the twin-engine signal parity infrastructure. The LLM calls themselves are not a moat.

## 5. Compliance posture (plain-English; **not legal advice — retain a securities attorney before paid launch**)

- **What we are:** a publisher of impersonal research, analysis, and signals of general applicability. In the US, bona-fide publications of general and regular circulation have a recognized exclusion from investment-adviser registration (the "publisher's exclusion," Investment Advisers Act §202(a)(11)(D), as construed in *Lowe v. SEC*). Design choices that support this posture: identical content to all subscribers of a tier, regular schedule, no individualized recommendations, no discretion over anyone's account, no performance fees.
- **What we must not do without changing posture:** personalized advice ("what should *I* buy for *my* IRA"), managing funds, auto-executing on a user's account (broker-integration in Phase 3 triggers a full re-review), performance-based promises or misleading advertising (marketing rules cover us regardless of registration status).
- **Copy rules (enforced in CI, banned-phrase list):** no "guaranteed," "risk-free," "can't lose," no unqualified performance projections; hypothetical/backtest results always labeled hypothetical with limitations attached; disclaimers on every signal, brief, and page footer.
- **Jurisdictions:** the above is US-framed; UK/EU/CA/AU treat "investment recommendations" differently (e.g., UK financial-promotions regime). v1 ships US-first with geo-aware disclaimers; international marketing waits for counsel.
- **Data licensing:** headlines/links + our own analysis only; no full-text republication (also the copyright-safe posture). Exchange real-time display fees are avoided by the delayed/EOD design.
- **Budget:** $3–8k initial legal review; recurring counsel check before each posture change (options, auto-trading, international).

## 6. Risks & mitigations (business-level)

| Risk | Mitigation |
|---|---|
| Paper track record fails the gate | Publish it, iterate in public; the brief/radar remain independently valuable (research value ≠ signal value) |
| Thesis regime ends (AI winter / capex bust) | Thesis-health machinery is symmetric — a deteriorating thesis is itself content and signal; Doc 06 multi-thesis reduces single-thesis dependence |
| LLM cost/behavior drift | Cost tiering (Doc 03 §4), eval fixtures on classification accuracy, provider abstraction layer |
| Copycats | Ship the track record; time is the moat |
| Key-person (solo founder) | Everything spec'd in these docs; boring stack; runbooks from week 1 |
