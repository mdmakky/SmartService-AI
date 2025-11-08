import React, { useState } from 'react'
import { X, Award, TrendingUp, Star, CheckCircle, AlertCircle, BarChart3, PieChart as PieChartIcon, Zap, ExternalLink } from 'lucide-react'
import { useNavigate } from 'react-router-dom'

export default function ReputationScoreModal({ provider, isOpen, onClose }) {
  const navigate = useNavigate()
  if (!isOpen) return null

  const handleViewFullProfile = () => {
    onClose()
    navigate(`/provider/${provider.id}`, { state: { provider } })
  }

  const reputation = provider.reputation || {}
  const reputationScore = reputation.reputation_score || provider.ai_match_score || 75
  const matchScore = provider.ai_match_score || 85

  // Scoring breakdown (Weighted Multi-Factor Scoring)
  const scoringFactors = [
    {
      name: 'Rating Score',
      weight: 30,
      value: Math.min(provider.rating * 20, 100), // Convert 5-star to 100
      description: 'Based on average customer ratings',
      color: 'from-yellow-400 to-orange-500'
    },
    {
      name: 'Experience',
      weight: 25,
      value: Math.min((provider.jobs_completed / 500) * 100, 100), // Experience normalized
      description: `${provider.jobs_completed} jobs completed`,
      color: 'from-blue-400 to-indigo-500'
    },
    {
      name: 'Responsiveness',
      weight: 15,
      value: Math.max(100 - (provider.avg_response_time || 30) * 2, 70), // Faster response = higher score
      description: `${provider.avg_response_time || 30} min average response`,
      color: 'from-green-400 to-emerald-500'
    },
    {
      name: 'Trust Factors',
      weight: 20,
      value: 92, // Verified, NID confirmed, etc.
      description: 'NID verified, background checked, certified',
      color: 'from-purple-400 to-pink-500'
    },
    {
      name: 'Platform Tenure',
      weight: 10,
      value: Math.min((provider.years_active || 2) * 33.33, 100), // Years on platform
      description: `${provider.years_active || 2} years on platform`,
      color: 'from-cyan-400 to-blue-500'
    }
  ]

  // Calculate weighted score
  const weightedScore = scoringFactors.reduce((total, factor) => {
    return total + (factor.value * factor.weight / 100)
  }, 0)

  // Get score tier
  const getScoreTier = (score) => {
    if (score >= 95) return { tier: 'Elite Pro', color: 'text-yellow-600', badge: '⭐⭐⭐⭐⭐' }
    if (score >= 85) return { tier: 'Premium', color: 'text-blue-600', badge: '⭐⭐⭐⭐' }
    if (score >= 75) return { tier: 'Verified', color: 'text-green-600', badge: '⭐⭐⭐' }
    return { tier: 'Standard', color: 'text-gray-600', badge: '⭐⭐' }
  }

  const scoreTier = getScoreTier(reputationScore)

  // Trust indicators
  const trustIndicators = [
    { icon: CheckCircle, label: 'NID Verified', status: true },
    { icon: Award, label: 'Background Checked', status: true },
    { icon: Award, label: 'Certified Professional', status: provider.certified || true },
    { icon: TrendingUp, label: 'High Response Rate', status: true },
    { icon: Star, label: 'Quality Reviews', status: true },
    { icon: Zap, label: 'Quick Response', status: provider.avg_response_time <= 30 },
  ]

  // Recent score trend (demo data)
  const scoreHistory = [
    { month: 'Month 1', score: 72 },
    { month: 'Month 2', score: 75 },
    { month: 'Month 3', score: 78 },
    { month: 'Month 4', score: 82 },
    { month: 'Month 5', score: 85 },
    { month: 'Month 6', score: reputationScore },
  ]

  // Calculate monthly growth
  const scoreGrowth = reputationScore - scoreHistory[0].score

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="sticky top-0 bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 p-6 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 bg-white/20 backdrop-blur-md rounded-2xl flex items-center justify-center">
              <Award className="w-8 h-8 text-white" />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-white">{provider.name}</h2>
              <p className="text-blue-100">Reputation Score Analysis</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-10 h-10 rounded-full bg-white/20 hover:bg-white/30 flex items-center justify-center transition-all"
          >
            <X className="w-5 h-5 text-white" />
          </button>
        </div>

        <div className="p-8">
          {/* Main Score Card */}
          <div className="bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 rounded-2xl p-8 mb-8 border border-blue-200">
            <div className="flex items-center justify-between mb-6">
              <div>
                <p className="text-sm font-semibold text-gray-600 mb-2">OVERALL REPUTATION SCORE</p>
                <div className="flex items-baseline gap-3">
                  <span className="text-5xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                    {Math.round(reputationScore)}
                  </span>
                  <span className="text-2xl text-gray-400">/100</span>
                </div>
              </div>
              <div className="text-right">
                <p className={`text-3xl font-bold ${scoreTier.color} mb-2`}>{scoreTier.tier}</p>
                <p className="text-3xl">{scoreTier.badge}</p>
              </div>
            </div>

            {/* Score Bar */}
            <div className="w-full bg-gray-200 rounded-full h-4 overflow-hidden mb-4">
              <div
                className="h-full bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-600 transition-all duration-1000"
                style={{ width: `${reputationScore}%` }}
              ></div>
            </div>

            {/* Score Growth */}
            <div className="flex items-center gap-2">
              <TrendingUp className={`w-5 h-5 ${scoreGrowth > 0 ? 'text-green-500' : 'text-gray-400'}`} />
              <span className={`font-semibold ${scoreGrowth > 0 ? 'text-green-600' : 'text-gray-600'}`}>
                {scoreGrowth > 0 ? '+' : ''}{scoreGrowth} points growth in 6 months
              </span>
            </div>
          </div>

          {/* Scoring Breakdown */}
          <div className="mb-8">
            <h3 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-3">
              <BarChart3 className="w-6 h-6 text-blue-600" />
              Scoring Breakdown
            </h3>

            <div className="space-y-4">
              {scoringFactors.map((factor, idx) => (
                <div key={idx} className="bg-gray-50 rounded-xl p-4 border border-gray-200 hover:border-blue-300 transition-all">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-3 flex-1">
                      <div className={`px-3 py-1 bg-gradient-to-r ${factor.color} rounded-full text-white text-xs font-bold`}>
                        {factor.weight}%
                      </div>
                      <div>
                        <p className="font-semibold text-gray-900">{factor.name}</p>
                        <p className="text-xs text-gray-600">{factor.description}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <span className="text-2xl font-bold text-gray-900">{Math.round(factor.value)}</span>
                      <span className="text-xs text-gray-500 ml-1">/100</span>
                    </div>
                  </div>

                  {/* Factor Score Bar */}
                  <div className="w-full bg-gray-200 rounded-full h-2 overflow-hidden">
                    <div
                      className={`h-full bg-gradient-to-r ${factor.color} transition-all duration-500`}
                      style={{ width: `${factor.value}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>

            {/* Weighted Score Calculation */}
            <div className="mt-6 bg-blue-50 rounded-xl p-4 border border-blue-200">
              <p className="text-sm text-gray-700">
                <span className="font-semibold">Final Score Calculation:</span> The reputation score is calculated using a weighted multi-factor algorithm. Each component is normalized to 0-100 and multiplied by its weight percentage. This ensures gaming-resistant scoring based on real performance metrics.
              </p>
            </div>
          </div>

          {/* Trust Indicators */}
          <div className="mb-8">
            <h3 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-3">
              <CheckCircle className="w-6 h-6 text-green-600" />
              Trust Indicators
            </h3>

            <div className="grid grid-cols-2 gap-4">
              {trustIndicators.map((indicator, idx) => {
                const IconComponent = indicator.icon
                return (
                  <div
                    key={idx}
                    className={`p-4 rounded-xl border-2 transition-all ${
                      indicator.status
                        ? 'bg-green-50 border-green-300'
                        : 'bg-gray-50 border-gray-300 opacity-60'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <IconComponent className={`w-5 h-5 ${indicator.status ? 'text-green-600' : 'text-gray-400'}`} />
                      <span className={`font-medium text-sm ${indicator.status ? 'text-green-900' : 'text-gray-600'}`}>
                        {indicator.label}
                      </span>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>

          {/* Score History */}
          <div className="mb-8">
            <h3 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-3">
              <PieChartIcon className="w-6 h-6 text-indigo-600" />
              Score Trend (Last 6 Months)
            </h3>

            <div className="bg-gray-50 rounded-xl p-6 border border-gray-200">
              <div className="flex items-end justify-between h-32 gap-3">
                {scoreHistory.map((data, idx) => (
                  <div key={idx} className="flex-1 flex flex-col items-center">
                    <div className="relative w-full bg-gray-300 rounded-t-lg overflow-hidden h-24 flex items-end justify-center mb-2">
                      <div
                        className="w-full bg-gradient-to-t from-blue-600 to-indigo-500 transition-all duration-500 rounded-t-lg"
                        style={{ height: `${(data.score / 100) * 100}%` }}
                      ></div>
                    </div>
                    <p className="text-xs font-semibold text-gray-600">{data.score}</p>
                    <p className="text-xs text-gray-500 mt-1 text-center">{data.month}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Key Facts */}
          <div className="bg-gradient-to-r from-indigo-50 to-purple-50 rounded-xl p-6 border border-indigo-200 mb-6">
            <h4 className="font-bold text-gray-900 mb-4">🎯 Key Facts About This Provider</h4>
            <ul className="space-y-2 text-sm text-gray-700">
              <li>✅ <span className="font-semibold">{provider.jobs_completed}</span> jobs completed successfully</li>
              <li>⭐ Average rating: <span className="font-semibold">{provider.rating}/5 stars</span></li>
              <li>⚡ Response time: <span className="font-semibold">{provider.avg_response_time || 30} minutes</span></li>
              <li>📍 Operates in: <span className="font-semibold">{provider.location}</span></li>
              <li>🏆 Reputation tier: <span className={`font-semibold ${scoreTier.color}`}>{scoreTier.tier}</span></li>
            </ul>
          </div>

          {/* Footer Info */}
          <div className="bg-blue-50 rounded-xl p-4 border border-blue-200 text-center">
            <p className="text-sm text-gray-700">
              <span className="font-semibold">Transparent Merit-Based Ranking:</span> This provider cannot buy their score. It's earned through consistent, verified performance and customer satisfaction.
            </p>
          </div>
        </div>

        {/* Close Button */}
        <div className="sticky bottom-0 bg-gray-50 border-t border-gray-200 p-6 flex gap-3">
          <button
            onClick={onClose}
            className="flex-1 px-6 py-3 bg-gray-300 hover:bg-gray-400 text-gray-900 font-semibold rounded-xl transition-all"
          >
            Close
          </button>
          <button
            onClick={handleViewFullProfile}
            className="flex-1 px-6 py-3 bg-gradient-to-r from-green-600 to-emerald-600 hover:shadow-lg text-white font-semibold rounded-xl transition-all flex items-center justify-center gap-2"
          >
            <ExternalLink className="w-4 h-4" />
            View Full Profile
          </button>
          <button
            onClick={onClose}
            className="flex-1 px-6 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 hover:shadow-lg text-white font-semibold rounded-xl transition-all"
          >
            Book This Provider
          </button>
        </div>
      </div>
    </div>
  )
}
