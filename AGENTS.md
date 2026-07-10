# AGENTS.md

## Repo type
Monorepo: Next.js 15 (App Router) frontend + FastAPI (Python 3.12) backend. Deployed on VPS via Coolify.

## Commands

### Frontend (apps/web)
```
npm run dev          # Next.js dev server on :3000
npm run build        # Production build
npm run lint         # ESLint
npm run typecheck    # tsc --noEmit (add script if missing)
```

### Backend (apps/api)
```
uvicorn main:app --reload --port 8000   # FastAPI dev server
ruff check .                            # Lint
mypy .                                  # Type check
pytest                                  # Tests
```

## Architecture
- **Monolith-first** (Doc 03 §1). One API + one worker + one Postgres.
- Frontend: `apps/web` — Next.js App Router, server components by default
- Backend: `apps/api` — FastAPI, routes under `/api/v1/*`
- Shared types: `packages/shared/src/`
- Docs/specs: `docs/01-*.md` through `docs/08-*.md`
- Pine Script: `scripts/kairos-strategy.pine`

## Key decisions
- **Auth**: better-auth (NOT Clerk)
- **Payments**: PayPal (NOT Stripe — not available in Philippines)
- **Deploy**: Coolify on VPS (Docker containers)
- **Database**: PostgreSQL 16 + TimescaleDB + pgvector

## Constraints
- **"Kairos" is a placeholder name** pending trademark search. Do not ship copy using "Situational Awareness" (Doc 02, line 5).
- No profit guarantees or performance-promising language (Doc 04 §5).
- Pine Script and Python engine share a **golden-file parity contract** (Doc 03 §5, Doc 05 §3).
- Pine v6 cannot call external APIs — AI/news layer is off-platform (Doc 03 §6).

## Agent workflow
See `docs/AGENT-WORKFLOW.md` for the 5-agent team structure (PM, Coder, Security, Design, DevOps) and merge gate protocol.

## Git workflow
- `main` = production (protected)
- `feature/issue-NNN-description` = feature branches
- Squash merge with conventional commit messages
- PM/Architect must sign off before merge
