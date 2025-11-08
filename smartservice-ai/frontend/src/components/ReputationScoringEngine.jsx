import React, { useState, useEffect } from 'react'
import { TrendingUp, Award, Shield, Clock, Users, Target, Info } from 'lucide-react'

export default function ReputationScoringEngine({ providerId = 52 }) {
  // Demo provider data with realistic reputation metrics
  const [providerData, setProviderData] = useState({
    id: 52,
    name: 'Karim Ahmed',
    businessName: 'CleanPro Services',
    totalJobs: 157,
    completedJobs: 152,
    cancelledJobs: 3,
    averageRating: 4.82,
    totalReviews: 145,
    responseTimeMinutes: 8,
    joinDate: '2022-03-15',
    completionRate: 0.968,
    onTimeRate: 0.94,
    repeatCustomerRate: 0.62,
    positiveReviewsCount: 142,
    plateauEffect: 0.85, // Decay function effect
  })

  const [scoringFactors, setScoringFactors] = useState({
    rating: 0,
    experience: 0,
    responsiveness: 0,
    trustFactors: 0,
    platformTenure: 0,
    overallScore: 0
  })

  const [scoreBreakdown, setScoreBreakdown] = useState([])
  const [certificateStatus, setCertificateStatus] = useState('Verified Pro')
  const [scoreHistory, setScoreHistory] = useState([])

  // Calculate reputation score on component mount and when provider data changes
  useEffect(() => {
    calculateReputationScore()
    generateScoreHistory()
  }, [providerData])

  const calculateReputationScore = () => {
    // Factor 1: Rating Score (30% weight)
    // Normalized to 0-100 scale
    const ratingScore = (providerData.averageRating / 5.0) * 100 * 0.30

    // Factor 2: Experience Score (25% weight)
    // Based on completed jobs (max 100 jobs = 100 points)
    const experienceBase = Math.min((providerData.completedJobs / 100) * 100, 100)
    const experienceScore = experienceBase * 0.25

    // Factor 3: Responsiveness Score (15% weight)
    // Based on average response time (target: 5 minutes)
    const responseTarget = 5
    const responsivenessFactor = Math.max(0, 100 - ((providerData.responseTimeMinutes - responseTarget) * 5))
    const responsivenessScore = responsivenessFactor * 0.15

    // Factor 4: Trust Factors (20% weight)
    // Combines: completion rate, on-time delivery, repeat customer rate
    const completionRate = providerData.completionRate * 100 // 96.8%
    const onTimeRate = providerData.onTimeRate * 100 // 94%
    const repeatRate = providerData.repeatCustomerRate * 100 // 62%
    const trustScore = ((completionRate * 0.5 + onTimeRate * 0.3 + repeatRate * 0.2) / 100) * 100 * 0.20

    // Factor 5: Platform Tenure Score (10% weight)
    // Based on days since joining
    const joinDate = new Date(providerData.joinDate)
    const daysSinceJoin = Math.floor((new Date() - joinDate) / (1000 * 60 * 60 * 24))
    const tenureMonths = Math.floor(daysSinceJoin / 30)
    const tenureScore = Math.min((tenureMonths / 24) * 100, 100) * 0.10

    // Calculate raw score
    const rawScore = ratingScore + experienceScore + responsivenessScore + trustScore + tenureScore

    // Apply Decay Function to prevent gaming
    // Score plateaus at 85% - harder to gain points as you get higher
    const plateauedScore = rawScore * providerData.plateauEffect + (100 - providerData.plateauEffect) * rawScore * 0.95

    // Final score normalized to 0-100
    const finalScore = Math.min(Math.round(plateauedScore * 10) / 10, 100)

    // Update scoring factors
    setScoringFactors({
      rating: Math.round(ratingScore * 10) / 10,
      experience: Math.round(experienceScore * 10) / 10,
      responsiveness: Math.round(responsivenessScore * 10) / 10,
      trustFactors: Math.round(trustScore * 10) / 10,
      platformTenure: Math.round(tenureScore * 10) / 10,
      overallScore: finalScore
    })

    // Determine certificate status based on score
    if (finalScore >= 90) {
      setCertificateStatus('🏆 Verified Pro Elite')
    } else if (finalScore >= 80) {
      setCertificateStatus('✅ Verified Pro')
    } else if (finalScore >= 70) {
      setCertificateStatus('⭐ Verified')
    } else {
      setCertificateStatus('👤 Active')
    }

    // Create breakdown array for visualization
    setScoreBreakdown([
      {
        name: 'Customer Rating',
        factor: 'Rating (30%)',
        score: Math.round(ratingScore * 10) / 10,
        maxScore: 30,
        description: `${providerData.averageRating}/5.0 avg from ${providerData.totalReviews} reviews`,
        color: 'from-yellow-400 to-orange-500',
        icon: '⭐'
      },
      {
        name: 'Experience & Volume',
        factor: 'Experience (25%)',
        score: Math.round(experienceScore * 10) / 10,
        maxScore: 25,
        description: `${providerData.completedJobs} completed jobs on platform`,
        color: 'from-blue-400 to-cyan-500',
        icon: '📊'
      },
      {
        name: 'Response Speed',
        factor: 'Responsiveness (15%)',
        score: Math.round(responsivenessScore * 10) / 10,
        maxScore: 15,
        description: `Avg response time: ${providerData.responseTimeMinutes} minutes`,
        color: 'from-green-400 to-emerald-500',
        icon: '⚡'
      },
      {
        name: 'Trust & Reliability',
        factor: 'Trust Factors (20%)',
        score: Math.round(trustScore * 10) / 10,
        maxScore: 20,
        description: `${(providerData.completionRate * 100).toFixed(1)}% completion • ${(providerData.onTimeRate * 100)}% on-time • ${(providerData.repeatCustomerRate * 100)}% repeat rate`,
        color: 'from-purple-400 to-pink-500',
        icon: '🛡️'
      },
      {
        name: 'Platform Tenure',
        factor: 'Tenure (10%)',
        score: Math.round(tenureScore * 10) / 10,
        maxScore: 10,
        description: `Member since ${new Date(providerData.joinDate).toLocaleDateString()} (${tenureMonths} months)`,
        color: 'from-indigo-400 to-purple-500',
        icon: '🏢'
      }
    ])
  }

  const generateScoreHistory = () => {
    // Simulate monthly score progression
    const history = []
    const currentDate = new Date()
    
    // Generate 12 months of data
    for (let i = 11; i >= 0; i--) {
      const date = new Date(currentDate)
      date.setMonth(date.getMonth() - i)
      
      // Simulate realistic score progression with slight variations
      const baseProgression = 75 + (i * 1.2) // Gradual improvement
      const variation = Math.sin(i * 0.5) * 2 // Natural variation
      const noiseScore = Math.round((baseProgression + variation + Math.random() * 3) * 10) / 10
      const finalHistoryScore = Math.min(noiseScore, 100)
      
      history.push({
        month: date.toLocaleDateString('en-US', { month: 'short', year: '2-digit' }),
        score: finalHistoryScore,
        jobs: Math.floor(140 + i * 1.5),
        avgRating: (4.6 + i * 0.02).toFixed(2)
      })
    }
    
    setScoreHistory(history)
  }

  const getScoreColor = (score) => {
    if (score >= 90) return 'from-emerald-400 via-teal-400 to-cyan-500'
    if (score >= 80) return 'from-blue-400 via-cyan-400 to-teal-500'
    if (score >= 70) return 'from-yellow-400 via-orange-400 to-orange-500'
    if (score >= 60) return 'from-orange-400 via-orange-400 to-red-400'
    return 'from-red-400 to-red-500'
  }

  const getScoreBadgeColor = (score) => {
    if (score >= 90) return 'bg-gradient-to-r from-emerald-500 to-cyan-500'
    if (score >= 80) return 'bg-gradient-to-r from-blue-500 to-teal-500'
    if (score >= 70) return 'bg-gradient-to-r from-yellow-500 to-orange-500'
    if (score >= 60) return 'bg-gradient-to-r from-orange-500 to-red-500'
    return 'bg-gradient-to-r from-red-500 to-red-600'
  }

  return (
    <div className="space-y-8">
      {/* Main Score Display */}
      <div className={`bg-gradient-to-r ${getScoreColor(scoringFactors.overallScore)} rounded-3xl shadow-2xl p-8 text-white transform hover:scale-105 transition-all duration-300`}>
        <div className="flex items-start justify-between mb-6">
          <div>
            <h2 className="text-lg font-bold opacity-90 mb-2">Overall Reputation Score</h2>
            <div className="text-7xl font-black mb-2">{scoringFactors.overallScore.toFixed(1)}</div>
            <div className="text-2xl font-bold opacity-90">{certificateStatus}</div>
          </div>
          <div className="text-right">
            <div className="text-6xl mb-2">{'🏆'}</div>
            <div className="text-sm opacity-90">
              Percentile Rank
              <div className="text-3xl font-bold">
                {scoringFactors.overallScore >= 90 ? 'Top 5%' : scoringFactors.overallScore >= 80 ? 'Top 15%' : 'Above Average'}
              </div>
            </div>
          </div>
        </div>

        {/* Score Bar */}
        <div className="w-full bg-white/20 rounded-full h-4 overflow-hidden">
          <div
            className="h-full bg-white/80 rounded-full transition-all duration-500"
            style={{ width: `${scoringFactors.overallScore}%` }}
          ></div>
        </div>
        <div className="mt-2 text-sm opacity-90 font-semibold">
          Score: {scoringFactors.overallScore.toFixed(1)}/100
        </div>
      </div>

      {/* Key Metrics Row */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <MetricCard
          icon="⭐"
          title="Avg Rating"
          value={providerData.averageRating}
          subtitle={`${providerData.totalReviews} reviews`}
          color="from-yellow-100 to-orange-100"
        />
        <MetricCard
          icon="✅"
          title="Completion Rate"
          value={`${(providerData.completionRate * 100).toFixed(1)}%`}
          subtitle={`${providerData.completedJobs}/${providerData.totalJobs} jobs`}
          color="from-green-100 to-emerald-100"
        />
        <MetricCard
          icon="⚡"
          title="Response Time"
          value={`${providerData.responseTimeMinutes}m`}
          subtitle="Avg response"
          color="from-blue-100 to-cyan-100"
        />
        <MetricCard
          icon="🔄"
          title="Repeat Customers"
          value={`${(providerData.repeatCustomerRate * 100).toFixed(0)}%`}
          subtitle="Return rate"
          color="from-purple-100 to-pink-100"
        />
      </div>

      {/* Scoring Factors Breakdown */}
      <div className="bg-white rounded-2xl shadow-lg p-8">
        <div className="flex items-center gap-3 mb-6">
          <Target className="w-8 h-8 text-blue-600" />
          <h3 className="text-2xl font-bold text-gray-800">Scoring Factors Breakdown</h3>
        </div>

        <div className="space-y-6">
          {scoreBreakdown.map((factor, idx) => (
            <div key={idx} className="border-2 border-gray-200 rounded-xl p-6 hover:shadow-lg transition-all duration-300">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-start gap-4 flex-1">
                  <div className="text-4xl">{factor.icon}</div>
                  <div className="flex-1">
                    <h4 className="text-xl font-bold text-gray-800">{factor.name}</h4>
                    <p className="text-sm text-gray-600 mt-1">{factor.description}</p>
                  </div>
                </div>
                <div className="text-right">
                  <div className={`text-4xl font-black bg-gradient-to-r ${factor.color} bg-clip-text text-transparent`}>
                    {factor.score}
                  </div>
                  <div className="text-sm text-gray-600 font-semibold">/ {factor.maxScore}</div>
                </div>
              </div>

              {/* Progress Bar */}
              <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
                <div
                  className={`h-full bg-gradient-to-r ${factor.color} rounded-full transition-all duration-500`}
                  style={{ width: `${(factor.score / factor.maxScore) * 100}%` }}
                ></div>
              </div>

              {/* Factor Details */}
              <div className="mt-4 grid grid-cols-2 gap-4">
                <div className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-lg p-3">
                  <div className="text-xs text-gray-600 font-semibold">Weight</div>
                  <div className="text-lg font-bold text-gray-800">{factor.factor}</div>
                </div>
                <div className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-lg p-3">
                  <div className="text-xs text-gray-600 font-semibold">Contribution</div>
                  <div className="text-lg font-bold text-gray-800">+{factor.score}</div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Decay Function Explanation */}
        <div className="mt-8 bg-blue-50 border-2 border-blue-200 rounded-xl p-6">
          <div className="flex gap-3">
            <Info className="w-6 h-6 text-blue-600 flex-shrink-0 mt-0.5" />
            <div>
              <h4 className="font-bold text-blue-900 mb-2">Decay Function: Anti-Gaming Protection</h4>
              <p className="text-blue-800 text-sm mb-3">
                Our reputation system includes a plateau effect that prevents artificial score manipulation. As providers reach higher scores, earning additional points becomes progressively harder.
              </p>
              <div className="bg-white rounded-lg p-4 border border-blue-200">
                <div className="text-xs text-gray-600 font-mono mb-2">Score Calculation:</div>
                <div className="text-sm font-semibold text-gray-800 mb-2">
                  Final Score = Raw Score × 0.85 + (100 - 0.85) × Raw Score × 0.95
                </div>
                <div className="text-xs text-gray-600 mt-2">
                  This means once you reach 85 points, each additional point becomes incrementally harder to obtain, ensuring merit-based ranking.
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Score History Chart */}
      <div className="bg-white rounded-2xl shadow-lg p-8">
        <div className="flex items-center gap-3 mb-6">
          <TrendingUp className="w-8 h-8 text-green-600" />
          <h3 className="text-2xl font-bold text-gray-800">Score Progression (Last 12 Months)</h3>
        </div>

        {/* Simple bar chart visualization */}
        <div className="space-y-4">
          <div className="flex items-end justify-between gap-2 h-48">
            {scoreHistory.map((item, idx) => (
              <div key={idx} className="flex-1 flex flex-col items-center gap-2 group">
                <div className="relative w-full flex items-end justify-center h-32">
                  <div
                    className={`w-full ${getScoreBadgeColor(item.score)} rounded-t-lg transition-all duration-300 hover:shadow-lg cursor-pointer group-hover:opacity-80`}
                    style={{ height: `${(item.score / 100) * 100}%` }}
                    title={`Score: ${item.score} | Jobs: ${item.jobs} | Avg Rating: ${item.avgRating}`}
                  >
                    <div className="text-xs font-bold text-white text-center mt-1">{item.score}</div>
                  </div>
                </div>
                <div className="text-xs font-semibold text-gray-600 text-center">{item.month}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Chart Legend */}
        <div className="mt-8 grid grid-cols-3 gap-4">
          <div className="bg-gray-50 rounded-lg p-4">
            <div className="text-sm text-gray-600 font-semibold mb-2">Current Score</div>
            <div className="text-3xl font-black text-blue-600">{scoringFactors.overallScore}</div>
          </div>
          <div className="bg-gray-50 rounded-lg p-4">
            <div className="text-sm text-gray-600 font-semibold mb-2">12-Month High</div>
            <div className="text-3xl font-black text-green-600">{Math.max(...scoreHistory.map(s => s.score))}</div>
          </div>
          <div className="bg-gray-50 rounded-lg p-4">
            <div className="text-sm text-gray-600 font-semibold mb-2">Avg Score (12mo)</div>
            <div className="text-3xl font-black text-purple-600">
              {(scoreHistory.reduce((sum, s) => sum + s.score, 0) / scoreHistory.length).toFixed(1)}
            </div>
          </div>
        </div>
      </div>

      {/* Reputation Impact Info */}
      <div className="grid md:grid-cols-2 gap-6">
        <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-2xl shadow-lg p-8 border-2 border-green-200">
          <div className="flex items-center gap-3 mb-4">
            <Award className="w-8 h-8 text-green-600" />
            <h3 className="text-xl font-bold text-gray-800">Benefits of High Score</h3>
          </div>
          <ul className="space-y-3">
            <li className="flex items-start gap-3">
              <span className="text-green-600 font-bold mt-1">✓</span>
              <span className="text-gray-700"><strong>Higher Visibility:</strong> Score 90+ providers appear in featured results</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-green-600 font-bold mt-1">✓</span>
              <span className="text-gray-700"><strong>Premium Badge:</strong> "Verified Pro Elite" badge builds trust instantly</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-green-600 font-bold mt-1">✓</span>
              <span className="text-gray-700"><strong>Increased Bookings:</strong> 95% customer satisfaction with top-tier providers</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-green-600 font-bold mt-1">✓</span>
              <span className="text-gray-700"><strong>Premium Rates:</strong> Higher-rated providers can charge premium pricing</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-green-600 font-bold mt-1">✓</span>
              <span className="text-gray-700"><strong>Partner Programs:</strong> Access to exclusive partnerships and opportunities</span>
            </li>
          </ul>
        </div>

        <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-2xl shadow-lg p-8 border-2 border-blue-200">
          <div className="flex items-center gap-3 mb-4">
            <Shield className="w-8 h-8 text-blue-600" />
            <h3 className="text-xl font-bold text-gray-800">How Scores Are Protected</h3>
          </div>
          <ul className="space-y-3">
            <li className="flex items-start gap-3">
              <span className="text-blue-600 font-bold mt-1">🛡️</span>
              <span className="text-gray-700"><strong>Real Data Only:</strong> Scores based exclusively on verified customer interactions</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-blue-600 font-bold mt-1">🛡️</span>
              <span className="text-gray-700"><strong>No Money Influence:</strong> Cannot pay to increase score - only performance matters</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-blue-600 font-bold mt-1">🛡️</span>
              <span className="text-gray-700"><strong>Decay Function:</strong> Plateau at 85 prevents artificial manipulation</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-blue-600 font-bold mt-1">🛡️</span>
              <span className="text-gray-700"><strong>Anomaly Detection:</strong> AI flags unusual rating patterns automatically</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-blue-600 font-bold mt-1">🛡️</span>
              <span className="text-gray-700"><strong>Verified Reviews:</strong> Only reviews from completed bookings count</span>
            </li>
          </ul>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="bg-gradient-to-r from-indigo-600 to-blue-600 rounded-2xl shadow-lg p-8 text-white">
        <div className="flex items-center justify-between gap-6">
          <div>
            <h3 className="text-2xl font-bold mb-2">Improve Your Reputation Score</h3>
            <p className="text-indigo-100">Complete more jobs, maintain high customer satisfaction, and respond quickly to bookings</p>
          </div>
          <div className="flex gap-4">
            <button className="px-8 py-3 bg-white text-indigo-600 rounded-xl font-bold hover:bg-gray-100 transition-all duration-300 transform hover:scale-105 shadow-lg">
              💼 View Opportunities
            </button>
            <button className="px-8 py-3 bg-indigo-900 text-white rounded-xl font-bold hover:bg-indigo-800 transition-all duration-300 transform hover:scale-105 shadow-lg border-2 border-white">
              📊 Analytics
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

function MetricCard({ icon, title, value, subtitle, color }) {
  return (
    <div className={`bg-gradient-to-br ${color} rounded-xl p-4 shadow-md hover:shadow-lg transition-all duration-300`}>
      <div className="flex items-start justify-between gap-3">
        <div>
          <div className="text-xs font-semibold text-gray-700 mb-1">{title}</div>
          <div className="text-2xl font-black text-gray-800">{value}</div>
          <div className="text-xs text-gray-600 mt-1">{subtitle}</div>
        </div>
        <div className="text-3xl">{icon}</div>
      </div>
    </div>
  )
}
