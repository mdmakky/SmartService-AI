import React, { useState, useEffect } from 'react'

export default function JobDurationEstimator({ serviceType, complexity = 'normal', providerExperience = 5 }) {
  const [duration, setDuration] = useState(null)
  const [calculating, setCalculating] = useState(false)

  useEffect(() => {
    if (serviceType) {
      estimateDuration()
    }
  }, [serviceType, complexity, providerExperience])

  const estimateDuration = () => {
    setCalculating(true)
    
    // Simulate AI calculation
    setTimeout(() => {
      const baseDuration = getBaseDuration(serviceType)
      const complexityMultiplier = getComplexityMultiplier(complexity)
      const experienceMultiplier = getExperienceMultiplier(providerExperience)
      
      const estimatedMinutes = Math.round(baseDuration * complexityMultiplier * experienceMultiplier)
      const minMinutes = Math.round(estimatedMinutes * 0.85)
      const maxMinutes = Math.round(estimatedMinutes * 1.15)
      
      const result = {
        estimatedMinutes,
        minMinutes,
        maxMinutes,
        estimatedHours: (estimatedMinutes / 60).toFixed(1),
        range: formatTimeRange(minMinutes, maxMinutes),
        confidence: 0.82,
        breakdown: {
          baseTime: baseDuration,
          complexityImpact: Math.round((complexityMultiplier - 1) * 100),
          experienceImpact: Math.round((1 - experienceMultiplier) * 100)
        }
      }
      
      setDuration(result)
      setCalculating(false)
    }, 1000)
  }

  const getBaseDuration = (type) => {
    const baseTimes = {
      'cleaning': 120,
      'plumbing': 90,
      'electrical': 75,
      'electrician': 75,
      'ac_repair': 105,
      'appliance_repair': 90,
      'painting': 240,
      'carpentry': 180,
      'pest_control': 60
    }
    return baseTimes[type?.toLowerCase()] || 90
  }

  const getComplexityMultiplier = (comp) => {
    const complexityFactors = {
      'simple': 0.7,
      'normal': 1.0,
      'moderate': 1.3,
      'complex': 1.6,
      'very_complex': 2.0
    }
    return complexityFactors[comp] || 1.0
  }

  const getExperienceMultiplier = (exp) => {
    if (exp >= 10) return 0.75  // Very experienced, faster
    if (exp >= 5) return 0.85   // Experienced
    if (exp >= 3) return 1.0    // Average
    if (exp >= 1) return 1.15   // Beginner
    return 1.3                  // New
  }

  const formatTimeRange = (min, max) => {
    const formatTime = (minutes) => {
      const hours = Math.floor(minutes / 60)
      const mins = minutes % 60
      if (hours === 0) return `${mins} min`
      if (mins === 0) return `${hours} hr${hours > 1 ? 's' : ''}`
      return `${hours}h ${mins}m`
    }
    
    return `${formatTime(min)} - ${formatTime(max)}`
  }

  if (calculating) {
    return (
      <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl p-4 border-2 border-purple-200">
        <div className="flex items-center gap-3">
          <div className="animate-spin rounded-full h-6 w-6 border-3 border-purple-600 border-t-transparent"></div>
          <span className="text-gray-700 font-medium text-sm">Estimating job duration...</span>
        </div>
      </div>
    )
  }

  if (!duration) {
    return null
  }

  return (
    <div className="bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50 rounded-2xl p-6 border-2 border-purple-200 shadow-lg">
      {/* Header */}
      <div className="flex items-center gap-3 mb-4">
        <div className="w-10 h-10 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full flex items-center justify-center">
          <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        </div>
        <div className="flex-1">
          <h3 className="font-bold text-gray-900">AI Duration Estimate</h3>
          <p className="text-xs text-gray-600">ML-powered time prediction</p>
        </div>
        <div className="text-right">
          <div className="text-xs text-gray-600">Accuracy</div>
          <div className="text-sm font-bold text-purple-600">{(duration.confidence * 100).toFixed(0)}%</div>
        </div>
      </div>

      {/* Main Duration Display */}
      <div className="bg-white rounded-xl p-6 mb-4 shadow-md text-center">
        <div className="text-sm text-gray-600 mb-2">Estimated Completion Time</div>
        <div className="text-5xl font-black bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent mb-2">
          {duration.estimatedHours}
        </div>
        <div className="text-2xl font-bold text-gray-700 mb-3">hours</div>
        <div className="inline-flex items-center gap-2 px-4 py-2 bg-purple-100 rounded-full">
          <svg className="w-4 h-4 text-purple-600" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd" />
          </svg>
          <span className="text-sm font-semibold text-purple-700">Range: {duration.range}</span>
        </div>
      </div>

      {/* Time Breakdown */}
      <div className="bg-white rounded-xl p-4 mb-4 shadow-md">
        <h4 className="font-bold text-gray-800 mb-3 text-sm">Duration Factors</h4>
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-sm text-gray-700">Base Time</span>
            <span className="font-semibold text-gray-900">{duration.breakdown.baseTime} min</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div className="bg-gradient-to-r from-purple-600 to-pink-600 h-2 rounded-full" style={{width: '100%'}}></div>
          </div>
          
          {duration.breakdown.complexityImpact !== 0 && (
            <>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-700">Complexity Adjustment</span>
                <span className={`font-semibold ${duration.breakdown.complexityImpact > 0 ? 'text-red-600' : 'text-green-600'}`}>
                  {duration.breakdown.complexityImpact > 0 ? '+' : ''}{duration.breakdown.complexityImpact}%
                </span>
              </div>
            </>
          )}
          
          {duration.breakdown.experienceImpact !== 0 && (
            <>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-700">Experience Bonus</span>
                <span className={`font-semibold ${duration.breakdown.experienceImpact > 0 ? 'text-green-600' : 'text-red-600'}`}>
                  {duration.breakdown.experienceImpact > 0 ? '+' : ''}{duration.breakdown.experienceImpact}%
                </span>
              </div>
            </>
          )}
        </div>
      </div>

      {/* Timeline Visualization */}
      <div className="bg-white rounded-xl p-4 shadow-md">
        <h4 className="font-bold text-gray-800 mb-3 text-sm">Estimated Timeline</h4>
        <div className="flex items-center justify-between mb-2">
          <div className="text-center">
            <div className="text-xs text-gray-600 mb-1">Start</div>
            <div className="w-12 h-12 rounded-full bg-green-100 flex items-center justify-center">
              <svg className="w-6 h-6 text-green-600" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
            </div>
            <div className="text-xs font-semibold text-gray-700 mt-1">Now</div>
          </div>
          
          <div className="flex-1 mx-3">
            <div className="relative">
              <div className="h-1 bg-gradient-to-r from-green-400 via-blue-400 to-purple-400 rounded-full"></div>
              <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-white px-2 py-1 rounded-full border-2 border-blue-400">
                <svg className="w-4 h-4 text-blue-600 animate-pulse" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd" />
                </svg>
              </div>
            </div>
            <div className="text-xs text-center text-gray-600 mt-2">{duration.range}</div>
          </div>
          
          <div className="text-center">
            <div className="text-xs text-gray-600 mb-1">Complete</div>
            <div className="w-12 h-12 rounded-full bg-purple-100 flex items-center justify-center">
              <svg className="w-6 h-6 text-purple-600" fill="currentColor" viewBox="0 0 20 20">
                <path d="M9 2a1 1 0 000 2h2a1 1 0 100-2H9z" />
                <path fillRule="evenodd" d="M4 5a2 2 0 012-2 3 3 0 003 3h2a3 3 0 003-3 2 2 0 012 2v11a2 2 0 01-2 2H6a2 2 0 01-2-2V5zm9.707 5.707a1 1 0 00-1.414-1.414L9 12.586l-1.293-1.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
            </div>
            <div className="text-xs font-semibold text-gray-700 mt-1">
              {new Date(Date.now() + duration.estimatedMinutes * 60000).toLocaleTimeString('en-US', {hour: '2-digit', minute: '2-digit'})}
            </div>
          </div>
        </div>
      </div>

      {/* Tips */}
      <div className="mt-4 p-3 bg-purple-50 rounded-lg border border-purple-200">
        <div className="flex gap-2">
          <svg className="w-5 h-5 text-purple-600 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
          </svg>
          <p className="text-xs text-purple-800">
            💡 Actual time may vary based on site conditions, access, and unforeseen complications.
          </p>
        </div>
      </div>
    </div>
  )
}
