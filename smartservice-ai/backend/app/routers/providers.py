from fastapi import APIRouter, HTTPException, Query
from typing import Optional
from ..database import get_db

router = APIRouter()


@router.get("/providers")
def list_providers(
    category: Optional[str] = None,
    min_rating: Optional[float] = None,
    limit: int = Query(default=50, le=100)
):
    """List all providers with optional filtering"""
    conn = get_db()
    cursor = conn.cursor()
    
    query = "SELECT * FROM providers WHERE 1=1"
    params = []
    
    if category:
        query += " AND category = ?"
        params.append(category)
    
    if min_rating:
        query += " AND rating >= ?"
        params.append(min_rating)
    
    query += " ORDER BY rating DESC, total_jobs DESC LIMIT ?"
    params.append(limit)
    
    cursor.execute(query, params)
    providers = [dict(row) for row in cursor.fetchall()]
    conn.close()
    
    return {
        "success": True,
        "count": len(providers),
        "providers": providers
    }


@router.get("/providers/{provider_id}")
def get_provider(provider_id: int):
    """Get detailed provider information"""
    conn = get_db()
    cursor = conn.cursor()
    
    # Get provider details
    cursor.execute("SELECT * FROM providers WHERE id = ?", (provider_id,))
    provider = cursor.fetchone()
    
    if not provider:
        conn.close()
        raise HTTPException(status_code=404, detail="Provider not found")
    
    provider_dict = dict(provider)
    
    # Get provider reviews
    cursor.execute("""
        SELECT r.*, u.name as user_name 
        FROM reviews r
        JOIN users u ON r.user_id = u.id
        WHERE r.provider_id = ?
        ORDER BY r.created_at DESC
        LIMIT 10
    """, (provider_id,))
    
    reviews = [dict(row) for row in cursor.fetchall()]
    
    # Get booking statistics
    cursor.execute("""
        SELECT 
            COUNT(*) as total_bookings,
            SUM(CASE WHEN status = 'completed' THEN 1 ELSE 0 END) as completed_bookings
        FROM bookings
        WHERE provider_id = ?
    """, (provider_id,))
    
    booking_stats = dict(cursor.fetchone())
    conn.close()
    
    return {
        "success": True,
        "provider": provider_dict,
        "reviews": reviews,
        "booking_stats": booking_stats
    }

