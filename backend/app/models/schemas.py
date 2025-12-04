"""
Pydantic models for API data validation
"""
from typing import List
from pydantic import BaseModel


class Picture(BaseModel):
    """Picture description model"""
    title: str
    subtitle: str
    description: str


class ConversationTopic(BaseModel):
    """Conversation topic model"""
    id: str
    title: str
    sample: str
    questions: List[str]


class Phrase(BaseModel):
    """Phrase model"""
    category: str
    phrases: List[dict]
