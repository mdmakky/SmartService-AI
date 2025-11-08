import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import ReputationScoreBadge from './ReputationScoreBadge'
import ReputationScoreModal from './ReputationScoreModal'

export default function ServiceCard({ provider, onBookNow }) {
  const navigate = useNavigate()
  const [showReputationModal, setShowReputationModal] = useState(false)
  const reputation = provider.reputation || {}
  const reputationScore = reputation.reputation_score || provider.ai_match_score || 75
  const matchScore = provider.ai_match_score || 85
  
  const getBadgeGradient = () => {
    if (reputationScore >= 95) return 'from-yellow-400 to-orange-500'
    if (reputationScore >= 85) return 'from-blue-400 to-indigo-500'
    if (reputationScore >= 75) return 'from-green-400 to-emerald-500'
    return 'from-gray-400 to-gray-500'
  }

  const getBadgeLabel = () => {
    if (reputationScore >= 95) return 'Elite'
    if (reputationScore >= 85) return 'Premium'
    if (reputationScore >= 75) return 'Verified'
    return 'Standard'
  }

  return (
    <div className="group relative">
      {/* Glow effect on hover */}
      <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 via-cyan-600 to-teal-600 rounded-3xl blur-xl opacity-0 group-hover:opacity-20 transition-all duration-500"></div>
      
      <div className="relative bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden border border-gray-100 group-hover:-translate-y-1">
        {/* Header with gradient */}
        <div className="relative h-32 bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 overflow-hidden">
          <div className="absolute inset-0 opacity-30" style={{backgroundImage: "url(\"data:image/svg+xml,%3Csvg width='40' height='40' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M0 10 L40 10 M10 0 L10 40 M0 20 L40 20 M20 0 L20 40 M0 30 L40 30 M30 0 L30 40' fill='none' stroke='white' stroke-opacity='0.1' stroke-width='1'/%3E%3C/svg%3E\")"}}></div>
          
          {/* Reputation Badge */}
          <div className="absolute top-4 right-4">
            <ReputationScoreBadge provider={provider} detailed={false} />
          </div>
          
          {/* Match Score */}
          <div className="absolute bottom-4 left-4">
            <div className="flex items-center gap-2 bg-white/20 backdrop-blur-md px-4 py-2 rounded-xl">
              <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 20 20">
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
              </svg>
              <span className="text-sm font-bold text-white">{matchScore}% Match</span>
            </div>
          </div>
        </div>

        <div className="p-6">
          {/* Provider Info */}
          <div className="mb-4">
            <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors">
              {provider.name}
            </h3>
            <p className="text-sm text-gray-600 capitalize flex items-center gap-2">
              <span className="w-2 h-2 bg-green-500 rounded-full"></span>
              {provider.category.replace('_', ' ')}
            </p>
          </div>

          {/* Rating */}
          <div className="flex items-center gap-3 mb-4 pb-4 border-b border-gray-100">
            <div className="flex items-center gap-1">
              {[...Array(5)].map((_, i) => (
                <svg
                  key={i}
                  className={`w-5 h-5 ${i < Math.floor(provider.rating) ? 'text-yellow-400' : 'text-gray-300'}`}
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
                </svg>
              ))}
            </div>
            <span className="text-lg font-bold text-gray-900">{provider.rating}</span>
            <span className="text-sm text-gray-500">({provider.jobs_completed})</span>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-2 gap-3 mb-6">
            {provider.avg_response_time && (
              <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl p-3">
                <div className="text-xs text-gray-600 mb-1">Response</div>
                <div className="text-base font-bold text-blue-600">{provider.avg_response_time} min</div>
              </div>
            )}
            {provider.price_range && (
              <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-3">
                <div className="text-xs text-gray-600 mb-1">Price</div>
                <div className="text-base font-bold text-green-600">{provider.price_range}</div>
              </div>
            )}
            <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl p-3 col-span-2">
              <div className="text-xs text-gray-600 mb-1">Location</div>
              <div className="text-sm font-bold text-cyan-600">{provider.location}</div>
            </div>
          </div>

          {/* Availability */}
          {provider.available && (
            <div className="flex items-center gap-2 mb-4 p-3 bg-green-50 rounded-lg border border-green-200">
              <div className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-green-500"></span>
              </div>
              <span className="text-sm font-semibold text-green-700">Available Now</span>
            </div>
          )}

          {/* Action Buttons */}
          <div className="flex gap-2">
            <button
              onClick={() => setShowReputationModal(true)}
              className="flex-1 py-3 rounded-xl font-semibold transition-all duration-300 bg-gradient-to-r from-purple-600 to-indigo-600 text-white hover:shadow-xl hover:shadow-purple-500/50 hover:scale-105"
            >
              View Profile
            </button>
            <button
              onClick={onBookNow}
              className="flex-1 py-3 rounded-xl font-semibold transition-all duration-300 bg-gradient-to-r from-blue-600 via-cyan-600 to-teal-600 text-white hover:shadow-xl hover:shadow-blue-500/50 hover:scale-105"
            >
              Book Now
            </button>
          </div>
        </div>
      </div>

      {/* Reputation Score Modal */}
      <ReputationScoreModal 
        provider={provider} 
        isOpen={showReputationModal} 
        onClose={() => setShowReputationModal(false)} 
      />
    </div>
  )
}
