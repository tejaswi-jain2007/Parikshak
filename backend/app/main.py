from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from contextlib import asynccontextmanager

from app.config.settings import settings
from app.db.session import engine, Base, AsyncSessionLocal
import app.models.models  # Ensure all SQLAlchemy models are registered on Base.metadata
from app.api.v1.handwriting import router as handwriting_router, seed_40_writers
from app.api.v1.exams import router as exams_router
from app.api.v1.evaluations import router as evaluations_router
from app.api.v1.anomalies import router as anomalies_router
from app.api.v1.memory import router as memory_router
from app.api.v1.analytics import router as analytics_router
from app.api.v1.boards import router as boards_router
from app.api.v1.reevaluations import router as reevaluations_router

@asynccontextmanager
async def lifespan(app: FastAPI):
    # Initialize DB Schema on Startup
    async with engine.begin() as conn:
        await conn.run_sync(Base.metadata.create_all)
        
    yield
    # Shutdown
    await engine.dispose()

app = FastAPI(
    title=settings.PROJECT_NAME,
    version=settings.VERSION,
    description="Production-grade AI-First Examination Evaluation & Quality Assurance Engine",
    lifespan=lifespan,
    docs_url="/docs",
    redoc_url="/redoc"
)

# CORS Middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.CORS_ORIGINS,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Mount API Routers
app.include_router(handwriting_router, prefix=settings.API_V1_STR)
app.include_router(exams_router, prefix=settings.API_V1_STR)
app.include_router(evaluations_router, prefix=settings.API_V1_STR)
app.include_router(anomalies_router, prefix=settings.API_V1_STR)
app.include_router(memory_router, prefix=settings.API_V1_STR)
app.include_router(analytics_router, prefix=settings.API_V1_STR)
app.include_router(boards_router, prefix=settings.API_V1_STR)
app.include_router(reevaluations_router, prefix=settings.API_V1_STR)

@app.get("/")
@app.get("/health")
@app.get("/api/backend-health")
async def root():
    return {
        "platform": "PARIKSHAK — AI-First Examination Evaluation Engine",
        "status": "OPERATIONAL",
        "version": settings.VERSION,
        "docs": "/docs",
        "core_pipeline": [
            "Handwriting Preprocessing (OpenCV)",
            "40-Writer Dataset Adaptation (Train: 1-30, Val: 31-35, Test: 36-40)",
            "Microsoft TrOCR + OCR Ensemble",
            "Deterministic SymPy Mathematical Verification",
            "SI Unit & Dimensional Engine",
            "Multi-Agent Evaluation (Content, Reasoning, Verifier, Judge)",
            "AI Quality Assurance & Unchecked Answer Detection",
            "Institutional Digital Examiner Memory"
        ]
    }

if __name__ == "__main__":
    import uvicorn
    uvicorn.run("app.main:app", host="0.0.0.0", port=8000, reload=True)
