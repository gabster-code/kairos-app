# Kairos Agent Workflow

## Agent Team

| Agent | Role | Key Skills | Trigger |
|-------|------|------------|---------|
| **PM/Architect** | Milestones, delegation, evaluation | gh-cli, git-commit | Project start, phase transitions |
| **Coder** | Implementation | caveman, ponytail, frontend-design | Feature assignment from PM |
| **Security** | Code security review | security-review, code-review | Every PR |
| **Design** | Design system compliance | frontend-design, impeccable | Every frontend PR |
| **DevOps** | Git workflow, CI/CD, deployment | gh-cli, git-commit | Issue creation, PR merge |

## Workflow

### Phase Planning (PM/Architect)

1. Read `docs/02-prd.md` and `docs/03-technical-architecture.md`
2. Break into milestones with clear deliverables
3. Create GitHub Issues via `gh issue create` for each task
4. Assign issues to appropriate agents
5. Track progress in `docs/ROADMAP.md`

### Feature Implementation (Coder + DevOps)

1. DevOps creates feature branch: `feature/issue-NNN-description`
2. Coder implements on the branch
3. Coder runs: `npm run lint && npm run build` (web) or `ruff check . && mypy . && pytest` (api)
4. Coder pushes and creates PR via `gh pr create`

### Review Gate (Security + Design)

1. Security agent reviews every PR for vulnerabilities
2. Design agent reviews frontend PRs for design compliance
3. Both approve or request changes via PR comments
4. Coder addresses feedback, pushes fixes

### Merge Gate (PM/Architect + DevOps)

1. PM/Architect evaluates the PR against milestone acceptance criteria
2. If approved, PM/Architect signals DevOps
3. DevOps merges to main (squash merge, conventional commit message)
4. DevOps triggers deployment via Coolify

## Milestone Structure

Each milestone should have:
- **Goal**: One sentence describing the deliverable
- **Acceptance criteria**: Testable conditions for completion
- **Dependencies**: What must be done first
- **Issues**: Linked GitHub Issues

## Communication Protocol

- Agents communicate via GitHub Issues and PR comments
- PM/Architect is the single source of truth for priorities
- Security findings are always GitHub Issues with severity labels
- Design findings are GitHub Issues with `design` label
- DevOps never merges without PM/Architect sign-off

## Deployment

- **Environment**: VPS with Coolify
- **Frontend**: Next.js standalone Docker image
- **Backend**: FastAPI + uvicorn Docker image
- **Database**: PostgreSQL 16 + TimescaleDB (managed by Coolify)
- **Cache**: Redis (managed by Coolify)
- **Auth**: better-auth (open-source, self-hosted)
- **Payments**: PayPal (available in Philippines)
