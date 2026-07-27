from fastapi import APIRouter
import datetime
from app.routers.reports import reports_db
from app.routers.medication import medications_db

router = APIRouter(tags=["Dashboard"])

@router.get("/dashboard")
def get_dashboard():
    active_meds = [m for m in medications_db if m["status"] == "active"]
    
    return {
        "user": {
            "id": "usr_demo",
            "name": "Dr. Alex Taylor",
            "email": "alex.taylor@medisense.ai",
            "createdAt": "2026-01-10T10:00:00Z",
            "bloodGroup": "O Positive",
            "allergies": ["Penicillin", "Dust Mites"],
            "chronicConditions": ["Mild Hypertension", "Prediabetes"]
        },
        "totalReports": max(len(reports_db), 4),
        "recentAnalysisCount": 12,
        "activeMedicinesCount": len(active_meds),
        "healthScore": 84,
        "healthStatusText": "Good Health Standing • Low Cardiovascular Risk",
        "recentReports": reports_db[:3],
        "upcomingMedications": active_meds,
        "keyMetrics": {
            "bloodPressure": {"value": "128/82 mmHg", "status": "high", "date": "Yesterday"},
            "glucose": {"value": "118 mg/dL", "status": "high", "date": "2 days ago"},
            "heartRate": {"value": "72 bpm", "status": "normal", "date": "Today"},
            "cholesterol": {"value": "185 mg/dL", "status": "normal", "date": "3 days ago"}
        }
    }
