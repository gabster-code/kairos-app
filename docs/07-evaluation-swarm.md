# 07 — Evaluation Swarm: Five Adversarial Reviews

I ran the plan past five expert lenses, each told to try to *kill* the project. Below is each verdict, its most damaging findings, and what I changed in the docs as a result. Nothing here is cheerleading — the point was to break it.

---

## Reviewer A — Quant / Systematic Trader
**Mandate: is there any real edge, or is this curve-fitting with a story?**

**Findings**
- A1 (critical): a single AI-basket long system in 2023–2025 is **mostly long beta** in a sector that ran ~80%+. Beating buy-and-hold SMH risk-adjusted is the only honest bar, and it's very hard. → *Adopted:* Doc 05 §1 now names SMH-risk-adjusted as the explicit bar and warns the bar is brutal in a bull.
- A2 (critical): original horizon was ambiguous; if anyone reads "predict next moves" as intraday, the data cost 10x's and edge goes negative. → *Adopted:* horizon locked to swing/position in Doc 01 §7 and PRD A4; day-trading is an explicit non-goal.
- A3: regime filter risks whipsaw churn that quietly eats returns. → *Adopted:* Doc 05 §7 commits to reporting whipsaw cost explicitly; regime kept deliberately simple.
- A4: needs point-in-time universe or survivorship inflates everything. → *Adopted:* Doc 03 §5 rule-based basket + Doc 05 §3 reconstruction.
**Verdict:** Proceed **only** if the walk-forward beats SMH risk-adjusted and the report card is public. The research/news value stands on its own even if signals underwhelm. *Biggest residual risk: the whole signal edge may be regime beta — which is why signals stay free until proven and the brief/radar carry the product regardless.*

## Reviewer B — Securities Compliance Lawyer
**Mandate: what gets a cease-and-desist?**
- B1 (critical): selling "signals" edges toward investment advice. → *Adopted:* Doc 04 §5 publisher's-exclusion posture (Lowe/§202(a)(11)(D)), impersonal + uniform + scheduled content, no discretion; **retain counsel before paid launch** stated as blocking (PRD open questions).
- B2 (critical): any performance promise or unlabeled backtest = liability. → *Adopted:* banned-phrase CI check (Doc 03 §4 stage 5, Doc 04 §5), hypotheticals always labeled.
- B3: international marketing (esp. UK financial promotions) differs sharply. → *Adopted:* US-first, geo-aware disclaimers, international gated on counsel (Doc 04 §5).
- B4: auto-execution would blow up the whole posture. → *Adopted:* no execution in v1 (PRD non-goal); Phase-3 broker integration flagged for full re-review.
**Verdict:** Defensible as an impersonal publisher **if** the discipline holds in every line of copy. The compliance surface is a P0 feature, not a footer.

## Reviewer C — Skeptical Target User (been burned by "AI trading" before)
**Mandate: why should I trust or pay for this?**
- C1 (critical): "AI-powered trading" pattern-matches to scams; skepticism is the default. → *Adopted:* the free public track record *is* the landing page (Doc 04 §2–§3); losses shown forever; anti-positioning ("not AI that trades for you") baked into GTM.
- C2: black-box outputs don't earn trust. → *Adopted:* every signal shows entry/stop/target/R and links sources; classification-accuracy audit published (Doc 05 §6); reproducible TradingView script.
- C3: why pay when I have ChatGPT? → *Adopted:* Doc 04 §4 — pipeline, timestamped record, backtests, supply-chain graph are the delta over a chat prompt; moat framed as accumulated record, not the model.
**Verdict:** The free tier + public losses is the only thing that could earn this cohort. Charging before the record exists would validate their worst assumptions. *Keep signals free until the gate passes — non-negotiable per Doc 05 §5.*

## Reviewer D — Staff Engineer
**Mandate: will a small team actually ship and run this?**
- D1: silent pipeline failure serving stale data = worst-case. → *Adopted:* explicit "degraded" states (PRD F2), pipeline-health digest every build (Doc 03 §2, §9).
- D2: LLM hallucinating tickers into a *trading* product is unacceptable. → *Adopted:* symbol-whitelist validation as release-blocker (Doc 03 §4 stage 2, PRD F1).
- D3: two engines (Pine + Python) drift. → *Adopted:* golden-file parity test as a hard contract (Doc 03 §5).
- D4: scope sprawl kills solo builds. → *Adopted:* monolith-first, boring stack, ruthless P0 list, thesis-agnostic schema as the *only* early over-engineering (justified as PRD P2 insurance).
**Verdict:** Buildable by 1–2 people in the phased order. Track-record integrity (append-only + hashing) is the one place to over-invest early.

## Reviewer E — VC / Business Model
**Mandate: is this a business or a project?**
- E1: LLM-wrapper products have no moat. → *Adopted:* Doc 04 §4 + Doc 06 §6 relocate the moat to the time-gated public record + the versioned thesis-template library + supply-chain graph.
- E2: single-thesis = single point of failure if AI cools. → *Adopted:* Doc 06 generalization (schema thesis-agnostic day 1); a *deteriorating* thesis is itself product (symmetric thesis-health).
- E3: TAM of "AI-thesis swing traders" is thin. → *Adopted:* generalization expands TAM to thesis-driven traders broadly; Desk/API tier opens a prosumer→small-fund path.
- E4: founder overpromised ("make traders profitable"). → *Adopted:* Doc 05 §1 reframes the deliverable as expectancy + discipline + faster awareness, never guaranteed profit — which is also the honest and legally safe framing.
**Verdict:** Viable niche SaaS with a credible expansion path; not obviously venture-scale until multi-thesis + Desk tier prove out. Bootstrap to a public track record first, then decide.

---

## Cross-cutting changes made after the swarm
1. **Two claims separated everywhere** (thesis-is-good ≠ our-tool-is-good) — Doc 05 §2, enforced in marketing rules.
2. **Signals free until the pre-registered gate passes** — Doc 05 §5, Doc 04 §2.
3. **Horizon locked to swing/position** — removes the intraday cost/edge trap.
4. **Compliance + track-record integrity promoted to P0 features**, not polish.
5. **Moat relocated** from "we use AI" to "we accumulate an un-fakeable public record and a curated thesis-graph library."

## Residual open risks the swarm could NOT resolve (honest close)
- Whether the signal edge is anything beyond sector beta — *only the forward paper record answers this.* Everything is structured so that if the answer is "no," we find out cheaply and in public, and the research product still stands.
- Whether "thesis traders" is a big enough paying segment — *generalization is the hedge, but it's unproven until template #2 ships.*
- Legal posture across jurisdictions — *resolved only by actual counsel, which is gated before paid launch.*

These are named, not hidden. A plan that pretended to resolve them would be the untrustworthy one.
