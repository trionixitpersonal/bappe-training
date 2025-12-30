# main.py - Async FastAPI Application
from fastapi import FastAPI, HTTPException, status, Request
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse
from fastapi.exceptions import RequestValidationError
from sqlalchemy import text
from sqlmodel import SQLModel, select
from contextlib import asynccontextmanager
from util.db import SessionDep, async_engine, AsyncSessionLocal
from sqlalchemy.exc import SQLAlchemyError
import time
from fastapi.staticfiles import StaticFiles
import logging

logger = logging.getLogger(__name__)


from routes import createRoutes, userRoutes, adminRoutes, readRouter, publicRoutes
from routes.auth import localAuth, googleAuth

@asynccontextmanager
async def lifespan(app: FastAPI):
    """Startup and shutdown events"""
    print("🚀 Starting server...")
    
    # Create tables on startup
    # async with async_engine.begin() as conn:
    #     await conn.run_sync(SQLModel.metadata.create_all)
    
    # Verify database connection
    try:
        async with AsyncSessionLocal() as session:
            await session.execute(select(1))
        print("✅ Database connection verified")
    except Exception as e:
        print(f"❌ Database connection failed: {e}")
        raise
    
    yield
    
    # Cleanup on shutdown
    print("🛑 Shutting down...")
    await async_engine.dispose()
    print("✅ Database connections closed")

app = FastAPI(lifespan=lifespan)

origins = [
    "http://localhost:3000",
    "http://127.0.0.1:3000",
    "https://bappetraining.com/",
    "http://bappetraining.com/",
    "www.bappetraining.com/",
    "bappetraining.com/"
,]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)
app.include_router(userRoutes.router)
# app.include_router(adminRoutes.router)
app.include_router(createRoutes.router)
app.include_router(readRouter.router)
app.include_router(localAuth.router)
app.include_router(googleAuth.router)
app.include_router(publicRoutes.router)

app.mount("/static", StaticFiles(directory="/app/resource"), name="static")

@app.exception_handler(RequestValidationError)
async def validation_exception_handler(request: Request, exc: RequestValidationError):
    """Handle FastAPI request validation errors with detailed messages"""
    errors = []
    for error in exc.errors():
        field = ".".join(str(loc) for loc in error.get("loc", []))
        msg = error.get("msg", "Validation error")
        error_type = error.get("type", "unknown")
        errors.append({
            "field": field,
            "message": msg,
            "type": error_type
        })
    
    logger.error(f"Request validation error: {errors}")
    
    return JSONResponse(
        status_code=status.HTTP_422_UNPROCESSABLE_ENTITY,
        content={
            "detail": "Validation error",
            "errors": errors
        }
    )

@app.get("/")
async def root():
    return {"message": "Backend server running with asyncpg"}

@app.get("/health")
async def health_check(session: SessionDep):
    """
    Async health check - now truly non-blocking!
    """
    try:
        await session.execute(select(1))
        return {
            "status": "healthy",
            "server": "up",
            "database": "connected"
        }
    except Exception as e:
        return JSONResponse(
            status_code=status.HTTP_503_SERVICE_UNAVAILABLE,
            content={
                "status": "unhealthy",
                "server": "up",
                "database": "disconnected",
                "error": str(e)
            }
        )
    
@app.get("/health/detailed")
async def detailed_health_check(session: SessionDep):  # ✅ FIXED: Use SessionDep
    """Detailed health check with performance metrics and database inspection"""
    health_status = {
        "status": "healthy",
        "server": "up",
        "database": {
            "status": "unknown",
            "response_time_ms": None,
            "pool": {},
            "migration_version": None,
            "tables": {}
        }
    }
    
    try:
        # 1. Check database connection and measure response time
        start = time.time()
        await session.execute(select(1))
        response_time = (time.time() - start) * 1000
        
        health_status["database"]["status"] = "connected"
        health_status["database"]["response_time_ms"] = round(response_time, 2)
        
        # 2. Get Alembic migration version (if using Alembic)
        try:
            result = await session.execute(
                text("SELECT version_num FROM alembic_version LIMIT 1")
            )
            migration_version = result.scalar()
            health_status["database"]["migration_version"] = migration_version if migration_version else "no_migrations"
        except Exception:
            health_status["database"]["migration_version"] = "not_using_alembic"
        
        # 3. Get table information using async inspector
        def get_table_info(sync_conn):
            """Synchronous function to inspect database schema"""
            from sqlalchemy import inspect
            inspector = inspect(sync_conn)
            tables = inspector.get_table_names()
            table_info = {}
            
            for table_name in tables:
                columns = inspector.get_columns(table_name)
                column_names = [column['name'] for column in columns]
                table_info[table_name] = {
                    "columns": column_names,
                    "column_count": len(column_names)
                }
            
            return table_info
        
        # Run the synchronous inspection in async context
        async with async_engine.connect() as conn:
            table_info = await conn.run_sync(get_table_info)
            health_status["database"]["tables"] = table_info
            health_status["database"]["table_count"] = len(table_info)

        # 4. Pool statistics
        pool = async_engine.pool
        health_status["database"]["pool"] = {
            "size": pool.size(),
            "checked_in": pool.checkedin(),
            "checked_out": pool.checkedout(),
            "overflow": pool.overflow(),
            "total_connections": pool.size() + pool.overflow()
        }

        return health_status

    except SQLAlchemyError as e:
        health_status["status"] = "unhealthy"
        health_status["database"]["status"] = "error"
        health_status["database"]["error"] = str(e)
        health_status["database"]["error_type"] = type(e).__name__
        
        return JSONResponse(
            status_code=status.HTTP_503_SERVICE_UNAVAILABLE,
            content=health_status
        )
    except Exception as e:
        health_status["status"] = "unhealthy"
        health_status["database"]["status"] = "error"
        health_status["database"]["error"] = str(e)
        health_status["database"]["error_type"] = type(e).__name__
        
        return JSONResponse(
            status_code=status.HTTP_503_SERVICE_UNAVAILABLE,
            content=health_status
        )