"""
AI Engine for SmartService AI
Implements core AI features: matching algorithm, fraud detection, demand forecasting
"""
import random
import math
from datetime import datetime, timedelta
from typing import List, Dict, Any
import numpy as np


class AIMatchingEngine:
    """AI-powered service provider matching algorithm"""
    
    @staticmethod
    def calculate_match_score(provider: Dict, user_preferences: Dict) -> float:
        """
        Calculate match score based on multiple factors:
        - Location proximity
        - Service category match
        - Rating history
        - Availability
        - Price range compatibility
        """
        score = 0.0
        
        # Category match (30% weight)
        if provider.get('category') == user_preferences.get('category'):
            score += 30.0
        
        # Location proximity (25% weight)
        location_score = AIMatchingEngine._calculate_location_score(
            provider.get('location'), 
            user_preferences.get('location')
        )
        score += location_score * 25
        
        # Rating weight (25% weight)
        rating = provider.get('rating', 0)
        score += (rating / 5.0) * 25
        
        # Availability (10% weight)
        if provider.get('available', True):
            score += 10.0
        
        # Completed jobs bonus (10% weight)
        jobs_completed = provider.get('jobs_completed', 0)
        score += min(jobs_completed / 100.0, 1.0) * 10
        
        return round(score, 2)
    
    @staticmethod
    def _calculate_location_score(provider_location: str, user_location: str) -> float:
        """Calculate location proximity score"""
        if not provider_location or not user_location:
            return 0.5
        
        # Simple string matching for demo (in production, use geocoding)
        if provider_location.lower() == user_location.lower():
            return 1.0
        elif any(word in provider_location.lower() for word in user_location.lower().split()):
            return 0.7
        else:
            return 0.3
    
    @staticmethod
    def get_ai_recommendations(providers: List[Dict], user_preferences: Dict, limit: int = 10) -> List[Dict]:
        """Get top AI-recommended providers"""
        scored_providers = []
        
        for provider in providers:
            score = AIMatchingEngine.calculate_match_score(provider, user_preferences)
            provider_copy = provider.copy()
            provider_copy['ai_match_score'] = score
            scored_providers.append(provider_copy)
        
        # Sort by score descending
        scored_providers.sort(key=lambda x: x['ai_match_score'], reverse=True)
        
        return scored_providers[:limit]


class FraudDetectionEngine:
    """AI-powered fraud detection system"""
    
    @staticmethod
    def analyze_review_patterns(reviews: List[Dict]) -> Dict[str, Any]:
        """Analyze reviews for suspicious patterns"""
        if not reviews:
            return {"fraud_risk": "low", "confidence": 0.9, "alerts": []}
        
        alerts = []
        fraud_score = 0.0
        
        # Check for review clustering (many reviews in short time)
        if len(reviews) > 20:
            time_span = FraudDetectionEngine._get_time_span(reviews)
            if time_span < 7:  # Many reviews in less than a week
                alerts.append("Suspicious review clustering detected")
                fraud_score += 0.3
        
        # Check for rating anomalies
        ratings = [r.get('rating', 0) for r in reviews]
        if ratings:
            avg_rating = sum(ratings) / len(ratings)
            if avg_rating > 4.8:  # Unnaturally high
                alerts.append("Suspiciously high average rating")
                fraud_score += 0.2
            
            # Check variance
            variance = np.var(ratings) if len(ratings) > 1 else 0
            if variance < 0.1:  # Too uniform
                alerts.append("Reviews lack natural variance")
                fraud_score += 0.25
        
        # Check for repeated text patterns
        review_texts = [r.get('text', '') for r in reviews]
        if FraudDetectionEngine._has_duplicate_patterns(review_texts):
            alerts.append("Duplicate review content detected")
            fraud_score += 0.3
        
        # Determine risk level
        if fraud_score > 0.6:
            risk = "high"
        elif fraud_score > 0.3:
            risk = "medium"
        else:
            risk = "low"
        
        return {
            "fraud_risk": risk,
            "confidence": round(min(0.5 + fraud_score, 0.99), 2),
            "fraud_score": round(fraud_score, 2),
            "alerts": alerts
        }
    
    @staticmethod
    def _get_time_span(reviews: List[Dict]) -> int:
        """Get time span of reviews in days"""
        # Simplified for demo
        return random.randint(1, 30)
    
    @staticmethod
    def _has_duplicate_patterns(texts: List[str]) -> bool:
        """Check for duplicate text patterns"""
        if len(texts) < 3:
            return False
        
        # Simple check: if more than 30% of reviews are very similar
        similar_count = 0
        for i in range(len(texts)):
            for j in range(i + 1, len(texts)):
                if len(texts[i]) > 10 and len(texts[j]) > 10:
                    similarity = FraudDetectionEngine._text_similarity(texts[i], texts[j])
                    if similarity > 0.8:
                        similar_count += 1
        
        return similar_count > len(texts) * 0.3
    
    @staticmethod
    def _text_similarity(text1: str, text2: str) -> float:
        """Calculate simple text similarity"""
        words1 = set(text1.lower().split())
        words2 = set(text2.lower().split())
        
        if not words1 or not words2:
            return 0.0
        
        intersection = words1.intersection(words2)
        union = words1.union(words2)
        
        return len(intersection) / len(union) if union else 0.0


