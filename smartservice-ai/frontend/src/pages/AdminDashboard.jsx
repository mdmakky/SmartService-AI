import React, { useEffect, useState } from 'react'
import { API_BASE } from '../App'
import { useNavigate } from 'react-router-dom'
import Navbar from '../components/Navbar'
import FraudAlertDetails from '../components/FraudAlertDetails'
import ReputationScoreModal from '../components/ReputationScoreModal'

export default function AdminDashboard() {
  const [stats, setStats] = useState(null)
  const [users, setUsers] = useState([])
  const [providers, setProviders] = useState([])
  const [fraudAlerts, setFraudAlerts] = useState([])
  const [activeTab, setActiveTab] = useState('overview') // overview, users, providers, fraud
  const [loading, setLoading] = useState(true)
  const [selectedAlert, setSelectedAlert] = useState(null)
  const [selectedProviderReputation, setSelectedProviderReputation] = useState(null)
  const navigate = useNavigate()

  useEffect(() => {
    // Check if user is admin
    const user = JSON.parse(localStorage.getItem('user') || '{}')
    if (user.role !== 'admin') {
      navigate('/login')
      return
    }
    fetchAdminData()
  }, [])

  const fetchAdminData = async () => {
    setLoading(true)
    try {
      console.log('Fetching admin data from:', API_BASE)
      
      // Fetch admin stats
      const statsRes = await fetch(`${API_BASE}/admin/stats`)
      console.log('Stats response status:', statsRes.status)
      if (!statsRes.ok) {
        throw new Error(`Stats API failed: ${statsRes.status}`)
      }
      const statsData = await statsRes.json()
      console.log('Stats data:', statsData)
      setStats(statsData)

      // Fetch all users
      const usersRes = await fetch(`${API_BASE}/admin/users/all`)
      console.log('Users response status:', usersRes.status)
      if (!usersRes.ok) {
        throw new Error(`Users API failed: ${usersRes.status}`)
      }
      const usersData = await usersRes.json()
      console.log('Users data:', usersData)
      setUsers(usersData.users || [])

      // Fetch all providers
      const providersRes = await fetch(`${API_BASE}/admin/providers/all`)
      console.log('Providers response status:', providersRes.status)
      if (!providersRes.ok) {
        throw new Error(`Providers API failed: ${providersRes.status}`)
      }
      const providersData = await providersRes.json()
      console.log('Providers count:', providersData.providers?.length || 0)
      setProviders(providersData.providers || [])

      // Fetch fraud alerts
      const fraudRes = await fetch(`${API_BASE}/admin/fraud-alerts`)
      console.log('Fraud alerts response status:', fraudRes.status)
      if (!fraudRes.ok) {
        throw new Error(`Fraud alerts API failed: ${fraudRes.status}`)
      }
      const fraudData = await fraudRes.json()
      console.log('Fraud alerts:', fraudData)
      setFraudAlerts(fraudData.alerts || [])

      console.log('✅ All admin data loaded successfully')
    } catch (error) {
      console.error('❌ Error fetching admin data:', error)
      alert(`Failed to load admin data: ${error.message}. Please check console for details.`)
    } finally {
      setLoading(false)
    }
  }

  const handleBanUser = async (userId, ban) => {
    try {
      const response = await fetch(`${API_BASE}/admin/users/${userId}/ban`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ banned: ban })
      })
      if (response.ok) {
        fetchAdminData() // Refresh data
      }
    } catch (error) {
      console.error('Error banning user:', error)
    }
  }

  const handleBanProvider = async (providerId, ban) => {
    try {
      const response = await fetch(`${API_BASE}/admin/providers/${providerId}/ban`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ banned: ban })
      })
      if (response.ok) {
        fetchAdminData() // Refresh data
      }
    } catch (error) {
      console.error('Error banning provider:', error)
    }
  }

  const handleLogout = () => {
    localStorage.removeItem('user')
    localStorage.removeItem('token')
    navigate('/login')
  }

  if (loading) {
    return (
      <>
        <Navbar />
        <div className="flex items-center justify-center h-screen">
          <div className="text-center">
            <div className="inline-block animate-spin rounded-full h-16 w-16 border-4 border-teal-500 border-t-transparent"></div>
            <p className="mt-4 text-gray-600 font-semibold">Loading Admin Dashboard...</p>
          </div>
        </div>
      </>
    )
  }

  return (
    <>
      <Navbar />
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-cyan-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-teal-600 via-emerald-600 to-green-600 shadow-xl">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center text-3xl">
              👑
            </div>
            <div>
              <h1 className="text-3xl font-black text-white">Admin Control Center</h1>
              <p className="text-emerald-100">Manage users, providers & platform security</p>
            </div>
          </div>
        </div>
      </div>

      {/* Stats Overview */}
      <div className="max-w-7xl mx-auto px-4 py-8">
        {stats && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <StatCard
              icon="👥"
              title="Active Users"
              value={stats.users?.active || 0}
              subtitle={`${stats.users?.banned || 0} banned`}
              color="blue"
            />
            <StatCard
              icon="💼"
              title="Active Providers"
              value={stats.providers?.active || 0}
              subtitle={`Avg rating: ${stats.providers?.avg_rating?.toFixed(2) || 0}`}
              color="green"
            />
            <StatCard
              icon="📋"
              title="Total Bookings"
              value={stats.bookings?.total || 0}
              subtitle={`${stats.bookings?.completed || 0} completed`}
              color="purple"
            />
            <StatCard
              icon="🚨"
              title="Fraud Alerts"
              value={stats.security?.fraud_alerts || 0}
              subtitle="Active alerts"
              color="red"
            />
          </div>
        )}

          {/* Tabs */}
          <div className="bg-white rounded-2xl shadow-lg mb-6">
            <div className="border-b border-gray-200">
              <div className="flex gap-2 p-2">
                {[
                  { id: 'overview', label: '📊 Overview', icon: '📊' },
                  { id: 'users', label: '👥 Users', icon: '👥' },
                  { id: 'providers', label: '💼 Providers', icon: '💼' },
                  { id: 'fraud', label: '🚨 Fraud Alerts', icon: '🚨' }
                ].map(tab => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`px-6 py-3 rounded-xl font-bold transition-all ${
                      activeTab === tab.id
                        ? 'bg-gradient-to-r from-teal-600 to-emerald-600 text-white shadow-lg'
                        : 'text-gray-600 hover:bg-gray-100'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="p-6">
              {activeTab === 'overview' && stats && (
                <OverviewTab stats={stats} />
              )}
              {activeTab === 'users' && (
                <UsersTab users={users} onBan={handleBanUser} />
              )}
              {activeTab === 'providers' && (
                <ProvidersTab providers={providers} onBan={handleBanProvider} onViewReputation={setSelectedProviderReputation} />
              )}
              {activeTab === 'fraud' && (
                <FraudTab alerts={fraudAlerts} onSelectAlert={setSelectedAlert} />
              )}
            </div>
          </div>
        </div>
      </div>
      
      {/* Fraud Alert Details Modal */}
      {selectedAlert && (
        <FraudAlertDetails 
          alert={selectedAlert} 
          onClose={() => setSelectedAlert(null)} 
        />
      )}

      {/* Provider Reputation Details Modal */}
      {selectedProviderReputation && (
        <ReputationScoreModal 
          provider={selectedProviderReputation} 
          isOpen={!!selectedProviderReputation}
          onClose={() => setSelectedProviderReputation(null)} 
        />
      )}
    </>
  )
}

// Fraud Alert Details Modal

// Component: StatCard
function StatCard({ icon, title, value, subtitle, color }) {
  const colors = {
    blue: 'from-blue-500 to-cyan-500',
    green: 'from-green-500 to-emerald-500',
    purple: 'from-purple-500 to-pink-500',
    red: 'from-red-500 to-orange-500'
  }

  return (
    <div className="bg-white rounded-2xl shadow-lg p-6 border-l-4 border-teal-500">
      <div className="flex items-center justify-between mb-4">
        <div className={`text-4xl w-14 h-14 bg-gradient-to-br ${colors[color]} rounded-xl flex items-center justify-center shadow-lg`}>
          {icon}
        </div>
        <div className="text-right">
          <div className="text-3xl font-black text-gray-800">{value}</div>
        </div>
      </div>
      <div className="text-sm font-bold text-gray-700">{title}</div>
      <div className="text-xs text-gray-500 mt-1">{subtitle}</div>
    </div>
  )
}

// Component: OverviewTab
function OverviewTab({ stats }) {
  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-2xl font-black text-gray-800 mb-4">📈 Platform Statistics</h3>
        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl p-6 border-2 border-blue-200">
            <h4 className="font-bold text-gray-700 mb-3">Today's Activity</h4>
            <div className="space-y-2">
              <div className="flex justify-between">
                <span className="text-gray-600">New Bookings:</span>
                <span className="font-black text-blue-600">{stats.today?.bookings || 0}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">New Signups:</span>
                <span className="font-black text-blue-600">{stats.today?.signups || 0}</span>
              </div>
            </div>
          </div>
          <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-6 border-2 border-green-200">
            <h4 className="font-bold text-gray-700 mb-3">Revenue</h4>
            <div className="text-3xl font-black text-green-600">
              BDT {(stats.bookings?.total_revenue || 0).toLocaleString()}
            </div>
            <div className="text-sm text-gray-600 mt-2">Total revenue from all bookings</div>
          </div>
        </div>
      </div>
    </div>
  )
}

// Component: UsersTab
function UsersTab({ users, onBan }) {
  return (
    <div>
      <h3 className="text-2xl font-black text-gray-800 mb-4">👥 User Management - Full Access</h3>
      <p className="text-gray-600 mb-6">Complete user information with contact details and control options</p>
      
      <div className="grid gap-4">
        {users.map(user => (
          <div key={user.id} className="bg-white border-2 border-gray-200 rounded-xl p-6 hover:shadow-lg transition-all">
            <div className="flex items-start justify-between mb-4">
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <h4 className="text-xl font-black text-gray-800">{user.name}</h4>
                  {user.banned ? (
                    <span className="px-3 py-1 bg-red-100 text-red-700 rounded-full text-xs font-bold">
                      🚫 BANNED
                    </span>
                  ) : (
                    <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-xs font-bold">
                      ✅ ACTIVE
                    </span>
                  )}
                </div>
                <p className="text-sm text-gray-500 mb-1">User ID: #{user.id}</p>
                <p className="text-xs text-gray-400">Member since: {new Date(user.created_at).toLocaleDateString()}</p>
              </div>
              
              <div className="flex gap-2">
                {user.banned ? (
                  <button
                    onClick={() => onBan(user.id, false)}
                    className="px-6 py-2 bg-green-500 hover:bg-green-600 text-white rounded-lg font-bold text-sm transition-all shadow-lg"
                  >
                    ✓ Unban User
                  </button>
                ) : (
                  <button
                    onClick={() => {
                      if (confirm(`Are you sure you want to ban ${user.name}? This will prevent them from making new bookings.`)) {
                        onBan(user.id, true)
                      }
                    }}
                    className="px-6 py-2 bg-red-500 hover:bg-red-600 text-white rounded-lg font-bold text-sm transition-all shadow-lg"
                  >
                    ✕ Ban User
                  </button>
                )}
              </div>
            </div>

            <div className="grid md:grid-cols-3 gap-4 mb-4">
              <div className="bg-blue-50 rounded-lg p-4 border border-blue-200">
                <div className="text-xs text-blue-600 font-semibold mb-1">📧 EMAIL</div>
                <div className="text-sm font-bold text-blue-800 break-all">{user.email}</div>
              </div>
              <div className="bg-green-50 rounded-lg p-4 border border-green-200">
                <div className="text-xs text-green-600 font-semibold mb-1">📞 PHONE</div>
                <div className="text-sm font-bold text-green-800">{user.phone || 'Not provided'}</div>
              </div>
              <div className="bg-purple-50 rounded-lg p-4 border border-purple-200">
                <div className="text-xs text-purple-600 font-semibold mb-1">📍 ADDRESS</div>
                <div className="text-sm font-bold text-purple-800">{user.address || 'Not provided'}</div>
              </div>
            </div>

            <div className="bg-cyan-50 rounded-lg p-4 border border-cyan-200">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-xs text-cyan-600 font-semibold mb-1">TOTAL BOOKINGS</div>
                  <div className="text-lg font-bold text-cyan-800">{user.total_bookings || 0}</div>
                </div>
                <div className="text-right">
                  <div className="text-xs text-cyan-600 font-semibold mb-1">ACCOUNT STATUS</div>
                  <div className="text-sm font-bold text-cyan-800">{user.role?.toUpperCase() || 'USER'}</div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {users.length === 0 && (
        <div className="text-center py-12 bg-gray-50 rounded-xl">
          <p className="text-gray-500">No users found</p>
        </div>
      )}
    </div>
  )
}

// Component: ProvidersTab
function ProvidersTab({ providers, onBan, onViewReputation }) {
  const [selectedProvider, setSelectedProvider] = React.useState(null)

  return (
    <div>
      <h3 className="text-2xl font-black text-gray-800 mb-4">💼 Provider Management - Full Access</h3>
      <p className="text-gray-600 mb-6">Complete provider information with contact details and control options</p>
      
      <div className="grid gap-4">
        {providers.map(provider => (
          <div key={provider.id} className="bg-white border-2 border-gray-200 rounded-xl p-6 hover:shadow-lg transition-all">
            <div className="flex items-start justify-between mb-4">
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <h4 className="text-xl font-black text-gray-800">{provider.business_name}</h4>
                  <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                    provider.badge === 'Elite' ? 'bg-purple-100 text-purple-700' :
                    provider.badge === 'Premium' ? 'bg-blue-100 text-blue-700' :
                    provider.badge === 'Verified' ? 'bg-green-100 text-green-700' :
                    'bg-gray-100 text-gray-700'
                  }`}>
                    {provider.badge}
                  </span>
                  {provider.banned ? (
                    <span className="px-3 py-1 bg-red-100 text-red-700 rounded-full text-xs font-bold">
                      🚫 BANNED
                    </span>
                  ) : (
                    <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-xs font-bold">
                      ✅ ACTIVE
                    </span>
                  )}
                </div>
                <p className="text-sm text-gray-500 mb-3">Provider ID: #{provider.id}</p>
              </div>
              
              <div className="flex gap-2">
                <button
                  onClick={() => onViewReputation(provider)}
                  className="px-6 py-2 bg-cyan-500 hover:bg-cyan-600 text-white rounded-lg font-bold text-sm transition-all shadow-lg"
                >
                  ⭐ View Reputation
                </button>
                {provider.banned ? (
                  <button
                    onClick={() => onBan(provider.id, false)}
                    className="px-6 py-2 bg-green-500 hover:bg-green-600 text-white rounded-lg font-bold text-sm transition-all shadow-lg"
                  >
                    ✓ Unban Provider
                  </button>
                ) : (
                  <button
                    onClick={() => {
                      if (confirm(`Are you sure you want to ban ${provider.business_name}? This will prevent them from receiving new bookings.`)) {
                        onBan(provider.id, true)
                      }
                    }}
                    className="px-6 py-2 bg-red-500 hover:bg-red-600 text-white rounded-lg font-bold text-sm transition-all shadow-lg"
                  >
                    ✕ Ban Provider
                  </button>
                )}
              </div>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
              <div className="bg-blue-50 rounded-lg p-4 border border-blue-200">
                <div className="text-xs text-blue-600 font-semibold mb-1">CATEGORY</div>
                <div className="text-lg font-bold text-blue-800 capitalize">{provider.category}</div>
              </div>
              <div className="bg-yellow-50 rounded-lg p-4 border border-yellow-200">
                <div className="text-xs text-yellow-600 font-semibold mb-1">RATING</div>
                <div className="text-lg font-bold text-yellow-800">⭐ {provider.rating} / 5.0</div>
              </div>
              <div className="bg-green-50 rounded-lg p-4 border border-green-200">
                <div className="text-xs text-green-600 font-semibold mb-1">TOTAL JOBS</div>
                <div className="text-lg font-bold text-green-800">{provider.total_jobs} completed</div>
              </div>
              <div className="bg-purple-50 rounded-lg p-4 border border-purple-200">
                <div className="text-xs text-purple-600 font-semibold mb-1">EXPERIENCE</div>
                <div className="text-lg font-bold text-purple-800">{provider.experience_years} years</div>
              </div>
            </div>

            <div className="bg-gray-50 rounded-lg p-4 mb-4">
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <div className="text-xs text-gray-500 font-semibold mb-2">📍 LOCATION</div>
                  <div className="text-sm font-semibold text-gray-800">{provider.location}</div>
                </div>
                <div>
                  <div className="text-xs text-gray-500 font-semibold mb-2">💰 HOURLY RATE</div>
                  <div className="text-sm font-semibold text-gray-800">BDT {provider.hourly_rate}/hr</div>
                </div>
                <div>
                  <div className="text-xs text-gray-500 font-semibold mb-2">📞 PHONE</div>
                  <div className="text-sm font-semibold text-gray-800">{provider.contact_phone || 'Not provided'}</div>
                </div>
                <div>
                  <div className="text-xs text-gray-500 font-semibold mb-2">📧 EMAIL</div>
                  <div className="text-sm font-semibold text-gray-800">{provider.contact_email || 'Not provided'}</div>
                </div>
              </div>
            </div>

            <div className="bg-cyan-50 rounded-lg p-4 border border-cyan-200">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-xs text-cyan-600 font-semibold mb-1">REPUTATION SCORE</div>
                  <div className="text-lg font-bold text-cyan-800">{provider.reputation_score}/100</div>
                </div>
                <div className="text-right">
                  <div className="text-xs text-cyan-600 font-semibold mb-1">TOTAL BOOKINGS</div>
                  <div className="text-lg font-bold text-cyan-800">{provider.total_bookings || 0}</div>
                </div>
                <div className="text-right">
                  <div className="text-xs text-cyan-600 font-semibold mb-1">REVIEWS</div>
                  <div className="text-lg font-bold text-cyan-800">{provider.total_reviews || 0}</div>
                </div>
              </div>
            </div>

            {provider.bio && (
              <div className="mt-4 text-sm text-gray-600 italic border-l-4 border-teal-500 pl-4">
                "{provider.bio}"
              </div>
            )}
          </div>
        ))}
      </div>

      {providers.length === 0 && (
        <div className="text-center py-12 bg-gray-50 rounded-xl">
          <p className="text-gray-500">No providers found</p>
        </div>
      )}
    </div>
  )
}

