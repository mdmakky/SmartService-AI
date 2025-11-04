from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
from typing import Optional, List
from datetime import datetime, timedelta
import random
from ..database import get_db

router = APIRouter(prefix="/bookings", tags=["Bookings"])


class BookingCreate(BaseModel):
    provider_id: int
    user_id: int
    service_type: str
    scheduled_date: str
    scheduled_time: str
    location: str
    description: Optional[str] = None
    estimated_price: Optional[float] = None


class BookingUpdate(BaseModel):
    status: str  # pending, confirmed, in_progress, completed, cancelled


@router.post("/create")
def create_booking(booking: BookingCreate):
    """Create a new service booking"""
    conn = get_db()
    cursor = conn.cursor()
    
    # Verify provider exists
    cursor.execute("SELECT id FROM providers WHERE id = ?", (booking.provider_id,))
    if not cursor.fetchone():
        conn.close()
        raise HTTPException(status_code=404, detail="Provider not found")
    
    # Verify user exists
    cursor.execute("SELECT id FROM users WHERE id = ?", (booking.user_id,))
    if not cursor.fetchone():
        conn.close()
        raise HTTPException(status_code=404, detail="User not found")
    
    # Create booking
    estimated_price = booking.estimated_price or random.randint(500, 2000)
    cursor.execute("""
        INSERT INTO bookings (
            provider_id, user_id, service_type, scheduled_date, 
            scheduled_time, location, description, estimated_price, status
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, 'pending')
    """, (
        booking.provider_id, booking.user_id, booking.service_type,
        booking.scheduled_date, booking.scheduled_time, booking.location,
        booking.description, estimated_price
    ))
    
    booking_id = cursor.lastrowid
    conn.commit()
    
    # Get the created booking
    cursor.execute("SELECT * FROM bookings WHERE id = ?", (booking_id,))
    new_booking = dict(cursor.fetchone())
    conn.close()
    
    return {
        "success": True,
        "message": "Booking created successfully",
        "booking": new_booking
    }


@router.get("/user/{user_id}")
def get_user_bookings(user_id: int):
    """Get all bookings for a user"""
    conn = get_db()
    cursor = conn.cursor()
    
    cursor.execute("""
        SELECT b.*, p.business_name as provider_name, p.rating as provider_rating
        FROM bookings b
        JOIN providers p ON b.provider_id = p.id
        WHERE b.user_id = ?
        ORDER BY b.created_at DESC
    """, (user_id,))
    
    bookings = [dict(row) for row in cursor.fetchall()]
    conn.close()
    
    return {
        "success": True,
        "count": len(bookings),
        "bookings": bookings
    }


@router.get("/provider/{provider_id}")
def get_provider_bookings(provider_id: int):
    """Get all bookings for a provider"""
    conn = get_db()
    cursor = conn.cursor()
    
    cursor.execute("""
        SELECT b.*, u.name as user_name, u.email as user_email
        FROM bookings b
        JOIN users u ON b.user_id = u.id
        WHERE b.provider_id = ?
        ORDER BY b.created_at DESC
    """, (provider_id,))
    
    bookings = [dict(row) for row in cursor.fetchall()]
    conn.close()
    
    return {
        "success": True,
        "count": len(bookings),
        "bookings": bookings
    }


@router.put("/{booking_id}")
def update_booking_status(booking_id: int, update: BookingUpdate):
    """Update booking status"""
    conn = get_db()
    cursor = conn.cursor()
    
    # Check if booking exists
    cursor.execute("SELECT * FROM bookings WHERE id = ?", (booking_id,))
    booking = cursor.fetchone()
    
    if not booking:
        conn.close()
        raise HTTPException(status_code=404, detail="Booking not found")
    
    # Update status
    cursor.execute("""
        UPDATE bookings 
        SET status = ?, updated_at = CURRENT_TIMESTAMP 
        WHERE id = ?
    """, (update.status, booking_id))
    
    conn.commit()
    
    # Get updated booking
    cursor.execute("SELECT * FROM bookings WHERE id = ?", (booking_id,))
    updated_booking = dict(cursor.fetchone())
    conn.close()
    
    return {
        "success": True,
        "message": f"Booking status updated to {update.status}",
        "booking": updated_booking
    }


@router.get("/stats")
def get_booking_stats():
    """Get booking statistics"""
    conn = get_db()
    cursor = conn.cursor()
    
    cursor.execute("SELECT COUNT(*) as count FROM bookings")
    total_bookings = cursor.fetchone()['count']
    
    cursor.execute("""
        SELECT status, COUNT(*) as count 
        FROM bookings 
        GROUP BY status
    """)
    status_breakdown = {row['status']: row['count'] for row in cursor.fetchall()}
    
    cursor.execute("""
        SELECT * FROM bookings 
        ORDER BY created_at DESC 
        LIMIT 5
    """)
    recent_bookings = [dict(row) for row in cursor.fetchall()]
    
    conn.close()
    
    return {
        "success": True,
        "total_bookings": total_bookings,
        "status_breakdown": status_breakdown,
        "recent_bookings": recent_bookings
    }

