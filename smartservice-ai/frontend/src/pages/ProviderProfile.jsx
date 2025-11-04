import React, { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { API_BASE } from '../App'
import Navbar from '../components/Navbar'

export default function ProviderProfile() {
  const { providerId } = useParams()
  const navigate = useNavigate()
  const [provider, setProvider] = useState(null)
  const [reviews, setReviews] = useState([])
  const [loading, setLoading] = useState(true)
  const [activeTab, setActiveTab] = useState('overview')
  const [showBookingModal, setShowBookingModal] = useState(false)

  useEffect(() => {
    fetchProviderData()
  }, [providerId])

  const fetchProviderData = async () => {
    setLoading(true)
    try {
      const response = await fetch(`${API_BASE}/providers/${providerId}`)
      const data = await response.json()
      
      if (data.success) {
        setProvider(data.provider)
        setReviews(data.reviews || [])
      }
    } catch (error) {
      console.error('Error fetching provider data:', error)
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <>
        <Navbar />
        <div className="flex items-center justify-center h-screen">
          <div className="text-center">
            <div className="inline-block animate-spin rounded-full h-16 w-16 border-4 border-blue-500 border-t-transparent"></div>
            <p className="mt-4 text-gray-600">Loading provider profile...</p>
          </div>
        </div>
      </>
    )
  }

  if (!provider) {
    return (
      <>
        <Navbar />
        <div className="max-w-7xl mx-auto px-4 py-12 text-center">
          <h2 className="text-3xl font-bold text-gray-800">Provider Not Found</h2>
          <button onClick={() => navigate('/')} className="mt-4 px-6 py-2 bg-blue-600 text-white rounded-lg">
            Go Back Home
          </button>
        </div>
      </>
    )
  }

  // Parse JSON fields
  const portfolio = provider.portfolio ? JSON.parse(provider.portfolio) : []
  const certifications = provider.certifications ? JSON.parse(provider.certifications) : []
  const services = provider.services_offered ? JSON.parse(provider.services_offered) : []
  const availability = provider.availability ? JSON.parse(provider.availability) : {}

  return (
    <>
      <Navbar />
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
        {/* Hero Header */}
        <div className="relative bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 overflow-hidden">
          <div className="absolute inset-0 bg-black opacity-20"></div>
          <div className="relative max-w-7xl mx-auto px-4 py-16">
            <div className="flex flex-col md:flex-row items-start md:items-center gap-8">
              {/* Profile Image */}
              <div className="relative">
                <div className="w-32 h-32 md:w-40 md:h-40 rounded-full overflow-hidden border-4 border-white shadow-2xl bg-white">
                  <img 
                    src={provider.profile_image || `https://ui-avatars.com/api/?name=${encodeURIComponent(provider.business_name)}&size=200&background=0D8ABC&color=fff`}
                    alt={provider.business_name}
                    className="w-full h-full object-cover"
                  />
                </div>
                {provider.badge && (
                  <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 px-4 py-1 bg-gradient-to-r from-yellow-400 to-orange-500 text-white text-xs font-bold rounded-full shadow-lg">
                    {provider.badge}
                  </div>
                )}
              </div>

              {/* Provider Info */}
              <div className="flex-1 text-white">
                <h1 className="text-4xl md:text-5xl font-extrabold mb-2">{provider.business_name}</h1>
                <p className="text-xl text-blue-100 mb-4">{provider.bio}</p>
                
                <div className="flex flex-wrap gap-4 mb-4">
                  <div className="flex items-center gap-2 bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full">
                    <span className="text-yellow-300 text-2xl">⭐</span>
                    <span className="font-bold text-xl">{provider.rating}/5.0</span>
                    <span className="text-sm opacity-90">({reviews.length} reviews)</span>
                  </div>
                  
                  <div className="flex items-center gap-2 bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full">
                    <span>✅</span>
                    <span className="font-semibold">{provider.total_jobs} Jobs Completed</span>
                  </div>
                  
                  <div className="flex items-center gap-2 bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full">
                    <span>📍</span>
                    <span className="font-semibold">{provider.location}</span>
                  </div>
                  
                  <div className="flex items-center gap-2 bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full">
                    <span>💼</span>
                    <span className="font-semibold">{provider.experience_years} Years Experience</span>
                  </div>
                </div>

                <div className="flex gap-4">
                  <button
                    onClick={() => setShowBookingModal(true)}
                    className="px-8 py-3 bg-gradient-to-r from-green-500 to-emerald-600 text-white font-bold rounded-xl shadow-2xl hover:from-green-600 hover:to-emerald-700 transform hover:scale-105 transition-all duration-300"
                  >
                    📅 Book Now
                  </button>
                  <button className="px-8 py-3 bg-white/20 backdrop-blur-md text-white font-bold rounded-xl hover:bg-white/30 transition-all duration-300">
                    💬 Contact
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="max-w-7xl mx-auto px-4 -mt-8 pb-12">
          {/* Quick Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            <StatCard icon="💰" label="Hourly Rate" value={`৳${provider.hourly_rate}/hr`} />
            <StatCard icon="🏆" label="Reputation" value={`${provider.reputation_score}/100`} />
            <StatCard icon="⚡" label="Response Time" value={availability.response_time || "Quick"} />
            <StatCard icon="📊" label="Success Rate" value="98%" />
          </div>

          {/* Tabs */}
          <div className="bg-white rounded-t-2xl shadow-xl border-b-2 border-gray-200">
            <div className="flex overflow-x-auto">
              <TabButton active={activeTab === 'overview'} onClick={() => setActiveTab('overview')} label="Overview" />
              <TabButton active={activeTab === 'services'} onClick={() => setActiveTab('services')} label="Services" />
              <TabButton active={activeTab === 'portfolio'} onClick={() => setActiveTab('portfolio')} label="Portfolio" />
              <TabButton active={activeTab === 'reviews'} onClick={() => setActiveTab('reviews')} label={`Reviews (${reviews.length})`} />
              <TabButton active={activeTab === 'certifications'} onClick={() => setActiveTab('certifications')} label="Certifications" />
            </div>
          </div>

          {/* Tab Content */}
          <div className="bg-white rounded-b-2xl shadow-xl p-8">
            {activeTab === 'overview' && (
              <div className="space-y-8">
                <Section title="About">
                  <p className="text-gray-700 text-lg leading-relaxed">{provider.bio}</p>
                  <div className="mt-6 grid md:grid-cols-2 gap-4">
                    <InfoItem icon="📧" label="Email" value={provider.contact_email} />
                    <InfoItem icon="📱" label="Phone" value={provider.contact_phone} />
                    <InfoItem icon="🏷️" label="Category" value={provider.category} />
                    <InfoItem icon="📅" label="Availability" value={availability.days?.join(', ') || 'Available'} />
                  </div>
                </Section>

                <Section title="Recent Reviews">
                  {reviews.slice(0, 3).map((review, idx) => (
                    <ReviewCard key={idx} review={review} />
                  ))}
                </Section>
              </div>
            )}

            {activeTab === 'services' && (
              <div className="space-y-4">
                <h3 className="text-2xl font-bold text-gray-800 mb-6">Services Offered</h3>
                <div className="grid md:grid-cols-2 gap-6">
                  {services.map((service, idx) => (
                    <ServiceCard key={idx} service={service} />
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'portfolio' && (
              <div className="space-y-4">
                <h3 className="text-2xl font-bold text-gray-800 mb-6">Past Work</h3>
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {portfolio.map((item, idx) => (
                    <PortfolioCard key={idx} item={item} />
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'reviews' && (
              <div className="space-y-4">
                <h3 className="text-2xl font-bold text-gray-800 mb-6">Customer Reviews</h3>
                {reviews.length === 0 ? (
                  <p className="text-gray-500 text-center py-12">No reviews yet</p>
                ) : (
                  reviews.map((review, idx) => <ReviewCard key={idx} review={review} detailed />)
                )}
              </div>
            )}

            {activeTab === 'certifications' && (
              <div className="space-y-4">
                <h3 className="text-2xl font-bold text-gray-800 mb-6">Certifications & Training</h3>
                <div className="grid md:grid-cols-2 gap-6">
                  {certifications.map((cert, idx) => (
                    <CertificationCard key={idx} cert={cert} />
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Booking Modal */}
      {showBookingModal && (
        <BookingModal
          provider={provider}
          onClose={() => setShowBookingModal(false)}
        />
      )}
    </>
  )
}

function StatCard({ icon, label, value }) {
  return (
    <div className="bg-white rounded-xl shadow-lg p-6 transform hover:scale-105 transition-all duration-300">
      <div className="text-4xl mb-2">{icon}</div>
      <div className="text-sm text-gray-600">{label}</div>
      <div className="text-2xl font-bold text-gray-800">{value}</div>
    </div>
  )
}

function TabButton({ active, onClick, label }) {
  return (
    <button
      onClick={onClick}
      className={`px-6 py-4 font-semibold transition-all duration-300 border-b-4 whitespace-nowrap ${
        active ? 'border-blue-600 text-blue-600 bg-blue-50' : 'border-transparent text-gray-600 hover:bg-gray-50'
      }`}
    >
      {label}
    </button>
  )
}

function Section({ title, children }) {
  return (
    <div>
      <h3 className="text-2xl font-bold text-gray-800 mb-4">{title}</h3>
      {children}
    </div>
  )
}

function InfoItem({ icon, label, value }) {
  return (
    <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
      <span className="text-2xl">{icon}</span>
      <div>
        <div className="text-sm text-gray-600">{label}</div>
        <div className="font-semibold text-gray-800">{value}</div>
      </div>
    </div>
  )
}

function ServiceCard({ service }) {
  return (
    <div className="border-2 border-gray-200 rounded-xl p-6 hover:shadow-lg hover:border-blue-400 transition-all duration-300">
      <h4 className="text-xl font-bold text-gray-800 mb-2">{service.service}</h4>
      <div className="flex items-center justify-between mt-4">
        <div>
          <div className="text-sm text-gray-600">Price Range</div>
          <div className="text-lg font-bold text-green-600">{service.price}</div>
        </div>
        <div>
          <div className="text-sm text-gray-600">Duration</div>
          <div className="text-lg font-semibold text-blue-600">{service.duration}</div>
        </div>
      </div>
    </div>
  )
}

function PortfolioCard({ item }) {
  return (
    <div className="bg-white border-2 border-gray-200 rounded-xl overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:scale-105">
      <div className="h-48 bg-gradient-to-br from-blue-400 to-purple-500 flex items-center justify-center">
        <span className="text-6xl">🖼️</span>
      </div>
      <div className="p-4">
        <h4 className="font-bold text-lg text-gray-800 mb-2">{item.title}</h4>
        <p className="text-sm text-gray-600">{item.description}</p>
      </div>
    </div>
  )
}

function ReviewCard({ review, detailed }) {
  return (
    <div className="bg-gray-50 rounded-xl p-6 hover:shadow-md transition-all duration-300">
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 flex items-center justify-center text-white font-bold">
            {review.user_name?.charAt(0) || 'U'}
          </div>
          <div>
            <div className="font-bold text-gray-800">{review.user_name || 'Anonymous'}</div>
            <div className="text-sm text-gray-600">{new Date(review.created_at).toLocaleDateString()}</div>
          </div>
        </div>
        <div className="flex items-center gap-1">
          <span className="text-yellow-500">{'⭐'.repeat(review.rating)}</span>
          <span className="font-bold text-gray-700">{review.rating}/5</span>
        </div>
      </div>
      <p className="text-gray-700 leading-relaxed">{review.review_text}</p>
    </div>
  )
}

function CertificationCard({ cert }) {
  return (
    <div className="bg-gradient-to-br from-blue-50 to-indigo-50 border-2 border-blue-200 rounded-xl p-6">
      <div className="flex items-start gap-4">
        <div className="text-5xl">🏅</div>
        <div className="flex-1">
          <h4 className="text-xl font-bold text-gray-800 mb-2">{cert.name}</h4>
          <div className="text-sm text-gray-600">Issued by: <span className="font-semibold">{cert.issuer}</span></div>
          <div className="text-sm text-gray-600">Year: <span className="font-semibold">{cert.year}</span></div>
        </div>
      </div>
    </div>
  )
}

function BookingModal({ provider, onClose }) {
  const [formData, setFormData] = useState({
    service_type: '',
    scheduled_date: '',
    scheduled_time: '',
    location: '',
    description: ''
  })

  const handleSubmit = async (e) => {
    e.preventDefault()
    const user = JSON.parse(localStorage.getItem('user') || '{}')
    
    if (!user.id) {
      alert('Please login to book a service')
      return
    }

    try {
      const response = await fetch(`${API_BASE}/bookings`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          user_id: user.id,
          provider_id: provider.id,
          ...formData
        })
      })

      if (response.ok) {
        alert('Booking request sent successfully!')
        onClose()
      }
    } catch (error) {
      console.error('Booking error:', error)
      alert('Failed to create booking')
    }
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl max-w-md w-full p-8 max-h-screen overflow-y-auto">
        <h3 className="text-2xl font-bold text-gray-800 mb-6">Book {provider.business_name}</h3>
        
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">Service Type</label>
            <input
              type="text"
              required
              value={formData.service_type}
              onChange={(e) => setFormData({...formData, service_type: e.target.value})}
              className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:border-blue-500 focus:outline-none"
              placeholder="e.g., House Cleaning"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Date</label>
              <input
                type="date"
                required
                value={formData.scheduled_date}
                onChange={(e) => setFormData({...formData, scheduled_date: e.target.value})}
                className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:border-blue-500 focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Time</label>
              <input
                type="time"
                required
                value={formData.scheduled_time}
                onChange={(e) => setFormData({...formData, scheduled_time: e.target.value})}
                className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:border-blue-500 focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">Location</label>
            <input
              type="text"
              required
              value={formData.location}
              onChange={(e) => setFormData({...formData, location: e.target.value})}
              className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:border-blue-500 focus:outline-none"
              placeholder="Your address"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">Description</label>
            <textarea
              required
              value={formData.description}
              onChange={(e) => setFormData({...formData, description: e.target.value})}
              className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:border-blue-500 focus:outline-none"
              rows="3"
              placeholder="Describe your requirements..."
            ></textarea>
          </div>

          <div className="flex gap-3 mt-6">
            <button
              type="submit"
              className="flex-1 px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-bold rounded-xl hover:from-blue-700 hover:to-purple-700"
            >
              Send Booking Request
            </button>
            <button
              type="button"
              onClick={onClose}
              className="px-6 py-3 bg-gray-200 text-gray-800 font-bold rounded-xl hover:bg-gray-300"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
