from collections.abc import Sequence

from fastapi import APIRouter, Depends, Query
from sqlalchemy import func, select
from sqlalchemy.ext.asyncio import AsyncSession

from app.database import get_db
from app.models.signal import Signal

router = APIRouter(prefix="/api/v1/signals", tags=["signals"])


@router.get("")
async def list_signals(
    status: str | None = Query(None, description="Filter by status: open, closed, stopped"),
    ticker: str | None = Query(None, description="Filter by ticker symbol"),
    mode: str | None = Query(None, description="Filter by mode: breakout, pullback"),
    limit: int = Query(50, ge=1, le=200),
    offset: int = Query(0, ge=0),
    db: AsyncSession = Depends(get_db),
):
    query = select(Signal).order_by(Signal.created_at.desc())

    if status:
        query = query.where(Signal.status == status)
    if ticker:
        query = query.where(Signal.ticker == ticker.upper())
    if mode:
        query = query.where(Signal.mode == mode)

    query = query.offset(offset).limit(limit)

    result = await db.execute(query)
    signals = result.scalars().all()

    return [_signal_to_dict(s) for s in signals]


@router.get("/stats")
async def signal_stats(db: AsyncSession = Depends(get_db)):
    total_q = select(func.count(Signal.id))
    total = (await db.execute(total_q)).scalar() or 0

    closed_q = select(func.count(Signal.id)).where(Signal.status.in_(["closed", "stopped"]))
    closed = (await db.execute(closed_q)).scalar() or 0

    wins_q = select(func.count(Signal.id)).where(
        Signal.status == "closed", Signal.pnl > 0
    )
    wins = (await db.execute(wins_q)).scalar() or 0

    avg_pnl_q = select(func.avg(Signal.pnl_pct)).where(
        Signal.status.in_(["closed", "stopped"])
    )
    avg_pnl = (await db.execute(avg_pnl_q)).scalar() or 0.0

    open_q = select(func.count(Signal.id)).where(Signal.status == "open")
    open_count = (await db.execute(open_q)).scalar() or 0

    win_rate = (wins / closed * 100) if closed > 0 else 0.0

    return {
        "total": total,
        "closed": closed,
        "open": open_count,
        "wins": wins,
        "losses": closed - wins,
        "win_rate": round(win_rate, 1),
        "avg_pnl_pct": round(float(avg_pnl), 2),
    }


def _signal_to_dict(s: Signal) -> dict:
    return {
        "id": str(s.id),
        "ticker": s.ticker,
        "mode": s.mode,
        "entry_price": s.entry_price,
        "stop_price": s.stop_price,
        "target_price": s.target_price,
        "risk_pct": s.risk_pct,
        "regime": s.regime,
        "news_confidence": s.news_confidence,
        "status": s.status,
        "exit_price": s.exit_price,
        "pnl": s.pnl,
        "pnl_pct": s.pnl_pct,
        "exit_date": s.exit_date.isoformat() if s.exit_date else None,
        "exit_reason": s.exit_reason,
        "created_at": s.created_at.isoformat() if s.created_at else None,
        "content_hash": s.content_hash,
    }
