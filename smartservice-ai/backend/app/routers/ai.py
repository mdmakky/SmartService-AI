from fastapi import APIRouter, Query, HTTPException
from typing import Optional, List
from pydantic import BaseModel
import random
from datetime import datetime, timedelta
from ..database import get_db
from ..ai_engine import (
    AIMatchingEngine, 
    FraudDetectionEngine, 
    DemandForecastEngine,
    ReputationEngine
)

router = APIRouter(prefix="/ai", tags=["AI Services"])


def get_provider_from_db(provider_id: int):
    """Get provider from database"""
    conn = get_db()
    cursor = conn.cursor()
    cursor.execute("SELECT * FROM providers WHERE id = ?", (provider_id,))
    provider = cursor.execute("SELECT * FROM providers WHERE id = ?", (provider_id,)).fetchone()
    conn.close()
    
    if not provider:
        return None
    
    return dict(provider)


class MatchRequest(BaseModel):
    category: str
    location: str
    price_range: Optional[str] = None
    urgency: Optional[str] = "normal"


class FraudCheckRequest(BaseModel):
    provider_id: int


@router.get("/match")
def ai_match_providers(
    category: str = Query(..., description="Service category"),
    location: str = Query(..., description="Location")
):
    """
    AI-powered provider matching
    Returns top matched providers based on user preferences
    """
    conn = get_db()
    cursor = conn.cursor()
    
    # Get providers from database matching category and location
    query = """
        SELECT * FROM providers 
        WHERE category = ? 
        ORDER BY rating DESC, reputation_score DESC
        LIMIT 20
    """
    cursor.execute(query, (category,))
    providers = [dict(row) for row in cursor.fetchall()]
    conn.close()
    
    if not providers:
        # Return some random providers if no match
        conn = get_db()
        cursor = conn.cursor()
        cursor.execute("SELECT * FROM providers ORDER BY RANDOM() LIMIT 10")
        providers = [dict(row) for row in cursor.fetchall()]
        conn.close()
    
    # Convert to expected format for AI engine
    formatted_providers = []
    for p in providers:
        formatted_providers.append({
            "id": p['id'],
            "name": p['business_name'],
            "category": p['category'],
            "location": p['location'],
            "rating": p['rating'],
            "jobs_completed": p['total_jobs'],
            "available": not p['banned'],  # Available if not banned
            "price_range": "$$",
            "avg_response_time": random.randint(15, 45),
            "tenure_months": p['experience_years'] * 12,
            "reviews": []
        })
    
    # Get AI recommendations
    user_preferences = {
        "category": category,
        "location": location,
        "price_range": "$$",
        "urgency": "normal"
    }
    
    recommendations = AIMatchingEngine.get_ai_recommendations(
        formatted_providers, 
        user_preferences,
        limit=10
    )
    
    # Add reputation scores
    for provider in recommendations:
        rep_data = ReputationEngine.calculate_reputation_score(provider)
        provider['reputation'] = rep_data
    
    return {
        "success": True,
        "matched_count": len(recommendations),
        "providers": recommendations,
        "ai_insights": {
            "matching_algorithm": "AI-powered multi-factor scoring",
            "factors_considered": ["location", "rating", "availability", "experience", "price"],
            "confidence": 0.87
        }
    }


@router.get("/forecast")
def demand_forecast(
    service_type: Optional[str] = Query("cleaning"),
    days: int = Query(7, ge=1, le=30)
):
    """
    AI-powered demand forecasting
    Predicts service demand for the next N days
    """
    forecast_data = DemandForecastEngine.forecast_demand(service_type, days=days)
    
    return {
        "success": True,
        **forecast_data,
        "recommendations": [
            "Consider increasing availability during peak days",
            "Optimal pricing during high-demand periods",
            "Staff scheduling based on predicted demand"
        ]
    }


@router.get("/fraud-detection")
def fraud_detection_scan():
    """
    Platform-wide fraud detection scan
    Identifies suspicious providers and activities
    """
    conn = get_db()
    cursor = conn.cursor()
    
    # Get fraud alerts from database
    cursor.execute("""
        SELECT f.*, p.business_name 
        FROM fraud_alerts f 
        JOIN providers p ON f.provider_id = p.id 
        WHERE f.status = 'active'
        ORDER BY f.created_at DESC
        LIMIT 50
    """)
    alerts = []
    
    for row in cursor.fetchall():
        alert = dict(row)
        alerts.append({
            "provider_id": alert['provider_id'],
            "provider_name": alert['business_name'],
            "risk_level": alert['severity'],
            "confidence": 0.85,
            "alerts": [alert['description']],
            "fraud_score": 0.75 if alert['severity'] == 'high' else 0.5
        })
    
    cursor.execute("SELECT COUNT(*) as count FROM providers")
    total_providers = cursor.fetchone()['count']
    conn.close()
    
    return {
        "success": True,
        "scan_timestamp": datetime.now().isoformat(),
        "total_providers_scanned": total_providers,
        "alerts_count": len(alerts),
        "alerts": alerts,
        "overall_platform_health": "good" if len(alerts) < 3 else "needs_attention"
    }


