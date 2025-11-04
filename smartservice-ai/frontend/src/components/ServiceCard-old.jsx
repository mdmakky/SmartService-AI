import React from 'react'

export default function ServiceCard({ provider, onBookNow }) {
  const reputation = provider.reputation || {}
  const reputationScore = reputation.reputation_score || provider.ai_match_score || 75
  const badge = reputation.badge || 'Standard'
  
  const badgeStyles = {
    'Elite Provider': 'bg-yellow-100 text-yellow-800 border-yellow-300',
    'Verified Pro': 'bg-blue-100 text-blue-800 border-blue-300',
    'Trusted': 'bg-green-100 text-green-800 border-green-300',
    'Standard': 'bg-gray-100 text-gray-800 border-gray-300'
  }

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 hover:shadow-md transition-shadow overflow-hidden">
      {/* Header */}
      <div className="p-5 border-b border-gray-100">
        <div className="flex justify-between items-start mb-3">
          <div className="flex-1">
            <h3 className="font-semibold text-lg text-gray-900">{provider.name}</h3>
            <p className="text-sm text-gray-600 capitalize mt-0.5">{provider.category.replace('_', ' ')}</p>
          </div>
          {provider.ai_match_score && (
            <div className="flex flex-col items-end">
              <span className="text-xs text-gray-500 mb-1">Match</span>
              <span className="text-lg font-bold text-blue-600">{provider.ai_match_score}%</span>
            </div>
          )}
        </div>
        
        {/* Rating and Jobs */}
        <div className="flex items-center gap-4 text-sm">
          <div className="flex items-center">
            <svg className="w-4 h-4 text-yellow-400 fill-current" viewBox="0 0 20 20">
              <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z"/>
            </svg>
            <span className="ml-1 font-medium text-gray-900">{provider.rating}</span>
            <span className="ml-1 text-gray-500">({provider.jobs_completed})</span>
          </div>
          <div className="text-gray-600">
            {provider.location}
          </div>
        </div>
      </div>
      
      {/* Content */}
      <div className="p-5">
        {/* Badge */}
        <div className="mb-4">
          <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium border ${badgeStyles[badge]}`}>
            {badge}
          </span>
        </div>

        {/* Stats */}
        <div className="space-y-2 mb-4 text-sm">
          {provider.avg_response_time && (
            <div className="flex justify-between">
              <span className="text-gray-600">Response Time</span>
              <span className="font-medium text-gray-900">{provider.avg_response_time} min</span>
            </div>
          )}
          {provider.price_range && (
            <div className="flex justify-between">
              <span className="text-gray-600">Price Range</span>
              <span className="font-medium text-gray-900">{provider.price_range}</span>
            </div>
          )}
          {reputationScore && (
            <div className="flex justify-between">
              <span className="text-gray-600">Reputation Score</span>
              <span className="font-medium text-gray-900">{reputationScore}/100</span>
            </div>
          )}
        </div>
        
        {/* Book Button */}
        <button 
          onClick={onBookNow}
          className="w-full py-2.5 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors"
        >
          Book Now
        </button>
      </div>
      
      {/* Available indicator */}
      {provider.available && (
        <div className="px-5 pb-4">
          <div className="flex items-center gap-2 text-xs text-green-600">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
            </span>
            <span className="font-medium">Available Now</span>
          </div>
        </div>
      )}
    </div>
  )
}