// Component: FraudTab
function FraudTab({ alerts, onSelectAlert }) {
  return (
    <div>
      <h3 className="text-2xl font-black text-gray-800 mb-4">🚨 Fraud Alerts</h3>
      <div className="space-y-4">
        {alerts.length === 0 ? (
          <div className="text-center py-12 bg-green-50 rounded-xl border-2 border-green-200">
            <div className="text-6xl mb-4">✅</div>
            <p className="text-xl font-bold text-green-700">No active fraud alerts</p>
            <p className="text-gray-600 mt-2">Platform security is optimal</p>
          </div>
        ) : (
          alerts.map(alert => (
            <div
              key={alert.id}
              className={`p-6 rounded-xl border-2 ${
                alert.severity === 'high' ? 'bg-red-50 border-red-300' :
                alert.severity === 'medium' ? 'bg-yellow-50 border-yellow-300' :
                'bg-blue-50 border-blue-300'
              }`}
            >
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <span className={`px-3 py-1 rounded-full text-sm font-bold ${
                      alert.severity === 'high' ? 'bg-red-200 text-red-800' :
                      alert.severity === 'medium' ? 'bg-yellow-200 text-yellow-800' :
                      'bg-blue-200 text-blue-800'
                    }`}>
                      {alert.severity?.toUpperCase()}
                    </span>
                    <span className="font-bold text-gray-800">{alert.business_name}</span>
                    <span className="text-gray-500">• Rating: {alert.rating}</span>
                  </div>
                  <p className="text-gray-700 font-semibold mb-2">{alert.alert_type}</p>
                  <p className="text-gray-600">{alert.description}</p>
                  <p className="text-sm text-gray-500 mt-2">
                    Alert ID: #{alert.id} • Provider ID: #{alert.provider_id}
                  </p>
                </div>
                <button
                  onClick={() => onSelectAlert(alert)}
                  className="ml-4 px-6 py-2 bg-red-600 hover:bg-red-700 text-white font-bold rounded-lg transition-all shadow-lg"
                >
                  📋 View Details
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  )
}
