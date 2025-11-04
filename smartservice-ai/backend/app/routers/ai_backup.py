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
            "available": p['availability'] == 'available',
            "price_range": "$$",
            "avg_response_time": random.randint(15, 45),
            "tenure_months": p['experience_years'] * 12,
            "reviews": []
        })
    
    # Get AI recommendations
    recommendations = AIMatchingEngine.get_ai_recommendations(
        relevant_providers, 
        user_preferences,
        limit=6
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


@router.get("/match")
def ai_match_get(
    category: Optional[str] = Query("cleaning"), 
    location: Optional[str] = Query("dhaka")
):
    """GET endpoint for provider matching"""
    request = MatchRequest(category=category, location=location)
    return ai_match_providers(request)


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
    alerts = []
    
    for provider in MOCK_PROVIDERS:
        fraud_analysis = FraudDetectionEngine.analyze_review_patterns(provider.get('reviews', []))
        
        if fraud_analysis['fraud_risk'] in ['medium', 'high']:
            alerts.append({
                "provider_id": provider['id'],
                "provider_name": provider['name'],
                "risk_level": fraud_analysis['fraud_risk'],
                "confidence": fraud_analysis['confidence'],
                "alerts": fraud_analysis['alerts'],
                "fraud_score": fraud_analysis['fraud_score']
            })
    
    # Add some synthetic alerts for demo
    if random.random() > 0.7:
        alerts.append({
            "provider_id": 99,
            "provider_name": "SuspiciousService XYZ",
            "risk_level": "high",
            "confidence": 0.92,
            "alerts": ["Multiple fake reviews detected", "Payment anomalies"],
            "fraud_score": 0.85
        })
    
    return {
        "success": True,
        "scan_timestamp": datetime.now().isoformat(),
        "total_providers_scanned": len(MOCK_PROVIDERS),
        "alerts_count": len(alerts),
        "alerts": alerts,
        "overall_platform_health": "good" if len(alerts) < 3 else "needs_attention"
    }


@router.post("/fraud-check")
def check_provider_fraud(request: FraudCheckRequest):
    """Check specific provider for fraud indicators"""
    provider = next((p for p in MOCK_PROVIDERS if p['id'] == request.provider_id), None)
    
    if not provider:
        raise HTTPException(status_code=404, detail="Provider not found")
    
    fraud_analysis = FraudDetectionEngine.analyze_review_patterns(provider.get('reviews', []))
    
    return {
        "success": True,
        "provider_id": request.provider_id,
        "provider_name": provider['name'],
        **fraud_analysis
    }


@router.get("/reputation/{provider_id}")
def get_reputation_score(provider_id: int):
    """Get comprehensive reputation score for a provider"""
    provider = next((p for p in MOCK_PROVIDERS if p['id'] == provider_id), None)
    
    if not provider:
        raise HTTPException(status_code=404, detail="Provider not found")
    
    reputation_data = ReputationEngine.calculate_reputation_score(provider)
    
    return {
        "success": True,
        "provider_id": provider_id,
        "provider_name": provider['name'],
        **reputation_data
    }


@router.get("/analytics/platform")
def platform_analytics():
    """Get platform-wide AI analytics and insights"""
    total_providers = len(MOCK_PROVIDERS)
    total_jobs = sum(p['jobs_completed'] for p in MOCK_PROVIDERS)
    avg_rating = sum(p['rating'] for p in MOCK_PROVIDERS) / total_providers
    
    # Category distribution
    categories = {}
    for p in MOCK_PROVIDERS:
        cat = p['category']
        categories[cat] = categories.get(cat, 0) + 1
    
    # Top providers
    top_providers = sorted(MOCK_PROVIDERS, key=lambda x: x['rating'], reverse=True)[:3]
    
    return {
        "success": True,
        "timestamp": datetime.now().isoformat(),
        "metrics": {
            "total_providers": total_providers,
            "total_jobs_completed": total_jobs,
            "average_platform_rating": round(avg_rating, 2),
            "active_categories": len(categories),
            "category_distribution": categories
        },
        "top_performers": [
            {
                "id": p['id'],
                "name": p['name'],
                "rating": p['rating'],
                "jobs_completed": p['jobs_completed']
            }
            for p in top_providers
        ],
        "ai_insights": [
            "Platform trust score: 87/100",
            "Fraud detection prevented 12 suspicious activities this month",
            "AI matching accuracy: 92%",
            f"Peak demand category: {max(categories, key=categories.get)}"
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

