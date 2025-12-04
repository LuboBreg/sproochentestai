"""
Pictures API router
"""
from typing import List
from fastapi import APIRouter
from app.models.schemas import Picture
from app.data.content import PICTURES

router = APIRouter(
    prefix="/api/pictures",
    tags=["pictures"]
)


@router.get("/", response_model=List[Picture])
async def get_pictures():
    """Get all picture descriptions"""
    return PICTURES


@router.get("/{picture_id}", response_model=Picture)
async def get_picture(picture_id: int):
    """Get a specific picture by ID"""
    if 0 <= picture_id < len(PICTURES):
        return PICTURES[picture_id]
    return {"error": "Picture not found"}