class DemandForecastEngine:
    """AI-powered demand forecasting"""
    
    @staticmethod
    def forecast_demand(service_type: str, historical_data: List[int] = None, days: int = 7) -> Dict[str, Any]:
        """
        Forecast service demand for next N days
        Uses simplified time series prediction
        """
        if not historical_data:
            # Generate realistic baseline based on service type
            base_demand = DemandForecastEngine._get_base_demand(service_type)
            historical_data = [base_demand + random.randint(-15, 20) for _ in range(30)]
        
        # Calculate trend
        trend = DemandForecastEngine._calculate_trend(historical_data)
        
        # Generate forecast
        last_value = historical_data[-1]
        forecast = []
        dates = []
        
        for i in range(days):
            # Add trend, seasonality, and random noise
            day_of_week = (datetime.now() + timedelta(days=i)).weekday()
            seasonality = DemandForecastEngine._get_seasonality_factor(day_of_week)
            
            predicted = last_value + (trend * (i + 1)) + seasonality + random.randint(-5, 5)
            predicted = max(0, int(predicted))  # Ensure non-negative
            
            forecast.append(predicted)
            dates.append((datetime.now() + timedelta(days=i)).strftime('%Y-%m-%d'))
        
        # Calculate confidence intervals
        std_dev = np.std(historical_data) if len(historical_data) > 1 else 10
        
        return {
            "service_type": service_type,
            "forecast": forecast,
            "dates": dates,
            "trend": "increasing" if trend > 0 else "decreasing" if trend < 0 else "stable",
            "confidence": round(0.7 + random.random() * 0.2, 2),
            "avg_demand": round(sum(forecast) / len(forecast), 1),
            "peak_day": dates[forecast.index(max(forecast))],
            "std_deviation": round(std_dev, 2)
        }
    
    @staticmethod
    def _get_base_demand(service_type: str) -> int:
        """Get baseline demand for service type"""
        demand_map = {
            "cleaning": 100,
            "plumbing": 80,
            "electrical": 75,
            "appliance": 70,
            "carpentry": 60,
            "painting": 65,
            "ac_repair": 90,
            "pest_control": 55
        }
        return demand_map.get(service_type.lower(), 70)
    
    @staticmethod
    def _calculate_trend(data: List[int]) -> float:
        """Calculate simple linear trend"""
        if len(data) < 2:
            return 0.0
        
        n = len(data)
        x = np.arange(n)
        y = np.array(data)
        
        # Simple linear regression
        slope = (n * np.sum(x * y) - np.sum(x) * np.sum(y)) / (n * np.sum(x**2) - np.sum(x)**2)
        
        return slope
    
    @staticmethod
    def _get_seasonality_factor(day_of_week: int) -> int:
        """Get seasonality factor based on day of week"""
        # Weekend typically has higher demand
        weekend_boost = {5: 15, 6: 20}  # Saturday, Sunday
        weekday_pattern = {0: -5, 1: -8, 2: -5, 3: 0, 4: 5}
        
        if day_of_week in weekend_boost:
            return weekend_boost[day_of_week]
        return weekday_pattern.get(day_of_week, 0)


class ReputationEngine:
    """AI-powered reputation scoring system"""
    
    @staticmethod
    def calculate_reputation_score(provider_data: Dict) -> Dict[str, Any]:
        """
        Calculate comprehensive reputation score
        Factors: ratings, completed jobs, response time, fraud risk, tenure
        """
        score = 0.0
        factors = {}
        
        # Rating score (30%)
        rating = provider_data.get('rating', 0)
        rating_score = (rating / 5.0) * 30
        score += rating_score
        factors['rating_score'] = round(rating_score, 1)
        
        # Completed jobs (25%)
        jobs = provider_data.get('jobs_completed', 0)
        jobs_score = min(jobs / 200.0, 1.0) * 25
        score += jobs_score
        factors['experience_score'] = round(jobs_score, 1)
        
        # Response time (15%)
        response_time = provider_data.get('avg_response_time', 60)  # minutes
        response_score = max(0, (1 - response_time / 120) * 15)
        score += response_score
        factors['responsiveness_score'] = round(response_score, 1)
        
        # Fraud risk penalty (20%)
        fraud_risk = provider_data.get('fraud_risk', 'low')
        fraud_penalty = {'low': 0, 'medium': -10, 'high': -20}
        fraud_score = 20 + fraud_penalty.get(fraud_risk, 0)
        score += fraud_score
        factors['trust_score'] = round(fraud_score, 1)
        
        # Tenure bonus (10%)
        tenure_months = provider_data.get('tenure_months', 0)
        tenure_score = min(tenure_months / 24.0, 1.0) * 10
        score += tenure_score
        factors['tenure_score'] = round(tenure_score, 1)
        
        # Ensure score is between 0-100
        final_score = max(0, min(100, score))
        
        # Determine badge
        if final_score >= 90:
            badge = "Elite Provider"
            badge_color = "gold"
        elif final_score >= 75:
            badge = "Verified Pro"
            badge_color = "blue"
        elif final_score >= 60:
            badge = "Trusted"
            badge_color = "green"
        else:
            badge = "Standard"
            badge_color = "gray"
        
        return {
            "reputation_score": round(final_score, 1),
            "badge": badge,
            "badge_color": badge_color,
            "score_breakdown": factors,
            "percentile": round(min(95, final_score + random.randint(-5, 10)), 1)
        }
