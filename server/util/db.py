#--Async Version
from sqlalchemy.ext.asyncio import create_async_engine, AsyncSession, async_sessionmaker
from sqlalchemy.orm import declarative_base
from sqlmodel import SQLModel
from typing import AsyncGenerator
from fastapi import Depends
from typing import Annotated
from dotenv import load_dotenv
import os

load_dotenv()

# Convert postgresql:// to postgresql+asyncpg://
database_url = os.getenv("DATABASE_URL")
if database_url.startswith("postgresql://"):
    database_url = database_url.replace("postgresql://", "postgresql+asyncpg://", 1)

# Async engine with production settings
async_engine = create_async_engine(
    database_url,
    echo=False,
    pool_size=30,
    max_overflow=10,
    pool_pre_ping=True,
    pool_recycle=3600,
    # asyncpg specific settings
    connect_args={
        "timeout": 10,
        "command_timeout": 30,
        "server_settings": {
            "application_name": "buppy_training",
            "jit": "off"  # Can improve performance for simple queries
        }
    }
)

# Async session maker
AsyncSessionLocal = async_sessionmaker(
    async_engine,
    class_=AsyncSession,
    expire_on_commit=False,
    autocommit=False,
    autoflush=False
)

async def get_session() -> AsyncGenerator[AsyncSession, None]:
    """
    Async dependency for FastAPI routes.
    Automatically handles commit/rollback and cleanup.
    """
    async with AsyncSessionLocal() as session:
        try:
            yield session
            await session.commit()
        except Exception:
            await session.rollback()
            raise

# Type annotation for dependency injection
SessionDep = Annotated[AsyncSession, Depends(get_session)]