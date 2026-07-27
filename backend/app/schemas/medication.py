from pydantic import BaseModel
from typing import Optional

class MedicationCreate(BaseModel):
    medicine_name: str
    dosage: str
    frequency: str
    duration: Optional[str] = "30 days"
    reminder: Optional[str] = None

class MedicationUpdate(BaseModel):
    medicine_name: Optional[str] = None
    dosage: Optional[str] = None
    frequency: Optional[str] = None
    duration: Optional[str] = None
    reminder: Optional[str] = None
    status: Optional[str] = None
    taken_today: Optional[bool] = None

class MedicationOut(BaseModel):
    id: str
    user_id: str
    medicine_name: str
    dosage: str
    frequency: str
    duration: str
    reminder: Optional[str] = None
    status: str
    taken_today: bool
    created_at: Optional[str] = None
