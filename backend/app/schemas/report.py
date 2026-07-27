from pydantic import BaseModel
from typing import List, Optional, Any

class ReportCreate(BaseModel):
    filename: str
    extracted_text: Optional[str] = ""

class ReportOut(BaseModel):
    id: str
    user_id: str
    filename: str
    file_type: Optional[str] = "pdf"
    extracted_text: Optional[str] = ""
    parameters: Optional[List[Any]] = []
    entities: Optional[List[Any]] = []
    insights: Optional[List[Any]] = []
    created_at: Optional[str] = None
