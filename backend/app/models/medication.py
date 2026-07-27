import datetime
from sqlalchemy import Column, String, DateTime, ForeignKey, Boolean
from app.database import Base

class Medication(Base):
    __tablename__ = "medications"

    id = Column(String, primary_key=True, index=True)
    user_id = Column(String, ForeignKey("users.id"), nullable=False)
    medicine_name = Column(String, nullable=False)
    dosage = Column(String, nullable=False)
    frequency = Column(String, nullable=False)
    duration = Column(String, default="30 days")
    reminder = Column(String, nullable=True)
    status = Column(String, default="active")
    taken_today = Column(Boolean, default=False)
    created_at = Column(DateTime, default=datetime.datetime.utcnow)
