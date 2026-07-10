# Kairos

Thesis-driven trading research terminal. Scores news against a structured macro thesis, finds direct and indirect movers across the supply chain, and pairs that with a backtested technical layer — with a public, verifiable track record.

## Stack

| Layer | Tech |
|-------|------|
| Frontend | Next.js 15 (App Router) + Tailwind CSS |
| Backend | FastAPI (Python 3.12) |
| Auth | better-auth |
| Payments | PayPal |
| Database | PostgreSQL 16 + TimescaleDB + pgvector |
| Cache | Redis |
| Deploy | Coolify on VPS |

## Project structure

```
kairos-app/
├── apps/
│   ├── web/          # Next.js frontend
│   └── api/          # FastAPI backend
├── packages/
│   └── shared/       # Shared TypeScript types
├── docs/             # Project documentation (01-08)
├── scripts/          # Pine Script + utilities
└── .github/          # CI/CD workflows
```

## Getting started

### Prerequisites

- Node.js >= 20
- Python >= 3.12
- PostgreSQL 16
- Redis

### Frontend

```bash
npm install
npm run dev          # http://localhost:3000
npm run lint
npm run build
```

### Backend

```bash
cd apps/api
pip install -e ".[dev]"
uvicorn main:app --reload --port 8000   # http://localhost:8000/docs
ruff check .
mypy .
pytest
```

## Documentation

See `docs/` for the full project specification (8 documents covering thesis analysis, PRD, architecture, business model, validation, generalization, evaluation, and design system).

## License

Private — all rights reserved.
