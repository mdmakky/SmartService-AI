import React, { useState, useEffect } from 'react'

export default function SmartPriceCalculator({ serviceType, location, urgency = 'normal', onPriceCalculated }) {
  const [calculating, setCalculating] = useState(false)
  const [priceData, setPriceData] = useState(null)

  useEffect(() => {
    if (serviceType && location) {
      calculatePrice()
    }
  }, [serviceType, location, urgency])

  const calculatePrice = () => {
    setCalculating(true)
    
    // Simulate AI calculation
    setTimeout(() => {
      const basePrice = getBasePrice(serviceType)
      const locationMultiplier = getLocationMultiplier(location)
      const urgencyMultiplier = getUrgencyMultiplier(urgency)
      const demandFactor = getDemandFactor()
      const timeOfDayFactor = getTimeOfDayFactor()
      
      const calculatedPrice = basePrice * locationMultiplier * urgencyMultiplier * demandFactor * timeOfDayFactor
      const minPrice = Math.floor(calculatedPrice * 0.85)
      const maxPrice = Math.floor(calculatedPrice * 1.15)
      const suggestedPrice = Math.floor(calculatedPrice)

      const breakdown = {
        basePrice: Math.floor(basePrice),
        locationAdjustment: Math.floor((locationMultiplier - 1) * 100),
        urgencyAdjustment: Math.floor((urgencyMultiplier - 1) * 100),
        demandAdjustment: Math.floor((demandFactor - 1) * 100),
        timeAdjustment: Math.floor((timeOfDayFactor - 1) * 100)
      }

      const result = {
        suggestedPrice,
        minPrice,
        maxPrice,
        priceRange: `৳${minPrice.toLocaleString()} - ৳${maxPrice.toLocaleString()}`,
        breakdown,
        confidence: 0.87,
        trend: demandFactor > 1.1 ? 'increasing' : demandFactor < 0.9 ? 'decreasing' : 'stable'
      }

      setPriceData(result)
      setCalculating(false)
      
      if (onPriceCalculated) {
        onPriceCalculated(result)
      }
    }, 1200)
  }

  const getBasePrice = (type) => {
    const basePrices = {
      'cleaning': 3000,
      'plumbing': 2500,
      'electrical': 2800,
      'electrician': 2800,
      'ac_repair': 3500,
      'appliance_repair': 3200,
      'painting': 4000,
      'carpentry': 3500,
      'pest_control': 2000
    }
    return basePrices[type?.toLowerCase()] || 3000
  }

  const getLocationMultiplier = (loc) => {
    const premiumAreas = ['gulshan', 'banani', 'dhanmondi', 'uttara']
    const normalAreas = ['mirpur', 'mohammadpur', 'badda']
    
    const locationLower = loc?.toLowerCase() || ''
    
    if (premiumAreas.some(area => locationLower.includes(area))) {
      return 1.15
    } else if (normalAreas.some(area => locationLower.includes(area))) {
      return 1.0
    }
    return 0.95
  }

  const getUrgencyMultiplier = (urg) => {
    const urgencyFactors = {
      'emergency': 1.5,
      'urgent': 1.25,
      'normal': 1.0,
      'flexible': 0.85
    }
    return urgencyFactors[urg] || 1.0
  }

  const getDemandFactor = () => {
    const hour = new Date().getHours()
    const day = new Date().getDay()
    
    // Weekend boost
    if (day === 0 || day === 6) {
      return 1.15
    }
    
    // Peak hours (9 AM - 5 PM weekdays)
    if (hour >= 9 && hour <= 17 && day >= 1 && day <= 5) {
      return 1.1
    }
    
    // Off-peak
    if (hour < 8 || hour > 20) {
      return 0.9
    }
    
    return 1.0
  }

  const getTimeOfDayFactor = () => {
    const hour = new Date().getHours()
    
    // Evening premium (5 PM - 9 PM)
    if (hour >= 17 && hour <= 21) {
      return 1.08
    }
    
    // Early morning discount (6 AM - 8 AM)
    if (hour >= 6 && hour <= 8) {
      return 0.92
    }
    
    return 1.0
  }

  if (calculating) {
    return (
      <div className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-xl p-6 border-2 border-blue-200">
        <div className="flex items-center justify-center gap-3">
          <div className="animate-spin rounded-full h-8 w-8 border-4 border-blue-600 border-t-transparent"></div>
          <span className="text-gray-700 font-semibold">AI Calculating Optimal Price...</span>
        </div>
      </div>
    )
  }

  if (!priceData) {
    return null
  }

  return (
    <div className="bg-gradient-to-br from-green-50 via-blue-50 to-purple-50 rounded-2xl p-6 border-2 border-blue-200 shadow-lg">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full flex items-center justify-center">
            <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
            </svg>
          </div>
          <div>
            <h3 className="font-bold text-gray-900">AI Price Suggestion</h3>
            <p className="text-xs text-gray-600">Based on real-time market data</p>
          </div>
        </div>
        <div className="text-right">
          <div className="text-sm text-gray-600">Confidence</div>
          <div className="text-lg font-bold text-green-600">{(priceData.confidence * 100).toFixed(0)}%</div>
        </div>
      </div>

      {/* Main Price Display */}
      <div className="bg-white rounded-xl p-6 mb-4 shadow-md">
        <div className="text-center">
          <div className="text-sm text-gray-600 mb-2">Suggested Price</div>
          <div className="text-5xl font-black bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-3">
            ৳{priceData.suggestedPrice.toLocaleString()}
          </div>
          <div className="text-sm text-gray-600">
            Optimal Range: <span className="font-semibold text-gray-800">{priceData.priceRange}</span>
          </div>
          
          {/* Trend Indicator */}
          <div className="mt-3 inline-flex items-center gap-2 px-4 py-2 bg-gray-100 rounded-full">
            {priceData.trend === 'increasing' && (
              <>
                <svg className="w-4 h-4 text-red-600" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M5.293 7.707a1 1 0 010-1.414l4-4a1 1 0 011.414 0l4 4a1 1 0 01-1.414 1.414L11 5.414V17a1 1 0 11-2 0V5.414L6.707 7.707a1 1 0 01-1.414 0z" clipRule="evenodd" />
                </svg>
                <span className="text-sm font-semibold text-red-600">High Demand</span>
              </>
            )}
            {priceData.trend === 'decreasing' && (
              <>
                <svg className="w-4 h-4 text-green-600" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M14.707 12.293a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 111.414-1.414L9 14.586V3a1 1 0 012 0v11.586l2.293-2.293a1 1 0 011.414 0z" clipRule="evenodd" />
                </svg>
                <span className="text-sm font-semibold text-green-600">Low Demand</span>
              </>
            )}
            {priceData.trend === 'stable' && (
              <>
                <svg className="w-4 h-4 text-blue-600" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M3 10a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z" clipRule="evenodd" />
                </svg>
                <span className="text-sm font-semibold text-blue-600">Stable Market</span>
              </>
            )}
          </div>
        </div>
      </div>

      {/* Price Breakdown */}
      <div className="bg-white rounded-xl p-4 shadow-md">
        <h4 className="font-bold text-gray-800 mb-3 text-sm">Price Factors</h4>
        <div className="space-y-2">
          <PriceFactor 
            label="Base Price" 
            value={`৳${priceData.breakdown.basePrice.toLocaleString()}`} 
            adjustment={0}
          />
          <PriceFactor 
            label="Location" 
            value={priceData.breakdown.locationAdjustment > 0 ? `+${priceData.breakdown.locationAdjustment}%` : `${priceData.breakdown.locationAdjustment}%`} 
            adjustment={priceData.breakdown.locationAdjustment}
          />
          <PriceFactor 
            label="Urgency" 
            value={priceData.breakdown.urgencyAdjustment > 0 ? `+${priceData.breakdown.urgencyAdjustment}%` : `${priceData.breakdown.urgencyAdjustment}%`} 
            adjustment={priceData.breakdown.urgencyAdjustment}
          />
          <PriceFactor 
            label="Current Demand" 
            value={priceData.breakdown.demandAdjustment > 0 ? `+${priceData.breakdown.demandAdjustment}%` : `${priceData.breakdown.demandAdjustment}%`} 
            adjustment={priceData.breakdown.demandAdjustment}
          />
          <PriceFactor 
            label="Time of Day" 
            value={priceData.breakdown.timeAdjustment > 0 ? `+${priceData.breakdown.timeAdjustment}%` : `${priceData.breakdown.timeAdjustment}%`} 
            adjustment={priceData.breakdown.timeAdjustment}
          />
        </div>
      </div>

      {/* Tips */}
      <div className="mt-4 p-3 bg-blue-50 rounded-lg border border-blue-200">
        <div className="flex gap-2">
          <svg className="w-5 h-5 text-blue-600 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
          </svg>
          <p className="text-xs text-blue-800">
            {priceData.trend === 'increasing' 
              ? '⚡ High demand period. Book now to secure service!'
              : priceData.trend === 'decreasing'
              ? '💡 Great time to book! Lower demand means better availability.'
              : '✅ Normal market conditions. Standard pricing applies.'}
          </p>
        </div>
      </div>
    </div>
  )
}

function PriceFactor({ label, value, adjustment }) {
  const getColor = () => {
    if (adjustment > 0) return 'text-red-600'
    if (adjustment < 0) return 'text-green-600'
    return 'text-gray-600'
  }

  return (
    <div className="flex items-center justify-between text-sm">
      <span className="text-gray-700">{label}</span>
      <span className={`font-semibold ${getColor()}`}>{value}</span>
    </div>
  )
}
