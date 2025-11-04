import React, { useEffect, useState } from 'react'
import ServiceCard from '../components/ServiceCard'
import Chatbot from '../components/Chatbot'
import { API_BASE } from '../App'

export default function Home(){
  const [providers, setProviders] = useState([])
  const [category, setCategory] = useState('cleaning')
  const [location, setLocation] = useState('Dhaka')
  const [loading, setLoading] = useState(false)
  const [showBookingModal, setShowBookingModal] = useState(false)
  const [selectedProvider, setSelectedProvider] = useState(null)

  const categories = [
    { id: 'cleaning', name: 'Cleaning', icon: '🧹' },
    { id: 'plumbing', name: 'Plumbing', icon: '🔧' },
    { id: 'electrical', name: 'Electrical', icon: '⚡' },
    { id: 'ac_repair', name: 'AC Repair', icon: '❄️' },
    { id: 'painting', name: 'Painting', icon: '🎨' },
    { id: 'carpentry', name: 'Carpentry', icon: '🪚' },
    { id: 'pest_control', name: 'Pest Control', icon: '🐛' },
  ]

  const locations = ['Dhaka', 'Chittagong', 'Sylhet', 'Rajshahi', 'Khulna']

  useEffect(()=>{
    fetchProviders()
  }, [category, location])

  const fetchProviders = async () => {
    setLoading(true)
    try {
      const response = await fetch(`${API_BASE}/ai/match?category=${category}&location=${location}`)
      const data = await response.json()
      setProviders(data.providers || [])
    } catch (error) {
      console.error('Error fetching providers:', error)
      setProviders([])
    } finally {
      setLoading(false)
    }
  }

  const handleBookNow = (provider) => {
    setSelectedProvider(provider)
    setShowBookingModal(true)
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section - More Professional */}
      <section className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="text-center max-w-3xl mx-auto">
            <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">
              Find Trusted Service Providers
            </h1>
            <p className="text-xl text-gray-600 mb-8">
              AI-powered platform connecting you with verified professionals for home services
            </p>
            <div className="flex flex-wrap justify-center gap-6 text-sm">
              <div className="flex items-center gap-2 text-gray-700">
                <svg className="w-5 h-5 text-blue-600" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"/>
                </svg>
                <span>AI-Verified Providers</span>
              </div>
              <div className="flex items-center gap-2 text-gray-700">
                <svg className="w-5 h-5 text-blue-600" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"/>
                </svg>
                <span>Instant Booking</span>
              </div>
              <div className="flex items-center gap-2 text-gray-700">
                <svg className="w-5 h-5 text-blue-600" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"/>
                </svg>
                <span>Verified Reviews</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Search Section - Cleaner Design */}
        <section className="mb-12">
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-6">Find Your Service</h2>
            
            {/* Category Selection */}
            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-700 mb-3">Service Category</label>
              <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3">
                {categories.map(cat => (
                  <button
                    key={cat.id}
                    onClick={() => setCategory(cat.id)}
                    className={`p-3 rounded-lg border text-center transition-all ${
                      category === cat.id 
                        ? 'border-blue-600 bg-blue-50 text-blue-700' 
                        : 'border-gray-300 hover:border-gray-400 text-gray-700'
                    }`}
                  >
                    <div className="text-2xl mb-1">{cat.icon}</div>
                    <div className="text-xs font-medium">{cat.name}</div>
                  </button>
                ))}
              </div>
            </div>

            {/* Location Selection */}
            <div className="flex gap-4">
              <div className="flex-1">
                <label className="block text-sm font-medium text-gray-700 mb-2">Location</label>
                <select 
                  value={location} 
                  onChange={e => setLocation(e.target.value)}
                  className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
                >
                  {locations.map(loc => (
                    <option key={loc} value={loc}>{loc}</option>
                  ))}
                </select>
              </div>
              <div className="flex items-end">
                <button 
                  onClick={fetchProviders}
                  className="px-6 py-2.5 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors"
                >
                  Search
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* AI Insights - Subtle */}
        {providers.length > 0 && (
          <div className="mb-6 bg-blue-50 border border-blue-200 rounded-lg p-4">
            <div className="flex items-start gap-3">
              <div className="flex-shrink-0">
                <svg className="w-5 h-5 text-blue-600" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd"/>
                </svg>
              </div>
              <div>
                <p className="text-sm text-blue-900 font-medium">AI-Powered Matching</p>
                <p className="text-sm text-blue-700 mt-1">
                  {providers.length} providers matched based on location, ratings, and availability
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Providers Section */}
        <section>
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-xl font-semibold text-gray-900">
              Available Providers
            </h2>
            <div className="text-sm text-gray-600">
              {providers.length} {providers.length === 1 ? 'result' : 'results'}
            </div>
          </div>

          {loading ? (
            <div className="text-center py-16">
              <div className="inline-block animate-spin rounded-full h-12 w-12 border-4 border-blue-600 border-t-transparent"></div>
              <p className="mt-4 text-gray-600">Loading providers...</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {providers.map(provider => (
                <ServiceCard 
                  key={provider.id} 
                  provider={provider}
                  onBookNow={() => handleBookNow(provider)}
                />
              ))}
            </div>
          )}

          {!loading && providers.length === 0 && (
            <div className="text-center py-16 bg-white rounded-lg border border-gray-200">
              <svg className="mx-auto h-12 w-12 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
              <h3 className="mt-4 text-lg font-medium text-gray-900">No providers found</h3>
              <p className="mt-2 text-gray-600">Try adjusting your search criteria</p>
            </div>
          )}
        </section>

        {/* Features Section - Professional */}
        <section className="mt-16">
          <h2 className="text-2xl font-semibold text-gray-900 text-center mb-10">
            Why Choose Our Platform
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <FeatureCard 
              icon={
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              }
              title="AI Matching"
              description="Smart algorithm finds the best provider for your needs"
            />
            <FeatureCard 
              icon={
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              }
              title="Fraud Protection"
              description="Advanced AI detects and prevents suspicious activity"
            />
            <FeatureCard 
              icon={
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
                </svg>
              }
              title="Verified Reviews"
              description="Only authentic reviews from real customers"
            />
            <FeatureCard 
              icon={
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                </svg>
              }
              title="Data Insights"
              description="Providers get demand forecasting and analytics"
            />
          </div>
        </section>
      </div>

      {/* Chatbot */}
      <Chatbot />

      {/* Booking Modal */}
      {showBookingModal && (
        <BookingModal 
          provider={selectedProvider}
          onClose={() => setShowBookingModal(false)}
        />
      )}
    </div>
  )
}

