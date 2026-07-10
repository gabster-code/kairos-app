# 08 — Design System: "Instrument Panel"

## Direction (and why it isn't AI-default)
The subject is a console that reads the *state of a machine* — the AI buildout is literally power grids, transformers, and clusters drawing gigawatts. So the interface is an **operator's instrument panel / SCADA-style telemetry board**, not a card-grid SaaS dashboard. This deliberately avoids the three current AI-generated defaults (cream + serif + terracotta; black + acid-green; broadsheet hairlines). Every choice below derives from grid/electrical-control-room vernacular.

## Tokens

**Color** — deep control-room slate, one signal accent (amber, borrowed from electrical warning/live-bus indicators), plus a restrained semantic pair.
- `--bg` `#0B0F14` (near-black slate, not pure black)
- `--panel` `#121820`
- `--panel-hi` `#18202B`
- `--line` `#233040` (hairline dividers / bezel edges)
- `--ink` `#E7EDF3` (primary text)
- `--ink-dim` `#8A9BAD` (labels, telemetry captions)
- `--signal` `#F5A524` (amber — the ONE bold accent: live signals, active state)
- `--pos` `#3DD68C` (confirmation only, used sparingly)
- `--neg` `#F0616D` (stress/short/falsifier)
- `--glow` amber at low alpha for the "live" pulse

**Type** — three roles, none of them the usual serif-display cliché.
- Display: **Space Grotesk** (mechanical, slightly technical grotesque) — headlines, the thesis-health number.
- Body: **Inter** — prose, briefs.
- Telemetry/mono: **JetBrains Mono** — all numbers, tickers, gauges, timestamps (numbers must read as instrument readouts).

**Layout** — a fixed left rail (the "console spine") + a modular gauge grid. Structural devices encode real meaning: layer numbers (1–10) are the actual supply-chain order from Doc 01, not decoration; the order badge (1°/2°/3°) encodes distance-from-thesis.

**Signature element** — the **Thesis Health gauge**: a segmented arc readout (like a load meter) with a live amber needle and four sub-bars (Compute / Power / Supply / Adoption). It's the hero, the thing the product is remembered by, and it embodies the whole thesis in one instrument.

**Motion** — restrained: a single slow "live" pulse on the signal dot, the gauge needle easing to value on load, hover lifts on rows. Respects `prefers-reduced-motion`.

**Quality floor** — responsive to mobile (rail collapses to a top bar), visible focus rings in amber, reduced-motion honored, all interactive elements keyboard-reachable.

The full interactive build is in `kairos-mockup.html`.