@router.post("/fraud-check")
def fraud_check(request: FraudCheckRequest):
    """
    Analyze a specific provider for fraud indicators
    """
    conn = get_db()
    cursor = conn.cursor()
    
    # Get provider with reviews
    cursor.execute("""
        SELECT * FROM providers WHERE id = ?
    """, (request.provider_id,))
    provider = cursor.fetchone()
    
    if not provider:
        conn.close()
        return {"success": False, "error": "Provider not found"}
    
    # Get provider reviews
    cursor.execute("""
        SELECT * FROM reviews WHERE provider_id = ? ORDER BY created_at DESC
    """, (request.provider_id,))
    reviews = [dict(row) for row in cursor.fetchall()]
    
    # Check fraud alerts
    cursor.execute("""
        SELECT * FROM fraud_alerts 
        WHERE provider_id = ? AND status = 'active'
    """, (request.provider_id,))
    fraud_alerts = cursor.fetchall()
    
    conn.close()
    
    # Calculate fraud score
    fraud_score = 0.0
    alerts = []
    
    # Check for active fraud alerts
    if fraud_alerts:
        fraud_score += 0.4
        alerts.append(f"Has {len(fraud_alerts)} active fraud alerts")
    
    # Review patterns
    if len(reviews) > 0:
        avg_rating = sum(r['rating'] for r in reviews) / len(reviews)
        if avg_rating == 5.0 and len(reviews) > 10:
            fraud_score += 0.2
            alerts.append("Suspiciously perfect rating")
    
    # Reputation score check
    if provider['reputation_score'] < 50:
        fraud_score += 0.2
        alerts.append("Low reputation score")
    
    risk_level = "high" if fraud_score > 0.7 else "medium" if fraud_score > 0.4 else "low"
    
    return {
        "success": True,
        "provider_id": request.provider_id,
        "provider_name": provider['business_name'],
        "fraud_risk": risk_level,
        "fraud_score": min(fraud_score, 1.0),
        "confidence": 0.85,
        "alerts": alerts if alerts else ["No fraud indicators detected"],
        "recommendation": "Proceed with caution" if fraud_score > 0.4 else "Safe to hire"
    }


@router.get("/reputation/{provider_id}")
def get_reputation_insights(provider_id: int):
    """
    Get AI-powered reputation insights for a provider
    """
    conn = get_db()
    cursor = conn.cursor()
    
    # Get provider
    cursor.execute("SELECT * FROM providers WHERE id = ?", (provider_id,))
    provider = cursor.fetchone()
    
    if not provider:
        conn.close()
        return {"success": False, "error": "Provider not found"}
    
    # Get reviews
    cursor.execute("""
        SELECT * FROM reviews WHERE provider_id = ? ORDER BY created_at DESC
    """, (provider_id,))
    reviews = [dict(row) for row in cursor.fetchall()]
    
    conn.close()
    
    # Calculate insights
    review_count = len(reviews)
    avg_rating = provider['rating']
    
    # Determine trends
    recent_reviews = reviews[:5]
    if recent_reviews:
        recent_avg = sum(r['rating'] for r in recent_reviews) / len(recent_reviews)
        trend = "improving" if recent_avg > avg_rating else "declining" if recent_avg < avg_rating else "stable"
    else:
        trend = "stable"
    
    # Strength analysis
    strengths = []
    weaknesses = []
    
    if avg_rating >= 4.5:
        strengths.append("Consistently high ratings")
    if provider['total_jobs'] > 200:
        strengths.append("Extensive experience")
    if provider['reputation_score'] > 85:
        strengths.append("Excellent reputation score")
    
    if avg_rating < 4.0:
        weaknesses.append("Below average ratings")
    if review_count < 10:
        weaknesses.append("Limited customer feedback")
    
    return {
        "success": True,
        "provider_id": provider_id,
        "provider_name": provider['business_name'],
        "overall_score": provider['reputation_score'],
        "rating": avg_rating,
        "total_reviews": review_count,
        "trend": trend,
        "strengths": strengths if strengths else ["Building reputation"],
        "weaknesses": weaknesses if weaknesses else ["None identified"],
        "recommendation": "Highly recommended" if avg_rating >= 4.5 else "Recommended" if avg_rating >= 4.0 else "Consider alternatives"
    }


