import uuid
from datetime import datetime, timezone

import pytest
from sqlalchemy import select

from app.models import Article, ArticleScore, Signal, Thesis, ThesisLayer, User


@pytest.mark.asyncio
async def test_create_user(db):
    user = User(email="test@example.com", name="Test User")
    db.add(user)
    await db.commit()
    await db.refresh(user)

    assert user.id is not None
    assert user.email == "test@example.com"
    assert user.email_verified is False


@pytest.mark.asyncio
async def test_create_thesis_with_layers(db):
    thesis = Thesis(
        name="AI Buildout",
        slug="ai-buildout",
        description="The AI infrastructure buildout thesis",
        config={"version": 1},
    )
    db.add(thesis)
    await db.flush()

    layer = ThesisLayer(
        thesis_id=thesis.id,
        name="Semiconductors",
        description="Chip manufacturers",
        order=1,
        tickers=["NVDA", "AMD", "AVGO"],
    )
    db.add(layer)
    await db.commit()
    await db.refresh(thesis)

    assert len(thesis.layers) == 1
    assert thesis.layers[0].name == "Semiconductors"
    assert thesis.layers[0].tickers == ["NVDA", "AMD", "AVGO"]


@pytest.mark.asyncio
async def test_create_article_with_score(db):
    thesis = Thesis(name="AI Buildout", slug="ai-buildout", config={})
    db.add(thesis)
    await db.flush()

    article = Article(
        title="NVIDIA Reports Record Revenue",
        url="https://example.com/nvidia-earnings",
        source="polygon",
        published_at=datetime.now(timezone.utc),
        content_hash="abc123def456",
        lede="NVIDIA reported record Q4 revenue driven by AI demand.",
        tickers=["NVDA"],
    )
    db.add(article)
    await db.flush()

    score = ArticleScore(
        article_id=article.id,
        thesis_id=thesis.id,
        layer="semiconductors",
        order=1,
        event_type="earnings",
        direction="bullish",
        persistence="sustained",
        confidence=0.92,
        rationale="Record revenue confirms AI demand thesis",
    )
    db.add(score)
    await db.commit()
    await db.refresh(article)

    assert len(article.scores) == 1
    assert article.scores[0].confidence == 0.92


@pytest.mark.asyncio
async def test_create_signal(db):
    signal = Signal(
        ticker="NVDA",
        mode="breakout",
        entry_price=950.0,
        stop_price=920.0,
        target_price=1050.0,
        risk_pct=0.75,
        regime="risk_on",
        content_hash="placeholder",
        status="open",
    )
    db.add(signal)
    await db.commit()
    await db.refresh(signal)

    assert signal.id is not None
    assert signal.status == "open"
    assert signal.ticker == "NVDA"


@pytest.mark.asyncio
async def test_signal_hash_computation(db):
    signal = Signal(
        ticker="NVDA",
        mode="breakout",
        entry_price=950.0,
        stop_price=920.0,
        risk_pct=0.75,
        regime="risk_on",
        content_hash="placeholder",
        created_at=datetime.now(timezone.utc),
    )
    db.add(signal)
    await db.commit()
    await db.refresh(signal)

    h = signal.compute_hash()
    assert len(h) == 64
    assert h == signal.compute_hash()
