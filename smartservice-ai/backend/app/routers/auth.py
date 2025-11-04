from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
from ..database import get_db
import hashlib

router = APIRouter()


class LoginRequest(BaseModel):
    email: str
    password: str
    user_type: str  # 'user', 'provider', 'admin'


class RegisterRequest(BaseModel):
    name: str
    email: str
    password: str
    phone: str = None
    address: str = None


def hash_password(password: str) -> str:
    """Simple password hashing for demo (use bcrypt in production)"""
    return hashlib.sha256(password.encode()).hexdigest()


@router.post("/auth/login")
def login(payload: LoginRequest):
    """Authenticate user and return user details"""
    conn = get_db()
    cursor = conn.cursor()
    
    # Hash the password
    password_hash = hash_password(payload.password)
    
    # Check in users table
    cursor.execute("""
        SELECT id, name, email, role, created_at 
        FROM users 
        WHERE email = ? AND password_hash = ?
    """, (payload.email, password_hash))
    
    user = cursor.fetchone()
    conn.close()
    
    if not user:
        raise HTTPException(status_code=401, detail="Invalid email or password")
    
    user_dict = dict(user)
    
    # Verify user type matches role
    if payload.user_type != user_dict['role']:
        raise HTTPException(
            status_code=403, 
            detail=f"This account is registered as {user_dict['role']}, not {payload.user_type}"
        )
    
    return {
        "success": True,
        "access_token": f"token-{user_dict['id']}-{user_dict['role']}",
        "token_type": "bearer",
        "user": {
            "id": user_dict['id'],
            "name": user_dict['name'],
            "email": user_dict['email'],
            "role": user_dict['role']
        }
    }


@router.post("/auth/register")
def register(payload: RegisterRequest):
    """Register a new user"""
    conn = get_db()
    cursor = conn.cursor()
    
    # Check if email already exists
    cursor.execute("SELECT id FROM users WHERE email = ?", (payload.email,))
    if cursor.fetchone():
        conn.close()
        raise HTTPException(status_code=400, detail="Email already registered")
    
    # Hash password
    password_hash = hash_password(payload.password)
    
    # Insert new user
    cursor.execute("""
        INSERT INTO users (name, email, password_hash, phone, address, role)
        VALUES (?, ?, ?, ?, ?, 'user')
    """, (payload.name, payload.email, password_hash, payload.phone, payload.address))
    
    user_id = cursor.lastrowid
    conn.commit()
    conn.close()
    
    return {
        "success": True,
        "message": "Registration successful",
        "user": {
            "id": user_id,
            "name": payload.name,
            "email": payload.email,
            "role": "user"
        }
    }

