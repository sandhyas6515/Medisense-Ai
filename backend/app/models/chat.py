import datetime
from sqlalchemy import Column, String, DateTime, Text, ForeignKey, JSON
from app.database import Base

class ChatSession(Base):
    __tablename__ = "chats"

    id = Column(String, primary_key=True, index=True)
    user_id = Column(String, ForeignKey("users.id"), nullable=False)
    title = Column(String, default="Medical Consultation")
    created_at = Column(DateTime, default=datetime.datetime.utcnow)
    messages = Column(JSON, default=list)
