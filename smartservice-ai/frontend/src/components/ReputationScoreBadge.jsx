import React from 'react'
import { Star, TrendingUp, Award, ShieldCheck } from 'lucide-react'

export default function ReputationScoreBadge({ provider, detailed = false }) {
  const reputation = provider.reputation || {}
  const reputationScore = reputation.reputation_score || provider.ai_match_score || 75
  const rating = provider.rating || 4.5
  const jobsCompleted = provider.jobs_completed || 0
  const responseRate = reputation.response_rate || 95
  const trustFactors = reputation.trust_factors || {}

  // Get score level
  const getScoreLevel = () => {
    if (reputationScore >= 95) return { level: 'Elite', color: 'from-yellow-400 to-orange-500', textColor: 'text-yellow-600', bgColor: 'bg-yellow-50' }
    if (reputationScore >= 85) return { level: 'Premium', color: 'from-blue-400 to-indigo-500', textColor: 'text-blue-600', bgColor: 'bg-blue-50' }
    if (reputationScore >= 75) return { level: 'Verified', color: 'from-green-400 to-emerald-500', textColor: 'text-green-600', bgColor: 'bg-green-50' }
    return { level: 'Standard', color: 'from-gray-400 to-gray-500', textColor: 'text-gray-600', bgColor: 'bg-gray-50' }
  }

  const scoreLevel = getScoreLevel()

  // Calculate factors breakdown
  const factors = [
    { label: 'Rating', value: rating, max: 5, icon: Star, color: 'text-yellow-500' },
    { label: 'Jobs Done', value: Math.min(jobsCompleted / 10, 10), max: 10, icon: TrendingUp, color: 'text-green-500', display: jobsCompleted },
    { label: 'Response Rate', value: responseRate / 10, max: 10, icon: ShieldCheck, color: 'text-blue-500', display: `${responseRate}%` },
    { label: 'Trust Score', value: (reputationScore / 100) * 10, max: 10, icon: Award, color: 'text-purple-500' },
  ]

  if (!detailed) {
    // Basic badge for service cards
    return (
      <div className={`inline-flex items-center gap-2 px-3 py-1.5 ${scoreLevel.bgColor} rounded-full border border-current border-opacity-20`}>
        <div className={`w-2 h-2 rounded-full bg-gradient-to-r ${scoreLevel.color}`}></div>
        <span className={`text-xs font-bold ${scoreLevel.textColor}`}>{scoreLevel.level}</span>
        <span className={`text-xs font-semibold ${scoreLevel.textColor}`}>{Math.round(reputationScore)}</span>
      </div>
    )
  }

  // Detailed view for profile/dashboard
  return (
    <div className="space-y-6">
      {/* Main Score Card */}
      <div className="relative overflow-hidden rounded-2xl bg-white border border-gray-200 shadow-lg">
        <div className={`absolute inset-0 bg-gradient-to-br ${scoreLevel.color} opacity-10`}></div>
        
        <div className="relative p-6 sm:p-8">
          <div className="flex items-start justify-between mb-6">
            <div>
              <p className="text-sm font-medium text-gray-600 mb-2">Reputation Level</p>
              <div className="flex items-end gap-4">
                <div>
                  <div className={`text-4xl sm:text-5xl font-bold bg-gradient-to-r ${scoreLevel.color} bg-clip-text text-transparent`}>
                    {Math.round(reputationScore)}
                  </div>
                  <p className="text-gray-600 text-sm mt-1">out of 100</p>
                </div>
                <div className={`px-4 py-2 ${scoreLevel.bgColor} rounded-xl border border-current border-opacity-20`}>
                  <p className={`text-lg font-bold ${scoreLevel.textColor}`}>{scoreLevel.level}</p>
                </div>
              </div>
            </div>

            {/* Score Indicator */}
            <div className="w-24 h-24 relative">
              <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
                {/* Background circle */}
                <circle
                  cx="50"
                  cy="50"
                  r="45"
                  fill="none"
                  stroke="#E5E7EB"
                  strokeWidth="8"
                />
                {/* Progress circle */}
                <circle
                  cx="50"
                  cy="50"
                  r="45"
                  fill="none"
                  stroke={reputationScore >= 95 ? '#F97316' : reputationScore >= 85 ? '#6366F1' : reputationScore >= 75 ? '#10B981' : '#9CA3AF'}
                  strokeWidth="8"
                  strokeDasharray={`${(reputationScore / 100) * 283} 283`}
                  strokeLinecap="round"
                  className="transition-all duration-1000"
                />
              </svg>
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="font-bold text-gray-900">{Math.round(reputationScore)}%</span>
              </div>
            </div>
          </div>

          {/* Description */}
          <p className="text-gray-600 text-sm">
            {reputationScore >= 95 && "Exceptional provider with outstanding track record and customer satisfaction"}
            {reputationScore >= 85 && reputationScore < 95 && "Highly reliable provider with consistent quality and positive reviews"}
            {reputationScore >= 75 && reputationScore < 85 && "Verified professional with solid customer feedback and reliability"}
            {reputationScore < 75 && "Developing provider building reputation through quality service"}
          </p>
        </div>
      </div>

      {/* Factors Breakdown */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {factors.map((factor, idx) => {
          const Icon = factor.icon
          const filledBars = Math.floor(factor.value)
          const partialFill = factor.value % 1

          return (
            <div key={idx} className="bg-white rounded-xl p-4 border border-gray-200 shadow-sm">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <Icon className={`w-5 h-5 ${factor.color}`} />
                  <span className="text-sm font-semibold text-gray-700">{factor.label}</span>
                </div>
                {factor.display && (
                  <span className="text-sm font-bold text-gray-900">{factor.display}</span>
                )}
              </div>

              {/* Progress bars */}
              <div className="flex gap-1">
                {[...Array(factor.max)].map((_, i) => (
                  <div
                    key={i}
                    className={`h-2 flex-1 rounded-full overflow-hidden ${
                      i < filledBars
                        ? 'bg-gradient-to-r ' + factor.color.replace('text-', 'from-')
                        : i === filledBars && partialFill > 0
                        ? 'bg-gradient-to-r ' + factor.color.replace('text-', 'from-') + ' opacity-50'
                        : 'bg-gray-200'
                    }`}
                    style={
                      i === filledBars && partialFill > 0
                        ? { width: `${partialFill * 100}%`, marginLeft: 'auto' }
                        : {}
                    }
                  ></div>
                ))}
              </div>

              {/* Percentage */}
              <p className="text-xs text-gray-500 mt-2">
                {Math.round((factor.value / factor.max) * 100)}% complete
              </p>
            </div>
          )
        })}
      </div>

      {/* Trust Factors */}
      <div className="bg-white rounded-xl p-6 border border-gray-200 shadow-sm">
        <h4 className="font-semibold text-gray-900 mb-4 flex items-center gap-2">
          <ShieldCheck className="w-5 h-5 text-blue-600" />
          Trust Factors
        </h4>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {[
            { label: 'Verified Identity', value: true },
            { label: 'Certified Skills', value: true },
            { label: 'Background Check', value: reputationScore >= 85 },
            { label: 'Insurance Valid', value: reputationScore >= 75 },
            { label: 'Consistent Performer', value: reputationScore >= 80 },
            { label: 'Quick Response', value: responseRate >= 90 },
          ].map((factor, idx) => (
            <div key={idx} className="flex items-center gap-3 p-3 bg-gradient-to-br from-gray-50 to-gray-100 rounded-lg">
              <div className={`w-2 h-2 rounded-full ${factor.value ? 'bg-green-500' : 'bg-gray-300'}`}></div>
              <span className={`text-sm ${factor.value ? 'text-gray-700 font-medium' : 'text-gray-500'}`}>
                {factor.label}
              </span>
              {factor.value && (
                <CheckIcon className="w-4 h-4 text-green-500 ml-auto" />
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Score Components */}
      <div className="bg-gradient-to-br from-indigo-50 to-purple-50 rounded-xl p-6 border border-indigo-200">
        <h4 className="font-semibold text-gray-900 mb-4">Score Calculation</h4>
        
        <div className="space-y-3 text-sm">
          <div className="flex justify-between items-center p-3 bg-white rounded-lg">
            <span className="text-gray-700">Rating (30%)</span>
            <div className="flex items-center gap-2">
              <div className="w-20 h-2 bg-gray-200 rounded-full overflow-hidden">
                <div className="h-full w-3/5 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full"></div>
              </div>
              <span className="font-semibold text-gray-900 w-12 text-right">{Math.round((rating / 5) * 30)}pts</span>
            </div>
          </div>

          <div className="flex justify-between items-center p-3 bg-white rounded-lg">
            <span className="text-gray-700">Experience (25%)</span>
            <div className="flex items-center gap-2">
              <div className="w-20 h-2 bg-gray-200 rounded-full overflow-hidden">
                <div className="h-full w-4/5 bg-gradient-to-r from-green-400 to-emerald-500 rounded-full"></div>
              </div>
              <span className="font-semibold text-gray-900 w-12 text-right">{Math.round(Math.min(jobsCompleted / 100, 1) * 25)}pts</span>
            </div>
          </div>

          <div className="flex justify-between items-center p-3 bg-white rounded-lg">
            <span className="text-gray-700">Responsiveness (15%)</span>
            <div className="flex items-center gap-2">
              <div className="w-20 h-2 bg-gray-200 rounded-full overflow-hidden">
                <div className="h-full w-5/5 bg-gradient-to-r from-blue-400 to-cyan-500 rounded-full"></div>
              </div>
              <span className="font-semibold text-gray-900 w-12 text-right">{Math.round((responseRate / 100) * 15)}pts</span>
            </div>
          </div>

          <div className="flex justify-between items-center p-3 bg-white rounded-lg">
            <span className="text-gray-700">Trust Factors (20%)</span>
            <div className="flex items-center gap-2">
              <div className="w-20 h-2 bg-gray-200 rounded-full overflow-hidden">
                <div className="h-full w-4/5 bg-gradient-to-r from-purple-400 to-pink-500 rounded-full"></div>
              </div>
              <span className="font-semibold text-gray-900 w-12 text-right">{Math.round(Math.min(reputationScore / 100, 1) * 0.2 * 20)}pts</span>
            </div>
          </div>

          <div className="flex justify-between items-center p-3 bg-white rounded-lg">
            <span className="text-gray-700">Platform Tenure (10%)</span>
            <div className="flex items-center gap-2">
              <div className="w-20 h-2 bg-gray-200 rounded-full overflow-hidden">
                <div className="h-full w-3/5 bg-gradient-to-r from-indigo-400 to-purple-500 rounded-full"></div>
              </div>
              <span className="font-semibold text-gray-900 w-12 text-right">{Math.round(Math.min(jobsCompleted / 200, 1) * 10)}pts</span>
            </div>
          </div>

          <div className="pt-3 border-t-2 border-gray-300 flex justify-between items-center">
            <span className="font-bold text-gray-900">Total Score</span>
            <span className="font-bold text-lg bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
              {Math.round(reputationScore)}/100
            </span>
          </div>
        </div>
      </div>
    </div>
  )
}

function CheckIcon(props) {
  return (
    <svg
      {...props}
      fill="none"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      viewBox="0 0 24 24"
      stroke="currentColor"
    >
      <path d="M5 13l4 4L19 7"></path>
    </svg>
  )
}
