"""
Main FastAPI application
"""
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.routers import pictures, conversations

app = FastAPI(
    title="Luxembourgish Test Prep API",
    description="API for Luxembourgish language test preparation",
    version="1.0.0"
)

# Configure CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://localhost:3000"],  # React dev server
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include routers
app.include_router(pictures.router)
app.include_router(conversations.router)


@app.get("/")
async def root():
    """Root endpoint"""
    return {
        "message": "Welcome to Luxembourgish Test Prep API",
        "version": "1.0.0",
        "endpoints": {
            "pictures": "/api/pictures",
            "conversations": "/api/conversations",
            "phrases": "/api/conversations/phrases/all"
        }
    }


@app.get("/health")
async def health_check():
    """Health check endpoint"""
    return {"status": "healthy"}
