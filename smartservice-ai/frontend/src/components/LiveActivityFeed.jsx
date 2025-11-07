import React, { useState, useEffect } from 'react'

export default function LiveActivityFeed() {
  const [activities, setActivities] = useState([])
  const [isVisible, setIsVisible] = useState(true)

  const activityTemplates = [
    { icon: '🔵', type: 'booking', messages: [
      'John just booked CleanPro in Dhanmondi',
      'Sarah requested ElectroFix in Gulshan',
      'Ahmed hired PlumbPro in Uttara',
      'Fatima booked AC service in Mirpur',
      'Rahman scheduled painting in Banani'
    ]},
    { icon: '⭐', type: 'review', messages: [
      'Anika rated CleanPro 5 stars',
      'Karim gave ElectroFix excellent review',
      'Nadia loved PlumbPro service',
      'Hassan rated 5 stars for AC repair',
      'Lubna praised QuickFix Repairs'
    ]},
    { icon: '✅', type: 'completion', messages: [
      'Cleaning job completed in Dhanmondi',
      'Electrical work finished in Gulshan',
      'Plumbing fixed in Uttara',
      'AC repaired successfully',
      'Painting completed in Banani'
    ]},
    { icon: '🚀', type: 'stats', messages: [
      '15 providers active right now',
      '127 bookings completed today',
      '23 new providers joined this week',
      '98% customer satisfaction rate',
      '342 services completed this week'
    ]}
  ]

  const generateActivity = () => {
    const template = activityTemplates[Math.floor(Math.random() * activityTemplates.length)]
    const message = template.messages[Math.floor(Math.random() * template.messages.length)]
    const timeAgo = Math.floor(Math.random() * 5) + 1
    
    return {
      id: Date.now() + Math.random(),
      icon: template.icon,
      message: message,
      time: `${timeAgo} min ago`,
      type: template.type
    }
  }

  useEffect(() => {
    // Add initial activities
    const initial = [
      generateActivity(),
      generateActivity(),
      generateActivity()
    ]
    setActivities(initial)

    // Add new activity every 5-8 seconds
    const interval = setInterval(() => {
      setActivities(prev => {
        const newActivity = generateActivity()
        const updated = [newActivity, ...prev].slice(0, 5) // Keep only 5 most recent
        return updated
      })
    }, Math.random() * 3000 + 5000) // Random interval 5-8 seconds

    return () => clearInterval(interval)
  }, [])

  if (!isVisible) {
    return (
      <button
        onClick={() => setIsVisible(true)}
        className="fixed bottom-4 right-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white p-3 rounded-full shadow-2xl hover:scale-110 transition-transform z-50"
      >
        <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
        </svg>
      </button>
    )
  }

  return (
    <div className="fixed bottom-4 right-4 bg-white shadow-2xl rounded-2xl p-5 w-80 z-50 border-2 border-gray-100 animate-slideInRight">
      {/* Header */}
      <div className="flex items-center justify-between mb-4 pb-3 border-b border-gray-200">
        <div className="flex items-center gap-2">
          <div className="relative flex h-3 w-3">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500"></span>
          </div>
          <h3 className="font-bold text-gray-900">Live Activity</h3>
        </div>
        <button
          onClick={() => setIsVisible(false)}
          className="text-gray-400 hover:text-gray-600 transition-colors"
        >
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>

      {/* Activity List */}
      <div className="space-y-3 max-h-80 overflow-y-auto">
        {activities.map((activity) => (
          <div
            key={activity.id}
            className="flex items-start gap-3 p-3 bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg hover:shadow-md transition-all duration-300 animate-fadeIn"
          >
            <div className="text-2xl flex-shrink-0">{activity.icon}</div>
            <div className="flex-1 min-w-0">
              <p className="text-sm text-gray-700 font-medium leading-tight">
                {activity.message}
              </p>
              <p className="text-xs text-gray-500 mt-1">{activity.time}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Footer Stats */}
      <div className="mt-4 pt-3 border-t border-gray-200">
        <div className="grid grid-cols-2 gap-3 text-center">
          <div className="bg-green-50 rounded-lg p-2">
            <div className="text-lg font-bold text-green-600">24/7</div>
            <div className="text-xs text-gray-600">Active</div>
          </div>
          <div className="bg-blue-50 rounded-lg p-2">
            <div className="text-lg font-bold text-blue-600">1000+</div>
            <div className="text-xs text-gray-600">Providers</div>
          </div>
        </div>
      </div>
    </div>
  )
}
