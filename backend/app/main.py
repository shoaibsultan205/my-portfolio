import logging
from contextlib import asynccontextmanager
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.routes.contact import router as contact_router

# Configure logging style
logging.basicConfig(
    level=logging.INFO,
    format="%(asctime)s [%(levelname)s] %(name)s: %(message)s"
)
logger = logging.getLogger(__name__)

@asynccontextmanager
async def lifespan(app: FastAPI):
    # App startup logic
    logger.info("Initializing Shoaib Sultan's Portfolio Backend API...")
    yield
    # App teardown logic
    logger.info("Tearing down Portfolio Backend API...")

app = FastAPI(
    title="Shoaib Sultan Portfolio API",
    description="Backend API exposing email routing services for Shoaib Sultan's portfolio showcase.",
    version="1.0.0",
    lifespan=lifespan
)

# CORS configurations
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # Allows cross-origins in local docker networking
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Mount Routers
app.include_router(contact_router)

# Health endpoint
@app.get("/health", tags=["health"])
async def health_check():
    """
    Service health check endpoint.
    """
    return {"status": "healthy", "service": "portfolio-api"}
