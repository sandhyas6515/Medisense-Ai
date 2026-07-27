from pydantic import BaseModel
from typing import List, Optional, Any

class ChatSessionCreate(BaseModel):
    title: Optional[str] = "Medical Consultation"

class ChatMessageRequest(BaseModel):
    chat_id: str
    message: str

class ChatMessageResponse(BaseModel):
    answer: str
    sources: Optional[List[str]] = []

class ChatSessionOut(BaseModel):
    id: str
    user_id: str
    title: str
    created_at: Optional[str] = None
    messages: Optional[List[Any]] = []
