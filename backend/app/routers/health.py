from fastapi import APIRouter
import os
import datetime

router = APIRouter(tags=["Health"])

@router.get("/health")
def health_check():
    groq_key = os.getenv("GROQ_API_KEY")
    gemini_key = os.getenv("GEMINI_API_KEY")
    
    return {
        "status": "healthy",
        "service": "MediSense AI Backend",
        "version": "1.0.0",
        "groq_configured": bool(groq_key and groq_key != "your_groq_api_key_here"),
        "gemini_configured": bool(gemini_key and gemini_key != "MY_GEMINI_API_KEY"),
        "timestamp": datetime.datetime.utcnow().isoformat()
    }
