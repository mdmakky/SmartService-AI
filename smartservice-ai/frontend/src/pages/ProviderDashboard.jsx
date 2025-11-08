import React, { useEffect, useState } from 'react'
import { API_BASE } from '../App'
import Navbar from '../components/Navbar'
import MarketIntelligence from '../components/MarketIntelligence'
import ReputationScoringEngine from '../components/ReputationScoringEngine'

export default function ProviderDashboard() {
  const [bookings, setBookings] = useState([])
  const [stats, setStats] = useState({
    totalEarnings: 0,
    completedJobs: 0,
    pendingBookings: 0,
    avgRating: 0
  })
  const [loading, setLoading] = useState(true)
  const [activeTab, setActiveTab] = useState('overview')

  useEffect(() => {
    fetchDashboardData()
  }, [])

  const fetchDashboardData = async () => {
    setLoading(true)
    try {
      const user = JSON.parse(localStorage.getItem('user') || '{}')
      
      // Fetch bookings for provider ID 52 (our demo provider)
      const bookingsRes = await fetch(`${API_BASE}/bookings/provider/52`)
      const bookingsData = await bookingsRes.json()
      
      if (bookingsData.bookings) {
        setBookings(bookingsData.bookings)
        
        // Calculate stats
        const completed = bookingsData.bookings.filter(b => b.status === 'completed')
        const pending = bookingsData.bookings.filter(b => b.status === 'pending')
        const totalEarnings = completed.reduce((sum, b) => sum + (b.price || 0), 0)
        const avgRating = completed.filter(b => b.rating).reduce((sum, b) => sum + b.rating, 0) / completed.filter(b => b.rating).length || 0
        
        setStats({
          totalEarnings,
          completedJobs: completed.length,
          pendingBookings: pending.length,
          avgRating: avgRating.toFixed(1)
        })
      }
    } catch (error) {
      console.error('Error fetching dashboard data:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleAcceptBooking = async (bookingId) => {
    try {
      await fetch(`${API_BASE}/bookings/${bookingId}/status`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: 'confirmed' })
      })
      fetchDashboardData()
    } catch (error) {
      console.error('Error accepting booking:', error)
    }
  }

  const handleRejectBooking = async (bookingId) => {
    try {
      await fetch(`${API_BASE}/bookings/${bookingId}/status`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: 'cancelled' })
      })
      fetchDashboardData()
    } catch (error) {
      console.error('Error rejecting booking:', error)
    }
  }

  if (loading) {
    return (
      <>
        <Navbar />
        <div className="flex items-center justify-center h-screen">
          <div className="text-center">
            <div className="inline-block animate-spin rounded-full h-16 w-16 border-4 border-blue-500 border-t-transparent"></div>
            <p className="mt-4 text-gray-600">Loading dashboard...</p>
          </div>
        </div>
      </>
    )
  }

  const pendingBookings = bookings.filter(b => b.status === 'pending')
  const confirmedBookings = bookings.filter(b => b.status === 'confirmed')
  const inProgressBookings = bookings.filter(b => b.status === 'in_progress')
  const completedBookings = bookings.filter(b => b.status === 'completed')

  return (
    <>
      <Navbar />
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
        {/* Header */}
        <div className="relative bg-gradient-to-r from-blue-600 via-cyan-600 to-teal-600 overflow-hidden">
          <div className="absolute inset-0 bg-black opacity-10"></div>
          <div className="relative max-w-7xl mx-auto px-4 py-12">
            <div className="flex items-center justify-between">
              <div>
                <div className="inline-block mb-3">
                  <span className="px-4 py-2 bg-white/20 backdrop-blur-sm rounded-full text-white text-sm font-medium">
                    🏆 Verified Pro
                  </span>
                </div>
                <h1 className="text-5xl font-extrabold text-white mb-3">Provider Dashboard</h1>
                <p className="text-xl text-blue-100">Welcome back, Karim! CleanPro Services</p>
              </div>
              <div className="hidden lg:block">
                <div className="text-right bg-white/10 backdrop-blur-md px-6 py-4 rounded-2xl">
                  <div className="text-sm text-blue-200">Total Earnings</div>
                  <div className="text-3xl font-bold text-white">৳{stats.totalEarnings.toLocaleString()}</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 -mt-8 pb-12">
          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <StatCard icon="💰" title="Total Earnings" value={`৳${stats.totalEarnings.toLocaleString()}`} color="from-green-400 to-emerald-500" />
            <StatCard icon="✅" title="Completed Jobs" value={stats.completedJobs} color="from-blue-400 to-cyan-500" />
            <StatCard icon="⏳" title="Pending Requests" value={stats.pendingBookings} color="from-yellow-400 to-orange-500" />
            <StatCard icon="⭐" title="Average Rating" value={`${stats.avgRating}/5.0`} color="from-purple-400 to-pink-500" />
          </div>

          {/* Tabs */}
          <div className="bg-white rounded-t-2xl shadow-xl border-b-2 border-gray-200">
            <div className="flex overflow-x-auto">
              <TabButton active={activeTab === 'overview'} onClick={() => setActiveTab('overview')} icon="📊" label="Overview" />
              <TabButton active={activeTab === 'pending'} onClick={() => setActiveTab('pending')} icon="⏳" label={`Pending (${pendingBookings.length})`} badge={pendingBookings.length} />
              <TabButton active={activeTab === 'upcoming'} onClick={() => setActiveTab('upcoming')} icon="📅" label="Upcoming" />
              <TabButton active={activeTab === 'completed'} onClick={() => setActiveTab('completed')} icon="✅" label="Completed" />
              <TabButton active={activeTab === 'reputation'} onClick={() => setActiveTab('reputation')} icon="🏆" label="Reputation Score" />
              <TabButton active={activeTab === 'market'} onClick={() => setActiveTab('market')} icon="🎯" label="Market Intel" />
            </div>
          </div>

          {/* Tab Content */}
          <div className="bg-white rounded-b-2xl shadow-xl p-8">
            {activeTab === 'overview' && (
              <div className="space-y-6">
                <h2 className="text-2xl font-bold text-gray-800">Dashboard Overview</h2>
                
                {pendingBookings.length > 0 && (
                  <div className="bg-yellow-50 border-2 border-yellow-300 rounded-xl p-6">
                    <h3 className="text-lg font-bold text-yellow-800 mb-4 flex items-center gap-2">
                      <span>⚠️</span>
                      <span>Action Required: {pendingBookings.length} Pending Request(s)</span>
                    </h3>
                    <div className="space-y-3">
                      {pendingBookings.map(booking => (
                        <div key={booking.id} className="bg-white rounded-lg p-4 flex justify-between items-center">
                          <div>
                            <div className="font-bold text-gray-800">{booking.description}</div>
                            <div className="text-sm text-gray-600">{booking.scheduled_date} at {booking.scheduled_time}</div>
                            <div className="text-sm text-gray-500">{booking.location}</div>
                          </div>
                          <div className="flex gap-2">
                            <button
                              onClick={() => handleAcceptBooking(booking.id)}
                              className="px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 font-semibold"
                            >
                              Accept
                            </button>
                            <button
                              onClick={() => handleRejectBooking(booking.id)}
                              className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 font-semibold"
                            >
                              Decline
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                <div className="grid md:grid-cols-2 gap-6">
                  <div className="bg-blue-50 rounded-xl p-6">
                    <h3 className="font-bold text-gray-800 mb-4">Upcoming Jobs</h3>
                    {confirmedBookings.slice(0, 3).map(booking => (
                      <div key={booking.id} className="bg-white rounded-lg p-3 mb-3">
                        <div className="font-semibold text-gray-800">{booking.description}</div>
                        <div className="text-sm text-gray-600">{booking.scheduled_date} • {booking.scheduled_time}</div>
                        <div className="text-sm font-bold text-blue-600">৳{booking.price}</div>
                      </div>
                    ))}
                  </div>

                  <div className="bg-green-50 rounded-xl p-6">
                    <h3 className="font-bold text-gray-800 mb-4">Recent Completions</h3>
                    {completedBookings.slice(0, 3).map(booking => (
                      <div key={booking.id} className="bg-white rounded-lg p-3 mb-3">
                        <div className="font-semibold text-gray-800">{booking.description}</div>
                        <div className="text-sm text-gray-600">{booking.scheduled_date}</div>
                        <div className="flex items-center gap-2">
                          <span className="text-sm font-bold text-green-600">৳{booking.price}</span>
                          {booking.rating && (
                            <span className="text-sm text-yellow-600">⭐ {booking.rating}/5</span>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'pending' && (
              <div className="space-y-4">
                <h2 className="text-2xl font-bold text-gray-800 mb-4">Pending Requests</h2>
                {pendingBookings.length === 0 ? (
                  <div className="text-center py-12 text-gray-500">
                    <div className="text-6xl mb-4">✓</div>
                    <p className="text-xl">No pending requests</p>
                  </div>
                ) : (
                  pendingBookings.map(booking => <BookingCard key={booking.id} booking={booking} onAccept={handleAcceptBooking} onReject={handleRejectBooking} />)
                )}
              </div>
            )}

            {activeTab === 'upcoming' && (
              <div className="space-y-4">
                <h2 className="text-2xl font-bold text-gray-800 mb-4">Upcoming Bookings</h2>
                {[...inProgressBookings, ...confirmedBookings].map(booking => (
                  <BookingCard key={booking.id} booking={booking} />
                ))}
              </div>
            )}

            {activeTab === 'completed' && (
              <div className="space-y-4">
                <h2 className="text-2xl font-bold text-gray-800 mb-4">Completed Jobs</h2>
                {completedBookings.map(booking => (
                  <BookingCard key={booking.id} booking={booking} showReview />
                ))}
              </div>
            )}

            {activeTab === 'reputation' && (
              <ReputationScoringEngine providerId={52} />
            )}

            {activeTab === 'market' && (
              <MarketIntelligence />
            )}
          </div>
        </div>
      </div>
    </>
  )
}

function StatCard({ icon, title, value, color }) {
  return (
    <div className={`bg-gradient-to-r ${color} rounded-2xl shadow-xl p-6 text-white transform hover:scale-105 transition-all duration-300`}>
      <div className="flex items-center justify-between">
        <div>
          <div className="text-sm font-medium opacity-90">{title}</div>
          <div className="text-3xl font-black mt-2">{value}</div>
        </div>
        <div className="text-5xl opacity-80">{icon}</div>
      </div>
    </div>
  )
}

function TabButton({ active, onClick, icon, label, badge }) {
  return (
    <button
      onClick={onClick}
      className={`px-6 py-4 font-semibold transition-all duration-300 border-b-4 relative ${
        active
          ? 'border-blue-600 text-blue-600 bg-blue-50'
          : 'border-transparent text-gray-600 hover:bg-gray-50'
      }`}
    >
      <span className="flex items-center gap-2">
        <span>{icon}</span>
        <span>{label}</span>
        {badge > 0 && (
          <span className="px-2 py-0.5 bg-red-500 text-white text-xs rounded-full font-bold">
            {badge}
          </span>
        )}
      </span>
    </button>
  )
}

function BookingCard({ booking, onAccept, onReject, showReview }) {
  const statusColors = {
    pending: 'bg-yellow-100 text-yellow-800 border-yellow-300',
    confirmed: 'bg-blue-100 text-blue-800 border-blue-300',
    in_progress: 'bg-green-100 text-green-800 border-green-300',
    completed: 'bg-gray-100 text-gray-800 border-gray-300',
  }

  return (
    <div className="border-2 border-gray-200 rounded-xl p-6 hover:shadow-lg transition-all duration-300">
      <div className="flex justify-between items-start mb-4">
        <div className="flex-1">
          <h3 className="text-xl font-bold text-gray-800 mb-2">{booking.description}</h3>
          <div className="space-y-1 text-sm text-gray-600">
            <div className="flex items-center gap-2">
              <span>📅</span>
              <span>{booking.scheduled_date} at {booking.scheduled_time}</span>
            </div>
            <div className="flex items-center gap-2">
              <span>📍</span>
              <span>{booking.location}</span>
            </div>
            <div className="flex items-center gap-2">
              <span>🏷️</span>
              <span className="font-semibold">{booking.service_type}</span>
            </div>
          </div>
        </div>
        <div className="text-right">
          <div className="text-2xl font-black text-green-600 mb-2">৳{booking.price}</div>
          <span className={`px-3 py-1 rounded-full text-xs font-bold border-2 ${statusColors[booking.status]}`}>
            {booking.status.replace('_', ' ').toUpperCase()}
          </span>
        </div>
      </div>

      {showReview && booking.review && (
        <div className="bg-blue-50 rounded-lg p-4 mt-4">
          <div className="flex items-center gap-2 mb-2">
            <span className="text-yellow-500">{'⭐'.repeat(booking.rating || 0)}</span>
            <span className="font-bold text-gray-700">{booking.rating}/5</span>
          </div>
          <p className="text-gray-700 italic">"{booking.review}"</p>
        </div>
      )}

      {onAccept && onReject && (
        <div className="flex gap-3 mt-4">
          <button
            onClick={() => onAccept(booking.id)}
            className="flex-1 px-6 py-3 bg-gradient-to-r from-green-500 to-emerald-500 text-white rounded-xl font-bold hover:from-green-600 hover:to-emerald-600 transform hover:scale-105 transition-all duration-300 shadow-lg"
          >
            ✓ Accept Booking
          </button>
          <button
            onClick={() => onReject(booking.id)}
            className="flex-1 px-6 py-3 bg-gradient-to-r from-red-500 to-rose-500 text-white rounded-xl font-bold hover:from-red-600 hover:to-rose-600 transform hover:scale-105 transition-all duration-300 shadow-lg"
          >
            ✗ Decline
          </button>
        </div>
      )}
    </div>
  )
}
