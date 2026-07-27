from fastapi import APIRouter, UploadFile, File, Form, HTTPException
import uuid
import datetime
from app.services.ocr_service import ocr_service

router = APIRouter(prefix="/reports", tags=["Reports"])

reports_db = []

@router.post("/upload")
async def upload_report(file: UploadFile = File(None), filename: str = Form(None)):
    fname = filename or (file.filename if file else "Comprehensive_Blood_Panel.pdf")
    extracted_data = ocr_service.extract_medical_parameters("")
    
    report_id = f"rep_{uuid.uuid4().hex[:8]}"
    new_report = {
        "id": report_id,
        "userId": "usr_demo",
        "filename": fname,
        "fileSize": "1.8 MB",
        "fileType": "pdf" if fname.endswith(".pdf") else "image",
        "extractedText": extracted_data["extracted_text"],
        "parameters": extracted_data["parameters"],
        "entities": extracted_data["entities"],
        "insights": extracted_data["insights"],
        "summary": "Extracted 6 clinical parameters from report. Noted mild blood glucose and blood pressure elevation.",
        "riskScore": extracted_data["risk_score"],
        "createdAt": datetime.datetime.utcnow().isoformat()
    }
    reports_db.insert(0, new_report)
    return new_report

@router.get("")
def get_reports():
    if not reports_db:
        # Provide pre-populated sample reports if database is fresh
        data = ocr_service.extract_medical_parameters("")
        sample_report = {
            "id": "rep_cbc_01",
            "userId": "usr_demo",
            "filename": "Metabolic_Panel_Lab_Report.pdf",
            "fileSize": "2.4 MB",
            "fileType": "pdf",
            "extractedText": data["extracted_text"],
            "parameters": data["parameters"],
            "entities": data["entities"],
            "insights": data["insights"],
            "summary": "Routine metabolic panel indicating optimal lipid values and borderline fasting sugar.",
            "riskScore": 28,
            "createdAt": datetime.datetime.utcnow().isoformat()
        }
        reports_db.append(sample_report)
    return reports_db

@router.get("/{report_id}")
def get_report_by_id(report_id: str):
    for rep in reports_db:
        if rep["id"] == report_id:
            return rep
    raise HTTPException(status_code=404, detail="Report not found")
