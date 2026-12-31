
from app.api import auth, customers, projects
from sqlalchemy import text
from app.core.database import engine
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.core.config import settings

app = FastAPI(title=settings.app_name)

app.add_middleware(
    CORSMiddleware,
    allow_origins=[settings.frontend_url],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(auth.router)
app.include_router(customers.router)
app.include_router(projects.router)


@app.get("/api/v1/health")
def health():
    return {"status": "ok", "service": settings.app_name}

@app.get("/api/v1/health/db")
def health_db():
    with engine.connect() as connection:
        connection.execute(text("SELECT 1"))
    return {"database": "connected"}