from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
from typing import Optional
from ..database import get_db

router = APIRouter(prefix="/admin", tags=["Admin"])


class BanRequest(BaseModel):
    banned: bool
    reason: Optional[str] = None


@router.get("/stats")
def get_admin_stats():
    """Get comprehensive system statistics for admin dashboard"""
    conn = get_db()
    cursor = conn.cursor()
    
    # User statistics
    cursor.execute("SELECT COUNT(*) as count FROM users WHERE role = 'user'")
    total_users = cursor.fetchone()['count']
    
    cursor.execute("SELECT COUNT(*) as count FROM users WHERE role = 'user' AND banned = 1")
    banned_users = cursor.fetchone()['count']
    
    # Provider statistics
    cursor.execute("SELECT COUNT(*) as count FROM providers")
    total_providers = cursor.fetchone()['count']
    
    cursor.execute("SELECT COUNT(*) as count FROM providers WHERE banned = 1")
    banned_providers = cursor.fetchone()['count']
    
    cursor.execute("SELECT AVG(rating) as avg_rating FROM providers WHERE banned = 0")
    avg_provider_rating = cursor.fetchone()['avg_rating'] or 0
    
    # Booking statistics
    cursor.execute("""
        SELECT 
            COUNT(*) as total,
            SUM(CASE WHEN status = 'pending' THEN 1 ELSE 0 END) as pending,
            SUM(CASE WHEN status = 'confirmed' THEN 1 ELSE 0 END) as confirmed,
            SUM(CASE WHEN status = 'in_progress' THEN 1 ELSE 0 END) as in_progress,
            SUM(CASE WHEN status = 'completed' THEN 1 ELSE 0 END) as completed,
            SUM(CASE WHEN status = 'cancelled' THEN 1 ELSE 0 END) as cancelled,
            COALESCE(SUM(price), 0) as total_revenue
        FROM bookings
    """)
    booking_stats = dict(cursor.fetchone())
    
    # Fraud alerts
    cursor.execute("SELECT COUNT(*) as count FROM fraud_alerts WHERE status = 'active'")
    active_fraud_alerts = cursor.fetchone()['count']
    
    # Recent activity
    cursor.execute("""
        SELECT COUNT(*) as count FROM bookings 
        WHERE DATE(created_at) = DATE('now')
    """)
    today_bookings = cursor.fetchone()['count']
    
    cursor.execute("""
        SELECT COUNT(*) as count FROM users 
        WHERE DATE(created_at) = DATE('now')
    """)
    today_signups = cursor.fetchone()['count']
    
    conn.close()
    
    return {
        "success": True,
        "users": {
            "total": total_users,
            "banned": banned_users,
            "active": total_users - banned_users
        },
        "providers": {
            "total": total_providers,
            "banned": banned_providers,
            "active": total_providers - banned_providers,
            "avg_rating": round(avg_provider_rating, 2)
        },
        "bookings": {
            "total": booking_stats['total'],
            "pending": booking_stats['pending'],
            "confirmed": booking_stats['confirmed'],
            "in_progress": booking_stats['in_progress'],
            "completed": booking_stats['completed'],
            "cancelled": booking_stats['cancelled'],
            "total_revenue": booking_stats['total_revenue'] or 0
        },
        "security": {
            "fraud_alerts": active_fraud_alerts
        },
        "today": {
            "bookings": today_bookings,
            "signups": today_signups
        }
    }


@router.get("/users/all")
def get_all_users():
    """Get all users with their details for admin management"""
    conn = get_db()
    cursor = conn.cursor()
    
    cursor.execute("""
        SELECT 
            u.id, u.name, u.email, u.phone, u.address, u.role, 
            u.banned, u.created_at,
            COUNT(DISTINCT b.id) as total_bookings
        FROM users u
        LEFT JOIN bookings b ON u.id = b.user_id
        WHERE u.role = 'user'
        GROUP BY u.id
        ORDER BY u.created_at DESC
    """)
    
    users = [dict(row) for row in cursor.fetchall()]
    conn.close()
    
    return {
        "success": True,
        "count": len(users),
        "users": users
    }


@router.get("/providers/all")
def get_all_providers():
    """Get all providers with their details for admin management"""
    conn = get_db()
    cursor = conn.cursor()
    
    cursor.execute("""
        SELECT 
            p.*,
            COUNT(DISTINCT b.id) as total_bookings,
            COUNT(DISTINCT r.id) as total_reviews
        FROM providers p
        LEFT JOIN bookings b ON p.id = b.provider_id
        LEFT JOIN reviews r ON p.id = r.provider_id
        GROUP BY p.id
        ORDER BY p.created_at DESC
    """)
    
    providers = [dict(row) for row in cursor.fetchall()]
    conn.close()
    
    return {
        "success": True,
        "count": len(providers),
        "providers": providers
    }


@router.put("/users/{user_id}/ban")
def ban_unban_user(user_id: int, request: BanRequest):
    """Ban or unban a user"""
    conn = get_db()
    cursor = conn.cursor()
    
    # Check if user exists
    cursor.execute("SELECT id, name, role FROM users WHERE id = ?", (user_id,))
    user = cursor.fetchone()
    
    if not user:
        conn.close()
        raise HTTPException(status_code=404, detail="User not found")
    
    if user['role'] == 'admin':
        conn.close()
        raise HTTPException(status_code=403, detail="Cannot ban admin users")
    
    # Update ban status
    cursor.execute("""
        UPDATE users 
        SET banned = ? 
        WHERE id = ?
    """, (1 if request.banned else 0, user_id))
    
    conn.commit()
    conn.close()
    
    action = "banned" if request.banned else "unbanned"
    return {
        "success": True,
        "message": f"User '{user['name']}' has been {action}",
        "user_id": user_id,
        "banned": request.banned
    }


@router.put("/providers/{provider_id}/ban")
def ban_unban_provider(provider_id: int, request: BanRequest):
    """Ban or unban a provider"""
    conn = get_db()
    cursor = conn.cursor()
    
    # Check if provider exists
    cursor.execute("SELECT id, business_name FROM providers WHERE id = ?", (provider_id,))
    provider = cursor.fetchone()
    
    if not provider:
        conn.close()
        raise HTTPException(status_code=404, detail="Provider not found")
    
    # Update ban status
    cursor.execute("""
        UPDATE providers 
        SET banned = ? 
        WHERE id = ?
    """, (1 if request.banned else 0, provider_id))
    
    conn.commit()
    conn.close()
    
    action = "banned" if request.banned else "unbanned"
    return {
        "success": True,
        "message": f"Provider '{provider['business_name']}' has been {action}",
        "provider_id": provider_id,
        "banned": request.banned
    }


@router.get("/fraud-alerts")
def get_fraud_alerts():
    """Get all fraud alerts for admin review"""
    conn = get_db()
    cursor = conn.cursor()
    
    cursor.execute("""
        SELECT f.*, p.business_name, p.rating
        FROM fraud_alerts f
        JOIN providers p ON f.provider_id = p.id
        ORDER BY 
            CASE f.severity 
                WHEN 'high' THEN 1 
                WHEN 'medium' THEN 2 
                ELSE 3 
            END,
            f.created_at DESC
    """)
    
    alerts = [dict(row) for row in cursor.fetchall()]
    conn.close()
    
    return {
        "success": True,
        "count": len(alerts),
        "alerts": alerts
    }