function FeatureCard({ icon, title, description }) {
  return (
    <div className="bg-white p-6 rounded-lg border border-gray-200 hover:shadow-md transition-shadow">
      <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center text-blue-600 mb-4">
        {icon}
      </div>
      <h3 className="text-base font-semibold text-gray-900 mb-2">{title}</h3>
      <p className="text-sm text-gray-600">{description}</p>
    </div>
  )
}

function BookingModal({ provider, onClose }) {
  const [bookingData, setBookingData] = useState({
    date: '',
    time: '',
    description: ''
  })
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    
    try {
      const response = await fetch(`${API_BASE}/bookings/create`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          provider_id: provider.id,
          user_id: 1,
          service_type: provider.category,
          scheduled_date: bookingData.date,
          scheduled_time: bookingData.time,
          location: provider.location,
          description: bookingData.description
        })
      })
      
      if (response.ok) {
        setSubmitted(true)
        setTimeout(() => onClose(), 2500)
      }
    } catch (error) {
      console.error('Booking error:', error)
    }
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg shadow-xl max-w-md w-full p-6 relative">
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-gray-600"
        >
          <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
        
        {!submitted ? (
          <>
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Book Service</h2>
            <div className="mb-6 p-4 bg-gray-50 rounded-lg border border-gray-200">
              <h3 className="font-semibold text-gray-900">{provider.name}</h3>
              <p className="text-sm text-gray-600 capitalize mt-1">{provider.category.replace('_', ' ')}</p>
              <div className="flex items-center mt-2">
                <svg className="w-4 h-4 text-yellow-400 fill-current" viewBox="0 0 20 20">
                  <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z"/>
                </svg>
                <span className="ml-1 font-medium text-gray-900">{provider.rating}</span>
              </div>
            </div>
            
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Preferred Date</label>
                <input 
                  type="date"
                  required
                  min={new Date().toISOString().split('T')[0]}
                  value={bookingData.date}
                  onChange={e => setBookingData({...bookingData, date: e.target.value})}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Preferred Time</label>
                <input 
                  type="time"
                  required
                  value={bookingData.time}
                  onChange={e => setBookingData({...bookingData, time: e.target.value})}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Additional Notes (Optional)</label>
                <textarea 
                  value={bookingData.description}
                  onChange={e => setBookingData({...bookingData, description: e.target.value})}
                  rows="3"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
                  placeholder="Any specific requirements..."
                />
              </div>
              
              <button 
                type="submit"
                className="w-full py-2.5 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors"
              >
                Confirm Booking
              </button>
            </form>
          </>
        ) : (
          <div className="text-center py-8">
            <div className="mx-auto w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-4">
              <svg className="w-8 h-8 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">Booking Confirmed!</h3>
            <p className="text-gray-600">The provider will contact you shortly.</p>
          </div>
        )}
      </div>
    </div>
  )
}
            
            )
}

