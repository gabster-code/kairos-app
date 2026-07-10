# 06 — Generalization: One Engine, Many Theses

## 1. The insight that makes the product bigger than AI stocks

*Situational Awareness* is a worked example of a repeatable pattern: **a technology S-curve creates a physical/economic supply chain, and value migrates along that chain over time as bottlenecks shift.** The essay finds the non-obvious bottleneck (power, not just chips). The same method finds bottlenecks in other S-curves. So the product's engine is thesis-agnostic; the AI thesis is just template #1.

The author's own material makes this explicit: his framework is described as reusable for "any technology S-curve, not just AI… robotics, synthetic biology, the physical supply chains of whatever comes after LLMs" (Linas Substack, Apr 2026). We build the machine that operationalizes that.

## 2. The Thesis Template (the core schema — thesis-agnostic from day 1, per PRD P2 insurance)

Every thesis is a JSON document with this shape. The engine (ingest → classify → radar → brief → signal) reads it without code changes.

```json
{
  "id": "ai-buildout-v1",
  "name": "AI Compute Buildout",
  "core_claims": [
    {"id": "C3", "text": "Power is the binding constraint on AI scaling",
     "kpis": ["hyperscaler_capex", "datacenter_GW_pipeline", "PPA_signings",
              "transformer_lead_times", "electricity_forward_PJM"],
     "falsifiers": ["capex_guidance_cut_2q", "power_supply_exceeds_demand"]}
  ],
  "supply_chain_layers": [
    {"id": 1, "name": "Generation", "order_from_core": 2,
     "example_universe": ["VST","CEG","TLN","BE","EQT","CCJ"],
     "bottleneck_signals": ["reserve_margin","interconnect_queue_months"]},
    {"id": 4, "name": "Logic silicon", "order_from_core": 1,
     "example_universe": ["NVDA","AMD","AVGO","TSM","ASML"],
     "crowding_signals": ["fwd_PE_zscore","short_interest","13F_concentration"]}
  ],
  "event_taxonomy": [
    {"type":"capex_guidance","layers":[7],"default_direction":"+","persistence":"regime"},
    {"type":"export_control","layers":[4,5,7],"default_direction":"-","persistence":"gap"}
  ],
  "thesis_health_weights": {"compute_demand":0.3,"power_constraint":0.3,
                            "supply_bottleneck":0.2,"adoption_revenue":0.2},
  "aligned_funds": ["Situational Awareness LP"],
  "benchmark": "SMH"
}
```

Adding a thesis = authoring one of these + a source list. Everything downstream is reuse.

## 3. Three ready template sketches (proves generality)

**T2 — GLP-1 / metabolic health**
- Core claim: obesity-drug demand restructures food, pharma, medtech, and adjacent consumer spend.
- Layers: API/peptide manufacturing (order 1) → CDMOs & fill-finish → auto-injector/device makers → distribution/pharmacy → **inverse: dialysis, bariatric surgery, snack/fast-food, sleep-apnea devices** (2nd/3rd-order *losers* — the essay's short-side logic, transplanted).
- Bottleneck to find: injectable manufacturing capacity and device supply, not the molecule.
- Benchmark: XBI/pharma basket. Aligned funds: healthcare specialists (13F-tracked).

**T3 — Defense / rearmament**
- Core claim: sustained global defense-spend step-change (drones, munitions, shipbuilding, space).
- Layers: primes → subsystems (guidance, propulsion) → munitions energetics & castings → rare-earth/materials (order 3) → shipyards & their supply base.
- Bottleneck: munitions production capacity and specialty materials.
- Benchmark: ITA.

**T4 — Electrification / grid** (partially overlaps AI-power, deliberately — shared layers demonstrate the graph's reuse)
- Core claim: EV + datacenter + reshoring load overwhelms an aging grid.
- Layers: utilities → transformer/switchgear OEMs → copper & electrical steel (order 3) → engineering/construction → storage.
- Benchmark: a utilities/industrials blend.

## 4. What generalizes vs what doesn't (repeat of Doc 05 §8, because it matters)
- **Generalizes:** ingest pipeline, classification prompts (thesis text swaps in), radar ranking, brief composer, signal engine mechanics, track-record infra.
- **Does NOT generalize:** the validated backtest, the specific universe rules, the benchmark, the "we trade this" claim. Each template earns its own evidence through Doc 05 §4–§5 before its signals are sold. Non-negotiable.

## 5. Build sequencing
- v1: AI thesis only, deep, until the track record is credible. Resist the urge to add themes before one works — a shallow multi-thesis product with no record beats no one.
- Phase 2: hand-author T2 or T3 in-house (still curated) to prove the schema holds without engine changes (PRD G5).
- Phase 3 (Desk tier): self-serve thesis authoring for advanced users, with guardrails (a bad user-authored thesis must not be presentable as validated — the "hypothetical/unvalidated" label is enforced in the UI).

## 6. Why this is the real long-term moat
Anyone can prompt an LLM about AI stocks. Far fewer can maintain a curated, versioned library of falsifiable thesis templates, each with a mapped supply-chain graph and an independently validated signal record. That library — plus the accumulated public track record across theses — is the asset that compounds and can't be cloned by copying a prompt.
