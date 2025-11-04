from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
from typing import Optional
from ..database import get_db

router = APIRouter()


class UserUpdate(BaseModel):
    name: Optional[str] = None
    phone: Optional[str] = None
    address: Optional[str] = None


@router.get("/users")
def list_users():
    """Get user and provider statistics"""
    conn = get_db()
    cursor = conn.cursor()
    
    cursor.execute("SELECT COUNT(*) as count FROM users WHERE role = 'user'")
    total_users = cursor.fetchone()['count']
    
    cursor.execute("SELECT COUNT(*) as count FROM providers")
    total_providers = cursor.fetchone()['count']
    
    cursor.execute("SELECT COUNT(*) as count FROM users WHERE role = 'admin'")
    total_admins = cursor.fetchone()['count']
    
    conn.close()
    
    return {
        "success": True,
        "total_users": total_users,
        "total_providers": total_providers,
        "total_admins": total_admins
    }


@router.get("/users/{user_id}")
def get_user(user_id: int):
    """Get user profile"""
    conn = get_db()
    cursor = conn.cursor()
    
    cursor.execute("""
        SELECT id, name, email, phone, address, role, created_at 
        FROM users 
        WHERE id = ?
    """, (user_id,))
    
    user = cursor.fetchone()
    conn.close()
    
    if not user:
        raise HTTPException(status_code=404, detail="User not found")
    
    return {
        "success": True,
        "user": dict(user)
    }


@router.put("/users/{user_id}")
def update_user(user_id: int, update: UserUpdate):
    """Update user profile"""
    conn = get_db()
    cursor = conn.cursor()
    
    # Check if user exists
    cursor.execute("SELECT id FROM users WHERE id = ?", (user_id,))
    if not cursor.fetchone():
        conn.close()
        raise HTTPException(status_code=404, detail="User not found")
    
    # Build update query dynamically
    updates = []
    values = []
    
    if update.name:
        updates.append("name = ?")
        values.append(update.name)
    if update.phone:
        updates.append("phone = ?")
        values.append(update.phone)
    if update.address:
        updates.append("address = ?")
        values.append(update.address)
    
    if not updates:
        conn.close()
        raise HTTPException(status_code=400, detail="No fields to update")
    
    values.append(user_id)
    query = f"UPDATE users SET {', '.join(updates)} WHERE id = ?"
    
    cursor.execute(query, values)
    conn.commit()
    
    # Get updated user
    cursor.execute("""
        SELECT id, name, email, phone, address, role, created_at 
        FROM users 
        WHERE id = ?
    """, (user_id,))
    
    updated_user = dict(cursor.fetchone())
    conn.close()
    
    return {
        "success": True,
        "message": "User profile updated",
        "user": updated_user
    }

