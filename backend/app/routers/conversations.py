"""
Conversations API router
"""
from typing import List, Dict
from fastapi import APIRouter, HTTPException
from app.models.schemas import ConversationTopic
from app.data.content import CONVERSATIONS, PHRASES

router = APIRouter(
    prefix="/api/conversations",
    tags=["conversations"]
)


@router.get("/", response_model=List[ConversationTopic])
async def get_conversations():
    """Get all conversation topics"""
    return list(CONVERSATIONS.values())


@router.get("/{topic_id}", response_model=ConversationTopic)
async def get_conversation(topic_id: str):
    """Get a specific conversation topic by ID"""
    if topic_id in CONVERSATIONS:
        return CONVERSATIONS[topic_id]
    raise HTTPException(status_code=404, detail="Conversation topic not found")


@router.get("/phrases/all", response_model=Dict)
async def get_phrases():
    """Get all phrases"""
    return PHRASES
