from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from contextlib import asynccontextmanager

from .routers import ai, providers, users, auth, bookings, admin
from .database import init_db, populate_fake_data, get_db
import os


@asynccontextmanager
async def lifespan(app: FastAPI):
    """Initialize database on startup"""
    db_path = os.path.join(os.path.dirname(__file__), '..', 'smartservice.db')
    
    # Initialize database if it doesn't exist
    if not os.path.exists(db_path):
        print("📊 Initializing database...")
        init_db()
        populate_fake_data()
        print("✅ Database ready!")
    else:
        print("✅ Database found, skipping initialization")
    
    yield
    

app = FastAPI(
    title="SmartService AI Backend",
    description="AI-Powered Service Provider Platform",
    version="1.0.0",
    lifespan=lifespan
)

origins = [
    "http://localhost:5173", 
    "http://localhost:3000",
    "http://127.0.0.1:5173",
    "http://127.0.0.1:3000"
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(ai.router)
app.include_router(providers.router)
app.include_router(users.router)
app.include_router(auth.router)
app.include_router(bookings.router)
app.include_router(admin.router)


@app.get("/")
def root():
    return {
        "message": "SmartService AI Backend API",
        "version": "1.0.0",
        "status": "running",
        "features": [
            "AI-Powered Provider Matching",
            "Demand Forecasting",
            "Fraud Detection",
            "Reputation Scoring",
            "Service Booking System"
        ]
    }


@app.get("/health")
def health_check():
    return {
        "status": "healthy",
        "timestamp": "2025-11-03T00:00:00Z"
    }

