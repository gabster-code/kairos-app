from datetime import datetime

from pgvector.sqlalchemy import Vector
from sqlalchemy import DateTime, Float, ForeignKey, Index, Integer, String, Text, UniqueConstraint
from sqlalchemy.dialects.postgresql import JSONB, UUID
from sqlalchemy.orm import Mapped, mapped_column, relationship

from app.models.base import Base, TimestampMixin, UUIDPrimaryKeyMixin


class Article(Base, UUIDPrimaryKeyMixin, TimestampMixin):
    __tablename__ = "articles"
    __table_args__ = (
        Index("ix_articles_source_published", "source", "published_at"),
        Index("ix_articles_content_hash", "content_hash"),
    )

    title: Mapped[str] = mapped_column(String(1024), nullable=False)
    url: Mapped[str] = mapped_column(String(2048), nullable=False)
    source: Mapped[str] = mapped_column(String(128), nullable=False)
    published_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), nullable=False)
    content_hash: Mapped[str] = mapped_column(String(64), nullable=False)
    lede: Mapped[str | None] = mapped_column(Text, nullable=True)
    tickers: Mapped[list] = mapped_column(JSONB, default=list, nullable=False)
    embedding: Mapped[list | None] = mapped_column(Vector(1536), nullable=True)

    scores: Mapped[list["ArticleScore"]] = relationship(
        back_populates="article", lazy="selectin", cascade="all, delete-orphan"
    )


class ArticleScore(Base, UUIDPrimaryKeyMixin, TimestampMixin):
    __tablename__ = "article_scores"
    __table_args__ = (
        UniqueConstraint("article_id", "thesis_id", name="uq_article_thesis_score"),
    )

    article_id: Mapped[str] = mapped_column(
        UUID(as_uuid=True), ForeignKey("articles.id", ondelete="CASCADE"), nullable=False
    )
    thesis_id: Mapped[str] = mapped_column(
        UUID(as_uuid=True), ForeignKey("theses.id", ondelete="CASCADE"), nullable=False
    )
    layer: Mapped[str] = mapped_column(String(128), nullable=False)
    order: Mapped[int] = mapped_column(Integer, nullable=False)
    event_type: Mapped[str] = mapped_column(String(64), nullable=False)
    direction: Mapped[str] = mapped_column(String(16), nullable=False)
    persistence: Mapped[str] = mapped_column(String(32), nullable=False)
    confidence: Mapped[float] = mapped_column(Float, nullable=False)
    rationale: Mapped[str | None] = mapped_column(Text, nullable=True)

    article: Mapped["Article"] = relationship(back_populates="scores")
    thesis: Mapped["Thesis"] = relationship(back_populates="scores")  # noqa: F821
