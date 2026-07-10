import os

from fastapi import Depends, FastAPI
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.ext.asyncio import AsyncSession

from app.config import settings
from app.database import get_db
from app.routes.signals import router as signals_router

app = FastAPI(
    title="Kairos API",
    version="0.1.0",
    docs_url="/docs",
    redoc_url="/redoc",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.cors_origins.split(","),
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(signals_router)


@app.get("/health")
async def health(db: AsyncSession = Depends(get_db)):
    await db.execute(__import__("sqlalchemy").text("SELECT 1"))
    return {"status": "ok", "service": "kairos-api"}


@app.get("/api/v1/ping")
async def ping():
    return {"message": "pong"}
