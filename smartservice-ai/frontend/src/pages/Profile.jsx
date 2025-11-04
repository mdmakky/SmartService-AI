import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { API_BASE } from '../App'
import Navbar from '../components/Navbar'

export default function Profile() {
  const [user, setUser] = useState(null)
  const [bookings, setBookings] = useState([])
  const [loading, setLoading] = useState(true)
  const navigate = useNavigate()

  useEffect(() => {
    const userData = localStorage.getItem('user')
    if (!userData) {
      navigate('/login')
      return
    }
    
    const parsedUser = JSON.parse(userData)
    setUser(parsedUser)
    
    // Fetch user's bookings if they're a regular user
    if (parsedUser.role === 'user') {
      fetchUserBookings(parsedUser.id)
    } else {
      setLoading(false)
    }
  }, [navigate])

  const fetchUserBookings = async (userId) => {
    try {
      const response = await fetch(`${API_BASE}/bookings/user/${userId}`)
      const data = await response.json()
      if (data.success) {
        setBookings(data.bookings || [])
      }
    } catch (error) {
      console.error('Error fetching bookings:', error)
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
            <p className="mt-4 text-gray-600 font-semibold">Loading Profile...</p>
          </div>
        </div>
      </>
    )
  }

  if (!user) return null

  const getRoleBadge = (role) => {
    const badges = {
      admin: { icon: '👑', label: 'Administrator', color: 'from-teal-500 to-emerald-500' },
      provider: { icon: '💼', label: 'Service Provider', color: 'from-blue-500 to-cyan-500' },
      user: { icon: '👤', label: 'Customer', color: 'from-purple-500 to-pink-500' }
    }
    return badges[role] || badges.user
  }

  const badge = getRoleBadge(user.role)

  const getStatusColor = (status) => {
    const colors = {
      pending: 'bg-yellow-100 text-yellow-800 border-yellow-300',
      confirmed: 'bg-blue-100 text-blue-800 border-blue-300',
      in_progress: 'bg-purple-100 text-purple-800 border-purple-300',
      completed: 'bg-green-100 text-green-800 border-green-300',
      cancelled: 'bg-red-100 text-red-800 border-red-300'
    }
    return colors[status] || 'bg-gray-100 text-gray-800 border-gray-300'
  }

  return (
    <>
      <Navbar />
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-cyan-50 py-8">
        <div className="max-w-7xl mx-auto px-4">
          {/* Profile Header */}
          <div className="bg-white rounded-2xl shadow-xl p-8 mb-8">
            <div className="flex items-start gap-6">
              {/* Avatar */}
              <div className={`w-24 h-24 bg-gradient-to-br ${badge.color} rounded-2xl flex items-center justify-center text-5xl shadow-lg`}>
                {badge.icon}
              </div>
              
              {/* User Info */}
              <div className="flex-1">
                <div className="flex items-start justify-between">
                  <div>
                    <h1 className="text-3xl font-black text-gray-800 mb-2">{user.name}</h1>
                    <div className={`inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r ${badge.color} text-white rounded-lg font-bold shadow-lg mb-4`}>
                      <span>{badge.icon}</span>
                      <span>{badge.label}</span>
                    </div>
                  </div>
                </div>
                
                <div className="grid md:grid-cols-2 gap-4 mt-6">
                  <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl p-4 border-2 border-blue-200">
                    <div className="text-sm font-bold text-gray-600 mb-1">📧 Email</div>
                    <div className="text-lg font-bold text-gray-800">{user.email}</div>
                  </div>
                  
                  {user.phone && (
                    <div className="bg-gradient-to-br from-cyan-50 to-teal-50 rounded-xl p-4 border-2 border-cyan-200">
                      <div className="text-sm font-bold text-gray-600 mb-1">📱 Phone</div>
                      <div className="text-lg font-bold text-gray-800">{user.phone}</div>
                    </div>
                  )}
                  
                  {user.address && (
                    <div className="bg-gradient-to-br from-teal-50 to-emerald-50 rounded-xl p-4 border-2 border-teal-200">
                      <div className="text-sm font-bold text-gray-600 mb-1">📍 Address</div>
                      <div className="text-lg font-bold text-gray-800">{user.address}</div>
                    </div>
                  )}
                  
                  <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl p-4 border-2 border-purple-200">
                    <div className="text-sm font-bold text-gray-600 mb-1">📅 Member Since</div>
                    <div className="text-lg font-bold text-gray-800">
                      {user.created_at ? new Date(user.created_at).toLocaleDateString('en-US', { 
                        year: 'numeric', 
                        month: 'long', 
                        day: 'numeric' 
                      }) : 'N/A'}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Bookings Section (for regular users) */}
          {user.role === 'user' && (
            <div className="bg-white rounded-2xl shadow-xl p-8">
              <h2 className="text-2xl font-black text-gray-800 mb-6 flex items-center gap-3">
                <span>📋</span>
                <span>My Bookings</span>
                <span className="text-lg font-normal text-gray-500">({bookings.length})</span>
              </h2>
              
              {bookings.length === 0 ? (
                <div className="text-center py-12 bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl border-2 border-blue-200">
                  <div className="text-6xl mb-4">📋</div>
                  <p className="text-xl font-bold text-gray-700">No bookings yet</p>
                  <p className="text-gray-600 mt-2">Start by browsing available services on the home page</p>
                </div>
              ) : (
                <div className="grid gap-6">
                  {bookings.map((booking) => (
                    <div key={booking.id} className="bg-gradient-to-br from-slate-50 to-blue-50 rounded-xl p-6 border-2 border-blue-200 hover:shadow-lg transition-all">
                      <div className="flex items-start justify-between mb-4">
                        <div className="flex-1">
                          <h3 className="text-xl font-black text-gray-800 mb-2">{booking.service_type}</h3>
                          <div className="flex items-center gap-2 mb-2">
                            <span className={`px-3 py-1 rounded-full text-sm font-bold border-2 ${getStatusColor(booking.status)}`}>
                              {booking.status?.toUpperCase()}
                            </span>
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="text-2xl font-black text-blue-600">BDT {booking.price}</div>
                          <div className="text-sm text-gray-500">Booking #{booking.id}</div>
                        </div>
                      </div>
                      
                      <div className="grid md:grid-cols-2 gap-4 text-sm">
                        <div>
                          <span className="font-bold text-gray-600">📅 Date:</span>
                          <span className="ml-2 text-gray-800">{booking.scheduled_date}</span>
                        </div>
                        <div>
                          <span className="font-bold text-gray-600">🕐 Time:</span>
                          <span className="ml-2 text-gray-800">{booking.scheduled_time}</span>
                        </div>
                        <div className="md:col-span-2">
                          <span className="font-bold text-gray-600">📍 Location:</span>
                          <span className="ml-2 text-gray-800">{booking.location}</span>
                        </div>
                        {booking.description && (
                          <div className="md:col-span-2">
                            <span className="font-bold text-gray-600">📝 Details:</span>
                            <p className="ml-2 text-gray-800 mt-1">{booking.description}</p>
                          </div>
                        )}
                        {booking.review && (
                          <div className="md:col-span-2 bg-green-50 rounded-lg p-3 border-2 border-green-200">
                            <span className="font-bold text-gray-600">⭐ Your Review ({booking.rating}/5):</span>
                            <p className="ml-2 text-gray-800 mt-1">{booking.review}</p>
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* Admin/Provider Info */}
          {user.role === 'admin' && (
            <div className="bg-gradient-to-br from-teal-50 to-emerald-50 rounded-2xl shadow-xl p-8 border-2 border-teal-300">
              <h2 className="text-2xl font-black text-gray-800 mb-4">👑 Administrator Access</h2>
              <p className="text-gray-700 mb-4">
                You have full access to the platform administration tools. Use the Admin Dashboard to manage users, providers, bookings, and platform security.
              </p>
              <div className="flex gap-4">
                <button
                  onClick={() => navigate('/admin')}
                  className="px-6 py-3 bg-gradient-to-r from-teal-600 to-emerald-600 text-white rounded-xl font-bold shadow-lg hover:shadow-xl transition-all"
                >
                  👑 Go to Admin Dashboard
                </button>
              </div>
            </div>
          )}

          {user.role === 'provider' && (
            <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-2xl shadow-xl p-8 border-2 border-blue-300">
              <h2 className="text-2xl font-black text-gray-800 mb-4">💼 Service Provider</h2>
              <p className="text-gray-700 mb-4">
                Manage your service offerings, bookings, and customer reviews through your Provider Dashboard.
              </p>
              <div className="flex gap-4">
                <button
                  onClick={() => navigate('/provider')}
                  className="px-6 py-3 bg-gradient-to-r from-blue-600 to-cyan-600 text-white rounded-xl font-bold shadow-lg hover:shadow-xl transition-all"
                >
                  💼 Go to Provider Dashboard
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  )
}
