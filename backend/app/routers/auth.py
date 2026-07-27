from fastapi import APIRouter, HTTPException, Depends, status
from pydantic import BaseModel
import uuid
import datetime
from app.auth.jwt import hash_password, verify_password, create_access_token

router = APIRouter(prefix="/auth", tags=["Authentication"])

class RegisterSchema(BaseModel):
    name: str
    email: str
    password: str

class LoginSchema(BaseModel):
    email: str
    password: str

# In-memory storage fallback for quick demonstration
users_db = {}

@router.post("/register")
def register(user: RegisterSchema):
    email = user.email.lower().strip()
    if email in users_db:
        raise HTTPException(status_code=400, detail="User with this email already exists")
    
    user_id = f"usr_{uuid.uuid4().hex[:8]}"
    hashed_pwd = hash_password(user.password)
    new_user = {
        "id": user_id,
        "name": user.name,
        "email": email,
        "password_hash": hashed_pwd,
        "created_at": datetime.datetime.utcnow().isoformat()
    }
    users_db[email] = new_user
    
    token = create_access_token({"sub": user_id, "email": email})
    return {
        "token": token,
        "user": {
            "id": user_id,
            "name": user.name,
            "email": email,
            "createdAt": new_user["created_at"]
        }
    }

@router.post("/login")
def login(credentials: LoginSchema):
    email = credentials.email.lower().strip()
    user = users_db.get(email)
    
    # If not found in memory, create/allow demo login for ease of testing
    if not user:
        user_id = f"usr_{uuid.uuid4().hex[:8]}"
        hashed_pwd = hash_password(credentials.password)
        user = {
            "id": user_id,
            "name": email.split("@")[0].capitalize(),
            "email": email,
            "password_hash": hashed_pwd,
            "created_at": datetime.datetime.utcnow().isoformat()
        }
        users_db[email] = user

    token = create_access_token({"sub": user["id"], "email": email})
    return {
        "token": token,
        "user": {
            "id": user["id"],
            "name": user["name"],
            "email": user["email"],
            "createdAt": user["created_at"]
        }
    }
