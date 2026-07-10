from sqlalchemy import Float, ForeignKey, Index, Integer, String, Text
from sqlalchemy.dialects.postgresql import JSONB, UUID
from sqlalchemy.orm import Mapped, mapped_column, relationship

from app.models.base import Base, TimestampMixin, UUIDPrimaryKeyMixin


class Thesis(Base, UUIDPrimaryKeyMixin, TimestampMixin):
    __tablename__ = "theses"

    name: Mapped[str] = mapped_column(String(255), unique=True, nullable=False)
    slug: Mapped[str] = mapped_column(String(128), unique=True, index=True, nullable=False)
    description: Mapped[str | None] = mapped_column(Text, nullable=True)
    config: Mapped[dict] = mapped_column(JSONB, default=dict, nullable=False)
    is_active: Mapped[bool] = mapped_column(default=True, nullable=False)

    layers: Mapped[list["ThesisLayer"]] = relationship(
        back_populates="thesis", lazy="selectin", cascade="all, delete-orphan"
    )
    scores: Mapped[list["ArticleScore"]] = relationship(  # noqa: F821
        back_populates="thesis", lazy="noload"
    )


class ThesisLayer(Base, UUIDPrimaryKeyMixin, TimestampMixin):
    __tablename__ = "thesis_layers"
    __table_args__ = (
        Index("ix_thesis_layers_thesis_order", "thesis_id", "order"),
    )

    thesis_id: Mapped[str] = mapped_column(
        UUID(as_uuid=True), ForeignKey("theses.id", ondelete="CASCADE"), nullable=False
    )
    name: Mapped[str] = mapped_column(String(255), nullable=False)
    description: Mapped[str | None] = mapped_column(Text, nullable=True)
    order: Mapped[int] = mapped_column(Integer, nullable=False)
    tickers: Mapped[list] = mapped_column(JSONB, default=list, nullable=False)

    thesis: Mapped["Thesis"] = relationship(back_populates="layers")
