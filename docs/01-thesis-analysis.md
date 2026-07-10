# 01 — Thesis Analysis: "Situational Awareness: The Decade Ahead"

**Source:** Leopold Aschenbrenner, June 2024, 165 pages (situational-awareness.ai)
**Read date:** July 2026 (source PDF fetched and analyzed; supplemented with the author's own fund disclosures through Q1 2026)

---

## 1. The most important finding first

**The document contains zero trading rules.** No entries, no exits, no position sizing, no technical indicators, no timeframes. It is a macro essay about AI timelines and industrial buildout.

This directly answers the build/no-build question in the project brief: *there is no "strategy" in the PDF to turn into a plugin.* What the PDF provides is something arguably more valuable — a **structured, falsifiable macro thesis with measurable milestones** — and what it lacks (timing, sizing, risk, rotation) is exactly what our system must supply. The product is therefore:

> **Thesis (from the essay) + Evidence engine (news/KPIs) + Technical layer (regime, entries, exits, sizing) = a complete trading system.**

The strongest possible validation that the thesis is *investable* exists: the author launched a hedge fund on it. Situational Awareness LP grew from ~$254M of disclosed holdings at end-2024 to a $13.68B 13F book by Q1 2026, was reported up roughly 270% net in 2026 through May and over 1,000% since inception, with AUM above $20B (WSJ, via Globe and Mail, June 9, 2026; SEC 13F-HR, CIK 0002045724, filed May 15, 2026). That is evidence the *thesis* has been monetizable — it is **not** evidence that any tool we build will be profitable. Those are different claims and Doc 05 treats them separately.

---

## 2. The five structural claims (and what each means for markets)

The essay has five parts. Each part reduces to a claim, and each claim maps to observable KPIs and market exposures.

### C1 — Counting the OOMs (Ch. I): scaling continues
**Claim:** ~0.5 orders of magnitude/year of physical compute growth, plus ~0.5 OOMs/year of algorithmic efficiency, plus "unhobbling" gains (chatbot → agent), imply another GPT-2→GPT-4-sized capability jump by ~2027.
**Market translation:** Frontier-lab capex is structural, not cyclical. Every OOM must be *paid for* — in chips, fabs, memory, networking, land, and electricity.
**KPIs to track:** frontier training-run compute estimates (Epoch AI), model release cadence and eval jumps, inference price per token (falling prices = algorithmic progress = demand elasticity), hyperscaler capex guidance.

### C2 — Intelligence explosion (Ch. II): AI automating AI research
**Claim:** Once models can do AI research, progress compounds; drop-in remote workers precede broad automation.
**Market translation:** (a) revenue inflection for labs and their compute suppliers; (b) a *short/underweight* thesis emerges for businesses whose economics depend on selling human cognitive labor at scale (outsourced services, commodity content, low-complexity SaaS seats).
**KPIs:** agent product launches and usage, enterprise AI spend surveys, per-seat SaaS pricing pressure, BPO/staffing revenue guidance.

### C3 — Racing to the Trillion-Dollar Cluster (Ch. IIIa): the industrial buildout — the money chapter
**Claim:** Training clusters escalate roughly one OOM every ~2 years:

| Year (approx.) | Cluster cost | Power draw | Reference point |
|---|---|---|---|
| 2022 (GPT-4 class) | ~$500M | ~10 MW | one large building |
| ~2024 | ~$ billions | ~100 MW | 100k H100-class |
| ~2026 | ~$10s of billions | ~1 GW | Hoover Dam / large nuclear reactor |
| ~2028 | ~$100s of billions | ~10 GW | a small US state's power use |
| ~2030 | ~$1T+ | ~100 GW | >20% of current US electricity production |

Annual AI investment extrapolates toward ~$1T/year by ~2027. **Power is the binding constraint** — the essay's opening literally describes a scramble for every remaining power contract and voltage transformer. US electricity production must grow tens of percent; the essay argues US natural gas (plus solar/batteries/nuclear) is the pragmatic path.
**Market translation:** the deepest and longest-duration exposure set — see the layer map in §3. Bottleneck assets (power, transformers, HBM, advanced packaging, land with interconnect) capture pricing power.
**KPIs:** hyperscaler quarterly capex ($ and guidance deltas), announced datacenter GW pipeline, PPA signings, grid interconnection queues, transformer/turbine lead times, HBM sold-out statements, CoWoS/advanced-packaging capacity, GPU rental spot prices, electricity forward curves (e.g., PJM).

### C4 — Security & geopolitics (Ch. IIIb, IIId): the race with China
**Claim:** AGI secrets/weights become national-security assets; the US–China race intensifies; Taiwan concentration is the system's single greatest fragility.
**Market translation:** export-control headlines move the whole complex; onshoring (US/allied fabs, sovereign AI programs) is a durable capex stream; Taiwan-risk hedges (defense, onshore capacity, put structures) have persistent bid.
**KPIs:** BIS export-control rules, CHIPS-Act-style disbursements globally, sovereign AI announcements, cross-strait tension indicators.

### C5 — The Project (Ch. IV): government enters (~2027/28)
**Claim:** The national-security state eventually leads or co-leads AGI development.
**Market translation:** cleared datacenters, defense primes and AI-defense integrators, government compute contracts; also a regime-change risk (nationalization-adjacent scenarios compress private multiples).
**KPIs:** DoD/IC AI contract awards, national AI infrastructure programs, security-clearance datacenter builds.

---

## 3. The exposure map: ten layers from electrons to adopters

The essay implies a full-stack physical supply chain. This layer model is the backbone of the product's "Movers Radar" — it is how we find *indirect* plays, which is exactly what the brief asked for. Tickers are illustrative examples, not recommendations.

| # | Layer | What it is | Example names (US-listed unless noted) | Order |
|---|---|---|---|---|
| 1 | Generation (electrons) | Power to feed clusters | VST, CEG, TLN, NRG, GEV, BE (fuel cells), natgas E&P (EQT), nuclear (CCJ, BWXT, OKLO, SMR) | 2nd |
| 2 | Grid & electrical | Transformers, switchgear, substations, electricians | ETN, HUBB, PWR, nVent, MYR Group | 2nd–3rd |
| 3 | Datacenter shell | Land, buildings, REITs, cooling, backup | DLR, EQIX, VRT (thermal), MOD, Caterpillar (gensets) | 2nd |
| 4 | Silicon (logic) | GPUs/accelerators + fabs + equipment | NVDA, AMD, AVGO, MRVL; TSM; ASML, AMAT, LRCX, KLAC | 1st |
| 5 | Memory & storage | HBM, DRAM, NAND | MU, SK Hynix (KRX), Samsung (KRX), SNDK | 1st–2nd |
| 6 | Networking & optics | Scale-out fabric | ANET, COHR, LITE, CRDO, ALAB | 2nd |
| 7 | Compute clouds | Hyperscalers + neoclouds + miners-pivoting-to-AI | MSFT, GOOGL, AMZN, META, ORCL; CRWV; IREN, APLD, CORZ, HIVE, RIOT, CLSK | 1st–2nd |
| 8 | Frontier labs | Mostly private | OpenAI, Anthropic, xAI (private-market proxies, venture-holder listcos) | 1st |
| 9 | Adopters & enablers | AI-native software, defense AI | PLTR-type integrators, agent-tooling names | 2nd |
| 10 | Displaced (short side) | Sellers of human cognitive labor at scale | BPO, staffing, commodity content/SaaS | inverse |

**Product implication:** every news item gets classified to a layer + an "order of connection" (1st = named in thesis logic, 2nd = supplies a 1st, 3rd = supplies a 2nd). Third-order discovery (e.g., transformer-core steel, specialty electricians, water rights near substations) is where a tool adds value a human screener misses.

---

## 4. Critical 2026 lesson: the thesis is a map, not a static basket

The author's own fund proves positioning must **rotate within the thesis**. Per its Q1 2026 13F (filed May 2026) and press coverage: the long book rotated into power and physical infrastructure (Bloom Energy, SanDisk, CoreWeave, IREN, Core Scientific, Applied Digital, HIVE, T1 Energy), while an ~$8.46B put overlay was disclosed against essentially the entire AI-chip complex (NVDA, AMD, AVGO, ASML, TSM, MU, INTC, ORCL, SMH) — roughly 62% of the filing's notional. Earlier filings (2024–25) show the opposite tilt. A private Anthropic stake was reported at ~20% of assets. (Sources: SEC EDGAR CIK 0002045724; davemanuel.com 13F breakdown, May 19, 2026; BitMEX Research blog, May 20, 2026; usfunds.com, May 29, 2026.)

**Design consequences for our system:**
1. **Crowding detection is a first-class feature.** When a layer's valuation/positioning becomes consensus (e.g., SOX +82% YTD by mid-2026), the thesis-consistent trade migrates to the *next* bottleneck. Track: relative valuation z-scores per layer, ETF flows, short interest, 13F concentration.
2. **The unit of the product is the layer rotation, not the ticker list.** Daily brief must answer: "which layer is the marginal bottleneck now, and which layer is crowded?"
3. **13F/insider tracking of thesis-aligned funds** (Situational Awareness LP being the flagship, ~45-day lag caveat always displayed) is a signal input, never a copy-trade instruction.

---

## 5. The event taxonomy (what the news engine listens for)

Ranked by historical price impact on the complex:

1. **Capex guidance changes** — hyperscaler earnings calls (quarterly cadence, highest signal).
2. **Export-control / policy actions** — episodic, whole-complex gap risk (the DeepSeek episode of Jan 2025 is the canonical stress test: thesis intact, positioning slaughtered).
3. **Power events** — PPAs, nuclear restarts/uprates, interconnection approvals, utility rate cases.
4. **Supply bottleneck datapoints** — HBM sold out, CoWoS expansion, transformer lead times, GPU spot rental prices.
5. **Frontier model events** — releases, eval jumps, price cuts (price cuts are *bullish* demand, per C1 elasticity logic).
6. **Financing events** — lab raises, neocloud debt deals, vendor financing (late-cycle warning when circular).
7. **13F/insider flow** — 45-day-lagged confirmation.
8. **Geopolitical stress** — Taiwan headlines, tariffs.

Each event type gets: layer(s) affected, direction, expected persistence (gap / days / regime), and a confidence score. This taxonomy is the prompt backbone for the LLM pipeline (Doc 03 §4).

---

## 6. Falsification: what would break the thesis

An honest engine tracks disconfirming evidence with the same machinery. Thesis health degrades when:
- Hyperscaler capex guidance is cut two consecutive quarters (demand break).
- Frontier model cadence stalls >18 months without capability jump (data wall wins).
- AI revenue growth decouples badly from capex (return-on-capex crisis → financing withdrawal).
- Power buildout outpaces demand (bottleneck inverts; power longs become the crowded side).
- Regulatory shock caps training-run scale.

These are scored into the **Thesis Health composite (0–100)**: sub-scores for Compute demand, Power constraint, Supply bottlenecks, Adoption/revenue — the product's hero metric.

---

## 7. What the thesis does NOT give us (our layer to build)

| Missing | Our answer | Where specified |
|---|---|---|
| Timing | Regime filter + technical entries (trend/pullback/breakout) | Doc 03 §5, Pine script |
| Position sizing | Volatility-scaled (ATR) risk-per-trade | Pine script |
| Exits | Chandelier trailing stops + regime-off exits | Pine script |
| Rotation | Layer crowding scores + event engine | Doc 03 §4 |
| Risk of being wrong | Falsification tracker + drawdown limits | §6, Doc 05 |

**Horizon conclusion:** the thesis operates on weeks-to-years. The product should be a **swing/position-trading system (days to months)**, not a day-trading tool. This materially lowers data costs (EOD + delayed intraday suffices) and raises achievable signal quality. (Confirmed as a decision in Doc 07, quant lens.)

---

*One line from the essay worth keeping on the wall, its opening: "You can see the future first in San Francisco." The product's job is to systematize that seeing — measurably, testably, and with honest risk controls.*
