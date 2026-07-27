from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
from typing import Optional
import uuid
import datetime

router = APIRouter(prefix="/medications", tags=["Medications"])

medications_db = [
    {
        "id": "med_01",
        "userId": "usr_demo",
        "medicineName": "Metformin",
        "dosage": "500 mg",
        "frequency": "Twice daily with meals",
        "duration": "90 days",
        "reminderTime": "08:00 AM, 08:00 PM",
        "status": "active",
        "takenToday": True,
        "createdAt": datetime.datetime.utcnow().isoformat()
    },
    {
        "id": "med_02",
        "userId": "usr_demo",
        "medicineName": "Atorvastatin",
        "dosage": "10 mg",
        "frequency": "Once daily at bedtime",
        "duration": "60 days",
        "reminderTime": "09:30 PM",
        "status": "active",
        "takenToday": False,
        "createdAt": datetime.datetime.utcnow().isoformat()
    },
    {
        "id": "med_03",
        "userId": "usr_demo",
        "medicineName": "Lisinopril",
        "dosage": "5 mg",
        "frequency": "Once daily in the morning",
        "duration": "30 days",
        "reminderTime": "08:00 AM",
        "status": "active",
        "takenToday": True,
        "createdAt": datetime.datetime.utcnow().isoformat()
    }
]

class MedicationCreate(BaseModel):
    medicineName: str
    dosage: str
    frequency: str
    duration: Optional[str] = "30 days"
    reminderTime: Optional[str] = "08:00 AM"

class MedicationUpdate(BaseModel):
    medicineName: Optional[str] = None
    dosage: Optional[str] = None
    frequency: Optional[str] = None
    duration: Optional[str] = None
    reminderTime: Optional[str] = None
    status: Optional[str] = None
    takenToday: Optional[bool] = None

@router.get("")
def get_medications():
    return medications_db

@router.post("")
def add_medication(body: MedicationCreate):
    med_id = f"med_{uuid.uuid4().hex[:6]}"
    new_med = {
        "id": med_id,
        "userId": "usr_demo",
        "medicineName": body.medicineName,
        "dosage": body.dosage,
        "frequency": body.frequency,
        "duration": body.duration or "30 days",
        "reminderTime": body.reminderTime or "08:00 AM",
        "status": "active",
        "takenToday": False,
        "createdAt": datetime.datetime.utcnow().isoformat()
    }
    medications_db.insert(0, new_med)
    return new_med

@router.put("/{med_id}")
def update_medication(med_id: str, body: MedicationUpdate):
    for med in medications_db:
        if med["id"] == med_id:
            if body.medicineName is not None: med["medicineName"] = body.medicineName
            if body.dosage is not None: med["dosage"] = body.dosage
            if body.frequency is not None: med["frequency"] = body.frequency
            if body.duration is not None: med["duration"] = body.duration
            if body.reminderTime is not None: med["reminderTime"] = body.reminderTime
            if body.status is not None: med["status"] = body.status
            if body.takenToday is not None: med["takenToday"] = body.takenToday
            return med
    raise HTTPException(status_code=404, detail="Medication not found")

@router.delete("/{med_id}")
def delete_medication(med_id: str):
    global medications_db
    medications_db = [m for m in medications_db if m["id"] != med_id]
    return {"message": "Medication deleted successfully"}
