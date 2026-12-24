# URBANFLOW AI — Backend Foundation (Stage 1)

Modular FastAPI + PostgreSQL backend foundation prepared for future URBANFLOW AI APIs, authentication, ride management, demand prediction ML models, dynamic pricing, and driver matching.

## Setup

```powershell
cd backend
python -m venv .venv
.\.venv\Scripts\Activate.ps1
pip install -r requirements.txt
```

Copy `.env.example` to `.env` and update `DATABASE_URL` with your local PostgreSQL credentials.

## Run FastAPI Server

```powershell
.\.venv\Scripts\uvicorn app.main:app --reload --host 127.0.0.1 --port 8000
```

## Endpoints (Stage 1)

- `GET /` — API root metadata
- `GET /api/health` — Application health check
- `GET /api/health/database` — Live PostgreSQL connectivity check (`SELECT 1`)
- `GET /docs` — Interactive Swagger UI documentation
- `GET /redoc` — ReDoc API documentation

## Alembic Migrations

Alembic reads `DATABASE_URL` dynamically from `app.core.config` (`backend/.env`). No tables are created in Stage 1.

```powershell
.\.venv\Scripts\alembic current
```