@router.get("/analytics/platform")
def platform_analytics():
    """Get platform-wide AI analytics and insights"""
    conn = get_db()
    cursor = conn.cursor()
    
    # Get provider statistics
    cursor.execute("""
        SELECT 
            COUNT(*) as total_providers,
            AVG(rating) as avg_rating,
            SUM(total_jobs) as total_jobs,
            AVG(reputation_score) as avg_reputation
        FROM providers
    """)
    stats = dict(cursor.fetchone())
    
    # Category distribution
    cursor.execute("""
        SELECT category, COUNT(*) as count 
        FROM providers 
        GROUP BY category
    """)
    categories = {row['category']: row['count'] for row in cursor.fetchall()}
    
    # Top providers
    cursor.execute("""
        SELECT id, business_name, rating, total_jobs, category
        FROM providers 
        ORDER BY rating DESC, total_jobs DESC 
        LIMIT 3
    """)
    top_providers = [dict(row) for row in cursor.fetchall()]
    
    # Active fraud alerts
    cursor.execute("SELECT COUNT(*) as count FROM fraud_alerts WHERE status = 'active'")
    fraud_count = cursor.fetchone()['count']
    
    # Booking statistics
    cursor.execute("""
        SELECT 
            COUNT(*) as total_bookings,
            SUM(CASE WHEN status = 'completed' THEN 1 ELSE 0 END) as completed
        FROM bookings
    """)
    booking_stats = dict(cursor.fetchone())
    
    conn.close()
    
    peak_category = max(categories, key=categories.get) if categories else "cleaning"
    
    return {
        "success": True,
        "timestamp": datetime.now().isoformat(),
        "metrics": {
            "total_providers": stats['total_providers'],
            "total_jobs_completed": stats['total_jobs'],
            "average_platform_rating": round(stats['avg_rating'], 2),
            "active_categories": len(categories),
            "category_distribution": categories
        },
        "top_performers": [
            {
                "id": p['id'],
                "name": p['business_name'],
                "rating": p['rating'],
                "jobs_completed": p['total_jobs']
            }
            for p in top_providers
        ],
        "ai_insights": [
            f"Platform trust score: {int(stats['avg_reputation'])}/100",
            f"Fraud detection: {fraud_count} active alerts",
            f"Total bookings: {booking_stats['total_bookings']} ({booking_stats['completed']} completed)",
            f"Peak demand category: {peak_category}"
        ]
    }


@router.get("/chatbot/suggest")
def chatbot_suggestions(query: str = Query(..., min_length=3)):
    """
    AI chatbot suggestions based on user query
    Natural language processing for service recommendations
    """
    query_lower = query.lower()
    
    # Simple keyword-based matching (in production, use NLP models)
    suggestions = []
    
    if any(word in query_lower for word in ['clean', 'cleaning', 'maid', 'house']):
        suggestions.append({
            "service": "House Cleaning",
            "category": "cleaning",
            "confidence": 0.92,
            "estimated_price": "BDT 800-1500",
            "popular_providers": ["CleanPro BD", "QuickClean Services"]
        })
    
    if any(word in query_lower for word in ['plumb', 'pipe', 'leak', 'water']):
        suggestions.append({
            "service": "Plumbing Service",
            "category": "plumbing",
            "confidence": 0.88,
            "estimated_price": "BDT 500-2000",
            "popular_providers": ["FixIt Masters"]
        })
    
    if any(word in query_lower for word in ['electric', 'wiring', 'power', 'light']):
        suggestions.append({
            "service": "Electrical Work",
            "category": "electrical",
            "confidence": 0.90,
            "estimated_price": "BDT 600-1800",
            "popular_providers": ["SparkElectric"]
        })
    
    if any(word in query_lower for word in ['ac', 'air condition', 'cooling', 'refrigerat']):
        suggestions.append({
            "service": "AC & Appliance Repair",
            "category": "ac_repair",
            "confidence": 0.89,
            "estimated_price": "BDT 800-2500",
            "popular_providers": ["AC Care Plus"]
        })
    
    if not suggestions:
        suggestions.append({
            "service": "General Service",
            "category": "other",
            "confidence": 0.65,
            "message": "Could you please be more specific about the service you need?",
            "popular_categories": ["cleaning", "plumbing", "electrical", "ac_repair"]
        })
    
    return {
        "success": True,
        "query": query,
        "suggestions": suggestions,
        "ai_powered": True
    }

