from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
import uuid
import datetime
from app.services.groq_service import groq_service

router = APIRouter(prefix="/chat", tags=["Chat"])

chat_sessions_db = {}

class CreateSessionSchema(BaseModel):
    title: str = "Medical Consultation"

class MessageSchema(BaseModel):
    chat_id: str
    message: str

@router.post("/session")
def create_session(body: CreateSessionSchema):
    chat_id = f"chat_{uuid.uuid4().hex[:8]}"
    session = {
        "id": chat_id,
        "userId": "usr_demo",
        "title": body.title,
        "createdAt": datetime.datetime.utcnow().isoformat(),
        "lastUpdated": datetime.datetime.utcnow().isoformat(),
        "messages": [
            {
                "id": f"msg_{uuid.uuid4().hex[:6]}",
                "chatId": chat_id,
                "sender": "assistant",
                "content": "Hello! I am MediSense AI, your personal clinical decision support assistant. How can I help analyze your symptoms, lab reports, or health queries today?",
                "timestamp": datetime.datetime.utcnow().isoformat()
            }
        ]
    }
    chat_sessions_db[chat_id] = session
    return session

@router.get("/{chat_id}")
def get_session(chat_id: str):
    if chat_id not in chat_sessions_db:
        raise HTTPException(status_code=404, detail="Chat session not found")
    return chat_sessions_db[chat_id]

@router.post("/message")
def send_message(body: MessageSchema):
    session = chat_sessions_db.get(body.chat_id)
    if not session:
        # Auto-create session if missing
        session = {
            "id": body.chat_id,
            "userId": "usr_demo",
            "title": "Medical Consultation",
            "createdAt": datetime.datetime.utcnow().isoformat(),
            "lastUpdated": datetime.datetime.utcnow().isoformat(),
            "messages": []
        }
        chat_sessions_db[body.chat_id] = session

    user_msg_id = f"msg_{uuid.uuid4().hex[:6]}"
    user_msg = {
        "id": user_msg_id,
        "chatId": body.chat_id,
        "sender": "user",
        "content": body.message,
        "timestamp": datetime.datetime.utcnow().isoformat()
    }
    session["messages"].append(user_msg)

    # Call Groq service
    ai_result = groq_service.generate_chat_response(body.message)
    
    assistant_msg_id = f"msg_{uuid.uuid4().hex[:6]}"
    assistant_msg = {
        "id": assistant_msg_id,
        "chatId": body.chat_id,
        "sender": "assistant",
        "content": ai_result["answer"],
        "timestamp": datetime.datetime.utcnow().isoformat(),
        "sources": ai_result.get("sources", [])
    }
    session["messages"].append(assistant_msg)
    session["lastUpdated"] = datetime.datetime.utcnow().isoformat()

    return {
        "answer": ai_result["answer"],
        "sources": ai_result.get("sources", []),
        "message": assistant_msg
    }
