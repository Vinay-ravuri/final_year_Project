from fastapi import APIRouter, status
from fastapi.responses import JSONResponse
from sqlalchemy.engine import make_url

from app.core.config import get_settings
from app.database.connection import check_database_connection

router = APIRouter(tags=["Health"])


@router.get(
    "/health",
    summary="Application health check",
    status_code=status.HTTP_200_OK,
)
def health_check() -> dict:
    """Return basic application health status."""
    settings = get_settings()
    return {
        "status": "healthy",
        "application": settings.APP_NAME,
    }


@router.get(
    "/health/database",
    summary="PostgreSQL database health check",
)
def database_health_check():
    """Execute a live PostgreSQL connectivity check (SELECT 1)."""
    settings = get_settings()
    parsed_url = make_url(settings.DATABASE_URL)
    is_connected, error_detail = check_database_connection()

    if is_connected:
        return {
            "status": "connected",
            "database": parsed_url.database,
            "host": parsed_url.host,
            "port": parsed_url.port,
            "driver": parsed_url.drivername,
            "application": settings.APP_NAME,
        }

    return JSONResponse(
        status_code=status.HTTP_503_SERVICE_UNAVAILABLE,
        content={
            "status": "disconnected",
            "database": parsed_url.database,
            "host": parsed_url.host,
            "port": parsed_url.port,
            "driver": parsed_url.drivername,
            "application": settings.APP_NAME,
            "error": error_detail,
        },
    )