function FeatureCard
          </div>
        </section>

        {/* AI Insights Banner */}
        <div className="mb-8 bg-gradient-to-r from-blue-500 to-cyan-500 text-white p-6 rounded-xl shadow-lg">
          <div className="flex items-center gap-4">
            <div className="text-4xl">🤖</div>
            <div>
              <h3 className="font-bold text-lg">AI-Powered Matching Active</h3>
              <p className="text-sm text-blue-100">
                Showing {providers.length} providers matched with 87% confidence based on your preferences
              </p>
            </div>
          </div>
        </div>

        {/* Providers Section */}
        <section>
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold text-gray-800">
              Top Matched Providers
            </h2>
            <div className="text-sm text-gray-600">
              {providers.length} results
            </div>
          </div>

          {loading ? (
            <div className="text-center py-20">
              <div className="inline-block animate-spin rounded-full h-16 w-16 border-4 border-blue-500 border-t-transparent"></div>
              <p className="mt-4 text-gray-600">Finding best providers...</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {providers.map(provider => (
                <ServiceCard 
                  key={provider.id} 
                  provider={provider}
                  onBookNow={() => handleBookNow(provider)}
                />
              ))}
            </div>
          )}

          {!loading && providers.length === 0 && (
            <div className="text-center py-20 bg-white rounded-xl shadow">
              <div className="text-6xl mb-4">🔍</div>
              <h3 className="text-xl font-semibold text-gray-700 mb-2">No providers found</h3>
              <p className="text-gray-500">Try selecting a different category or location</p>
            </div>
          )}
        </section>

        {/* Features Section */}
        <section className="mt-16 mb-12">
          <h2 className="text-3xl font-bold text-center mb-12 text-gray-800">
            Why Choose SmartService AI?
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <FeatureCard 
              icon="🎯"
              title="AI Matching"
              description="Smart algorithm matches you with the perfect service provider"
              color="indigo"
            />
            <FeatureCard 
              icon="🛡️"
              title="Fraud Detection"
              description="Advanced AI detects and prevents fake reviews and scams"
              color="red"
            />
            <FeatureCard 
              icon="⭐"
              title="Verified Reviews"
              description="Only authentic reviews from real customers"
              color="yellow"
            />
            <FeatureCard 
              icon="📊"
              title="Demand Insights"
              description="Providers get AI-powered demand forecasting"
              color="green"
            />
          </div>
        </section>
      </div>

      {/* Chatbot */}
      <div className="fixed bottom-6 right-6 z-50">
        <Chatbot />
      </div>

      {/* Booking Modal */}
      {showBookingModal && (
        <BookingModal 
          provider={selectedProvider}
          onClose={() => setShowBookingModal(false)}
        />
      )}
    </div>
  )
}

