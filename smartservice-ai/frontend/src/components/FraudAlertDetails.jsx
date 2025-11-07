import React, { useState } from 'react';
import { X, AlertTriangle, CheckCircle, Clock, User, Star, TrendingUp, MessageSquare } from 'lucide-react';

const FraudAlertDetails = ({ alert, provider, onClose }) => {
  const [activeTab, setActiveTab] = useState('overview');

  if (!alert) return null;

  // Sample fraud detection log data
  const fraudLog = {
    alertId: alert.id || '#1',
    provider: provider || {
      id: '#8',
      name: 'PestAway BD',
      rating: 4.1,
      joinDate: '2024-08-15',
      totalBookings: 45,
      reviews: 23
    },
    detectionTime: new Date().toLocaleString(),
    severity: alert.severity || 'HIGH',
    status: 'ACTIVE',
    
    // Detection Methods & Evidence
    detectionMethods: [
      {
        method: 'Temporal Clustering',
        severity: 'HIGH',
        evidence: '5+ reviews within 24 hours',
        detected: true,
        details: [
          '5 reviews posted on 2024-11-07 between 14:32 - 15:47',
          'Normal pattern: 0.5-1 review per day',
          'Suspicious velocity: 5x above average'
        ]
      },
      {
        method: 'Rating Variance Analysis',
        severity: 'MEDIUM',
        evidence: 'Unusual rating pattern detected',
        detected: true,
        details: [
          'Historical average: 4.1 stars',
          'Flagged reviews: 5★ (all perfect)',
          'Standard deviation: 2.3 (threshold: 2.0)',
          'All ratings from different IPs'
        ]
      },
      {
        method: 'Text Similarity (NLP)',
        severity: 'HIGH',
        evidence: 'Duplicate/copied content detected',
        detected: true,
        details: [
          'Review 1 & 2: 92% text similarity',
          'Review 1 & 3: 88% text similarity',
          'Review 2 & 5: 85% text similarity',
          'Similar phrases: "excellent work", "highly recommend", "very satisfied"'
        ]
      },
      {
        method: 'Velocity Check',
        severity: 'HIGH',
        evidence: 'New provider with excessive ratings',
        detected: true,
        details: [
          'Provider tenure: 85 days active',
          'Reviews in first 7 days: 10 reviews',
          'Normal new provider: 2-3 reviews/week',
          'Suspicious activity window: Days 75-85'
        ]
      },
      {
        method: 'Cross-reference Check',
        severity: 'MEDIUM',
        evidence: 'Same IP/Device patterns',
        detected: true,
        details: [
          'Reviews from IP: 192.168.1.X (same subnet)',
          'Device fingerprints similar: Chrome on Windows 10',
          'Geolocation: All within 2km radius',
          'Time gaps: 10-15 minutes between reviews'
        ]
      }
    ],

    // Suspicious Reviews
    suspiciousReviews: [
      {
        reviewId: '#R-001',
        reviewer: 'Fatima Ahmed',
        rating: 5,
        date: '2024-11-07 14:32',
        text: 'Excellent work! Highly recommend. Very satisfied with the service. PestAway BD is the best!',
        confidence: '98%',
        flags: ['duplicate_text', 'timing', 'similarity']
      },
      {
        reviewId: '#R-002',
        reviewer: 'Karim Hassan',
        rating: 5,
        date: '2024-11-07 14:45',
        text: 'Excellent work! Highly recommend. Very satisfied with service quality. Highly professional team.',
        confidence: '96%',
        flags: ['duplicate_text', 'timing', 'similarity']
      },
      {
        reviewId: '#R-003',
        reviewer: 'Sanjana Khan',
        rating: 5,
        date: '2024-11-07 15:12',
        text: 'Highly recommend! Excellent work done. Very satisfied. Best service provider in Dhaka.',
        confidence: '94%',
        flags: ['duplicate_text', 'timing', 'similarity']
      },
      {
        reviewId: '#R-004',
        reviewer: 'Mohammad Ali',
        rating: 5,
        date: '2024-11-07 15:33',
        text: 'Very satisfied with work. Highly recommend PestAway. Excellent and professional.',
        confidence: '92%',
        flags: ['duplicate_text', 'timing', 'similarity']
      },
      {
        reviewId: '#R-005',
        reviewer: 'Rina Dutta',
        rating: 5,
        date: '2024-11-07 15:47',
        text: 'Excellent! Highly recommend. Very satisfied. Best in service. Highly professional!',
        confidence: '90%',
        flags: ['duplicate_text', 'timing', 'similarity']
      }
    ],

    // Provider Activity Summary
    activitySummary: {
      totalReviews: 23,
      suspiciousReviews: 5,
      legitimateReviews: 18,
      averageRating: 4.1,
      ratingTrend: 'up',
      lastLegitimateReview: '2024-11-05',
      lastSuspiciousReview: '2024-11-07',
      suspiciousPercentage: '21.7%'
    },

    // Recommended Actions
    recommendedActions: [
      {
        action: 'SUSPEND_REVIEWS',
        severity: 'HIGH',
        description: 'Suspend all reviews from the suspicious batch',
        impactScore: 'HIGH',
        implemented: false
      },
      {
        action: 'NOTIFY_PROVIDER',
        severity: 'MEDIUM',
        description: 'Send violation notice to provider',
        impactScore: 'MEDIUM',
        implemented: false
      },
      {
        action: 'VERIFY_BOOKINGS',
        severity: 'MEDIUM',
        description: 'Verify actual bookings for suspicious reviews',
        impactScore: 'HIGH',
        implemented: false
      },
      {
        action: 'TEMPORARY_SUPPRESSION',
        severity: 'HIGH',
        description: 'Reduce provider visibility for 30 days',
        impactScore: 'MEDIUM',
        implemented: false
      },
      {
        action: 'MONITOR_ACCOUNT',
        severity: 'LOW',
        description: 'Increase monitoring frequency to weekly',
        impactScore: 'LOW',
        implemented: true
      }
    ]
  };

  const getSeverityColor = (severity) => {
    switch (severity) {
      case 'HIGH': return 'bg-red-100 text-red-800 border-red-300';
      case 'MEDIUM': return 'bg-yellow-100 text-yellow-800 border-yellow-300';
      case 'LOW': return 'bg-blue-100 text-blue-800 border-blue-300';
      default: return 'bg-gray-100 text-gray-800 border-gray-300';
    }
  };

  const getSeverityIcon = (severity) => {
    switch (severity) {
      case 'HIGH': return 'text-red-600';
      case 'MEDIUM': return 'text-yellow-600';
      case 'LOW': return 'text-blue-600';
      default: return 'text-gray-600';
    }
  };

  const getStatusColor = (detected) => {
    return detected ? 'text-red-600' : 'text-green-600';
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg shadow-2xl max-w-5xl w-full max-h-96 overflow-y-auto">
        
        {/* Header */}
        <div className="sticky top-0 bg-gradient-to-r from-red-50 to-orange-50 border-b border-red-200 p-6 flex justify-between items-start">
          <div className="flex-1">
            <div className="flex items-center gap-3 mb-2">
              <AlertTriangle className="text-red-600" size={24} />
              <h2 className="text-2xl font-bold text-red-900">Fraud Alert Details</h2>
              <span className={`px-3 py-1 rounded-full text-sm font-semibold border ${getSeverityColor(fraudLog.severity)}`}>
                {fraudLog.severity}
              </span>
            </div>
            <p className="text-red-700 text-sm">Alert ID: {fraudLog.alertId} | Detected: {fraudLog.detectionTime}</p>
          </div>
          <button onClick={onClose} className="text-gray-500 hover:text-gray-700">
            <X size={24} />
          </button>
        </div>

        {/* Tabs */}
        <div className="flex border-b bg-gray-50 sticky top-16">
          {['overview', 'detection', 'reviews', 'activity', 'actions'].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-6 py-3 font-medium text-sm transition-all ${
                activeTab === tab
                  ? 'border-b-2 border-red-600 text-red-700 bg-white'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              {tab.charAt(0).toUpperCase() + tab.slice(1)}
            </button>
          ))}
        </div>

        {/* Content */}
        <div className="p-6">
          
          {/* OVERVIEW TAB */}
          {activeTab === 'overview' && (
            <div className="space-y-6">
              {/* Provider Card */}
              <div className="bg-gradient-to-r from-blue-50 to-indigo-50 border-2 border-blue-200 rounded-lg p-6">
                <h3 className="text-lg font-bold text-blue-900 mb-4 flex items-center gap-2">
                  <User size={20} /> Provider Information
                </h3>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                  <div>
                    <p className="text-sm text-blue-700 font-semibold">Provider ID</p>
                    <p className="text-lg font-bold text-blue-900">{fraudLog.provider.id}</p>
                  </div>
                  <div>
                    <p className="text-sm text-blue-700 font-semibold">Provider Name</p>
                    <p className="text-lg font-bold text-blue-900">{fraudLog.provider.name}</p>
                  </div>
                  <div>
                    <p className="text-sm text-blue-700 font-semibold">Join Date</p>
                    <p className="text-lg font-bold text-blue-900">{fraudLog.provider.joinDate}</p>
                  </div>
                  <div>
                    <p className="text-sm text-blue-700 font-semibold">Current Rating</p>
                    <div className="flex items-center gap-1">
                      <span className="text-lg font-bold text-blue-900">{fraudLog.provider.rating}</span>
                      <Star size={16} className="text-yellow-500 fill-yellow-500" />
                    </div>
                  </div>
                  <div>
                    <p className="text-sm text-blue-700 font-semibold">Total Bookings</p>
                    <p className="text-lg font-bold text-blue-900">{fraudLog.provider.totalBookings}</p>
                  </div>
                  <div>
                    <p className="text-sm text-blue-700 font-semibold">Total Reviews</p>
                    <p className="text-lg font-bold text-blue-900">{fraudLog.provider.reviews}</p>
                  </div>
                </div>
              </div>

              {/* Fraud Summary */}
              <div className="bg-gradient-to-r from-orange-50 to-red-50 border-2 border-orange-200 rounded-lg p-6">
                <h3 className="text-lg font-bold text-orange-900 mb-4 flex items-center gap-2">
                  <AlertTriangle size={20} /> Fraud Summary
                </h3>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div className="bg-white rounded p-3 border border-orange-200">
                    <p className="text-sm text-orange-700 font-semibold">Alert Status</p>
                    <p className="text-lg font-bold text-red-600">{fraudLog.status}</p>
                  </div>
                  <div className="bg-white rounded p-3 border border-orange-200">
                    <p className="text-sm text-orange-700 font-semibold">Severity Level</p>
                    <p className="text-lg font-bold text-red-600">{fraudLog.severity}</p>
                  </div>
                  <div className="bg-white rounded p-3 border border-orange-200">
                    <p className="text-sm text-orange-700 font-semibold">Detection Methods Hit</p>
                    <p className="text-lg font-bold text-red-600">5/5</p>
                  </div>
                  <div className="bg-white rounded p-3 border border-orange-200">
                    <p className="text-sm text-orange-700 font-semibold">Suspicious Reviews</p>
                    <p className="text-lg font-bold text-red-600">{fraudLog.suspiciousReviews.length}</p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* DETECTION TAB */}
          {activeTab === 'detection' && (
            <div className="space-y-4">
              <h3 className="text-lg font-bold text-gray-900 mb-4">Detection Methods & Evidence</h3>
              {fraudLog.detectionMethods.map((method, idx) => (
                <div key={idx} className={`border-2 rounded-lg p-4 ${getSeverityColor(method.severity)}`}>
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex-1">
                      <h4 className="font-bold text-base mb-1">{method.method}</h4>
                      <p className="text-sm opacity-90">{method.evidence}</p>
                    </div>
                    <div className="flex items-center gap-2">
                      {method.detected ? (
                        <CheckCircle className="text-red-600" size={20} />
                      ) : (
                        <CheckCircle className="text-green-600" size={20} />
                      )}
                    </div>
                  </div>
                  <div className="mt-3 space-y-1 bg-white bg-opacity-50 rounded p-3">
                    {method.details.map((detail, i) => (
                      <p key={i} className="text-sm">• {detail}</p>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* REVIEWS TAB */}
          {activeTab === 'reviews' && (
            <div className="space-y-4">
              <h3 className="text-lg font-bold text-gray-900 mb-4">Suspicious Reviews ({fraudLog.suspiciousReviews.length})</h3>
              {fraudLog.suspiciousReviews.map((review, idx) => (
                <div key={idx} className="bg-red-50 border-2 border-red-200 rounded-lg p-4">
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <p className="font-bold text-gray-900">{review.reviewer}</p>
                      <p className="text-sm text-gray-600">{review.reviewId} • {review.date}</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="flex items-center">
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            size={14}
                            className={i < review.rating ? 'text-yellow-500 fill-yellow-500' : 'text-gray-300'}
                          />
                        ))}
                      </div>
                      <span className="text-xs bg-red-200 text-red-800 px-2 py-1 rounded font-semibold">
                        {review.confidence} Suspicious
                      </span>
                    </div>
                  </div>
                  <p className="text-gray-800 bg-white bg-opacity-50 p-3 rounded mb-2 italic">"{review.text}"</p>
                  <div className="flex flex-wrap gap-2">
                    {review.flags.map((flag, i) => (
                      <span key={i} className="text-xs bg-red-200 text-red-800 px-2 py-1 rounded">
                        {flag.replace('_', ' ')}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* ACTIVITY TAB */}
          {activeTab === 'activity' && (
            <div className="space-y-4">
              <h3 className="text-lg font-bold text-gray-900 mb-4">Provider Activity Summary</h3>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {[
                  { label: 'Total Reviews', value: fraudLog.activitySummary.totalReviews, color: 'bg-blue-100 text-blue-900' },
                  { label: 'Legitimate Reviews', value: fraudLog.activitySummary.legitimateReviews, color: 'bg-green-100 text-green-900' },
                  { label: 'Suspicious Reviews', value: fraudLog.activitySummary.suspiciousReviews, color: 'bg-red-100 text-red-900' },
                  { label: 'Avg Rating', value: fraudLog.activitySummary.averageRating, color: 'bg-yellow-100 text-yellow-900' },
                  { label: 'Suspicious %', value: fraudLog.activitySummary.suspiciousPercentage, color: 'bg-orange-100 text-orange-900' },
                  { label: 'Rating Trend', value: fraudLog.activitySummary.ratingTrend.toUpperCase(), color: 'bg-purple-100 text-purple-900' }
                ].map((item, idx) => (
                  <div key={idx} className={`${item.color} rounded-lg p-4 text-center border-2 border-opacity-30`}>
                    <p className="text-sm font-semibold opacity-75">{item.label}</p>
                    <p className="text-2xl font-bold">{item.value}</p>
                  </div>
                ))}
              </div>
              <div className="bg-blue-50 border-2 border-blue-200 rounded-lg p-4 mt-4">
                <p className="text-sm text-blue-900">
                  <span className="font-bold">Last Legitimate Review:</span> {fraudLog.activitySummary.lastLegitimateReview}
                </p>
                <p className="text-sm text-red-900 mt-2">
                  <span className="font-bold">Last Suspicious Activity:</span> {fraudLog.activitySummary.lastSuspiciousReview}
                </p>
              </div>
            </div>
          )}

          {/* ACTIONS TAB */}
          {activeTab === 'actions' && (
            <div className="space-y-4">
              <h3 className="text-lg font-bold text-gray-900 mb-4">Recommended & Implemented Actions</h3>
              {fraudLog.recommendedActions.map((action, idx) => (
                <div key={idx} className={`border-2 rounded-lg p-4 ${
                  action.implemented
                    ? 'bg-green-50 border-green-300'
                    : getSeverityColor(action.severity)
                }`}>
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <h4 className="font-bold text-base">{action.action.replace('_', ' ')}</h4>
                        {action.implemented && (
                          <span className="text-xs bg-green-200 text-green-800 px-2 py-1 rounded font-semibold">
                            IMPLEMENTED
                          </span>
                        )}
                        {!action.implemented && (
                          <span className={`text-xs px-2 py-1 rounded font-semibold ${
                            action.severity === 'HIGH' ? 'bg-red-200 text-red-800' : 'bg-yellow-200 text-yellow-800'
                          }`}>
                            {action.severity}
                          </span>
                        )}
                      </div>
                      <p className="text-sm mb-2">{action.description}</p>
                      <p className="text-xs opacity-75">Impact Score: <span className="font-semibold">{action.impactScore}</span></p>
                    </div>
                    <button className={`px-4 py-2 rounded font-semibold text-sm transition-all ${
                      action.implemented
                        ? 'bg-green-600 text-white cursor-not-allowed'
                        : 'bg-red-600 text-white hover:bg-red-700'
                    }`}>
                      {action.implemented ? 'Applied' : 'Apply'}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="border-t bg-gray-50 p-4 flex justify-end gap-3">
          <button
            onClick={onClose}
            className="px-6 py-2 border border-gray-300 rounded-lg font-semibold text-gray-700 hover:bg-gray-100 transition-all"
          >
            Close
          </button>
          <button className="px-6 py-2 bg-red-600 text-white rounded-lg font-semibold hover:bg-red-700 transition-all">
            Take Action
          </button>
        </div>
      </div>
    </div>
  );
};

export default FraudAlertDetails;
