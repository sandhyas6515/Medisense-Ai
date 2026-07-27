import datetime
from sqlalchemy import Column, String, DateTime, Text, ForeignKey, JSON
from app.database import Base

class Report(Base):
    __tablename__ = "reports"

    id = Column(String, primary_key=True, index=True)
    user_id = Column(String, ForeignKey("users.id"), nullable=False)
    filename = Column(String, nullable=False)
    file_type = Column(String, default="pdf")
    extracted_text = Column(Text, nullable=True)
    parameters = Column(JSON, nullable=True)
    entities = Column(JSON, nullable=True)
    insights = Column(JSON, nullable=True)
    created_at = Column(DateTime, default=datetime.datetime.utcnow)