function FeatureCard({ icon, title, description, color }) {
  const colorClasses = {
    indigo: 'from-indigo-500 to-purple-500',
    red: 'from-red-500 to-pink-500',
    yellow: 'from-yellow-500 to-orange-500',
    green: 'from-green-500 to-emerald-500'
  }

  return (
    <div className="bg-white p-6 rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 hover:scale-105 border border-gray-100">
      <div className={`w-16 h-16 bg-gradient-to-br ${colorClasses[color]} rounded-full flex items-center justify-center text-3xl mb-4 shadow-lg`}>
        {icon}
      </div>
      <h3 className="text-lg font-bold text-gray-800 mb-2">{title}</h3>
      <p className="text-gray-600 text-sm">{description}</p>
    </div>
  )
}

function BookingModal({ provider, onClose }) {
  const [bookingData, setBookingData] = useState({
    date: '',
    time: '',
    description: ''
  })
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    
    try {
      const response = await fetch(`${API_BASE}/bookings/create`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          provider_id: provider.id,
          user_id: 1, // Mock user ID
          service_type: provider.category,
          scheduled_date: bookingData.date,
          scheduled_time: bookingData.time,
          location: provider.location,
          description: bookingData.description
        })
      })
      
      if (response.ok) {
        setSubmitted(true)
        setTimeout(() => onClose(), 2000)
      }
    } catch (error) {
      console.error('Booking error:', error)
    }
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full p-8 relative animate-fade-in">
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 text-2xl"
        >
          ×
        </button>
        
        {!submitted ? (
          <>
            <h2 className="text-2xl font-bold mb-6 text-gray-800">Book Service</h2>
            <div className="mb-6 p-4 bg-gray-50 rounded-lg">
              <h3 className="font-semibold text-lg">{provider.name}</h3>
              <p className="text-sm text-gray-600">{provider.category}</p>
              <div className="flex items-center mt-2">
                <span className="text-yellow-500">⭐</span>
                <span className="ml-1 font-semibold">{provider.rating}</span>
              </div>
            </div>
            
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Date</label>
                <input 
                  type="date"
                  required
                  value={bookingData.date}
                  onChange={e => setBookingData({...bookingData, date: e.target.value})}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                />
              </div>
              
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Time</label>
                <input 
                  type="time"
                  required
                  value={bookingData.time}
                  onChange={e => setBookingData({...bookingData, time: e.target.value})}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                />
              </div>
              
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Description (Optional)</label>
                <textarea 
                  value={bookingData.description}
                  onChange={e => setBookingData({...bookingData, description: e.target.value})}
                  rows="3"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  placeholder="Any specific requirements..."
                />
              </div>
              
              <button 
                type="submit"
                className="w-full py-3 bg-gradient-to-r from-blue-600 to-cyan-600 text-white rounded-lg font-semibold hover:from-indigo-700 hover:to-cyan-700 transition-all shadow-lg"
              >
                Confirm Booking
              </button>
            </form>
          </>
        ) : (
          <div className="text-center py-8">
            <div className="text-6xl mb-4">✅</div>
            <h3 className="text-2xl font-bold text-green-600 mb-2">Booking Confirmed!</h3>
            <p className="text-gray-600">The provider will contact you shortly.</p>
          </div>
        )}
      </div>
    </div>
  )
}

