import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Navbar from '../components/Navbar'

export default function Login() {
  const [userType, setUserType] = useState('user') // user, provider, admin
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    try {
      const response = await fetch('http://localhost:8000/auth/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          email,
          password,
          user_type: userType
        })
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.detail || 'Login failed')
      }

      // Store user data in localStorage
      localStorage.setItem('user', JSON.stringify(data.user))
      localStorage.setItem('token', data.access_token)

      // Redirect based on user role
      if (data.user.role === 'admin') {
        navigate('/admin')
      } else if (data.user.role === 'provider') {
        navigate('/provider')
      } else {
        navigate('/')
      }
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <>
      <Navbar />
      <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50 flex items-center justify-center py-12 px-4">
      {/* Decorative background elements */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-blue-300/30 rounded-full blur-3xl"></div>
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-purple-300/30 rounded-full blur-3xl"></div>
      
      <div className="relative w-full max-w-5xl">
        <div className="grid md:grid-cols-2 gap-8 items-center">
          {/* Left side - Branding */}
          <div className="hidden md:block">
            <div className="bg-white/40 backdrop-blur-xl rounded-3xl p-12 shadow-2xl border border-white/50">
              <div className="flex items-center gap-4 mb-8">
                <div className="w-16 h-16 bg-gradient-to-br from-blue-600 via-cyan-600 to-teal-600 rounded-2xl flex items-center justify-center text-white font-black text-3xl shadow-xl">
                  S
                </div>
                <div>
                  <h1 className="text-3xl font-black bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">
                    SmartService AI
                  </h1>
                  <p className="text-sm text-gray-600 font-medium">AI-Powered Services Platform</p>
                </div>
              </div>
              
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-blue-100 to-cyan-100 rounded-xl flex items-center justify-center text-2xl shadow-md">
                    🤖
                  </div>
                  <div>
                    <h3 className="font-black text-gray-800 mb-1">AI-Powered Matching</h3>
                    <p className="text-sm text-gray-600">Get matched with the best service providers instantly</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-green-100 to-emerald-100 rounded-xl flex items-center justify-center text-2xl shadow-md">
                    🛡️
                  </div>
                  <div>
                    <h3 className="font-black text-gray-800 mb-1">Fraud Detection</h3>
                    <p className="text-sm text-gray-600">Advanced AI ensures safe and trusted transactions</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-purple-100 to-pink-100 rounded-xl flex items-center justify-center text-2xl shadow-md">
                    📊
                  </div>
                  <div>
                    <h3 className="font-black text-gray-800 mb-1">Smart Analytics</h3>
                    <p className="text-sm text-gray-600">Real-time demand forecasting and insights</p>
                  </div>
                </div>
              </div>

              <div className="mt-8 pt-8 border-t border-gray-300">
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <span className="inline-block w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
                  <span className="font-semibold">1000+ Active Providers</span>
                  <span className="mx-2">•</span>
                  <span className="font-semibold">87% AI Accuracy</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right side - Login Form */}
          <div className="bg-white rounded-3xl shadow-2xl p-8 md:p-12 border border-gray-100">
            <div className="mb-8">
              <h2 className="text-4xl font-black bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent mb-3">
                Welcome Back!
              </h2>
              <p className="text-gray-600">Sign in to access your account</p>
            </div>

            {/* User Type Selector */}
            <div className="mb-8">
              <label className="block text-sm font-bold text-gray-700 mb-3">I am a:</label>
              <div className="grid grid-cols-3 gap-3">
                <button
                  type="button"
                  onClick={() => setUserType('user')}
                  className={`p-4 rounded-xl text-center transition-all duration-300 border-2 ${
                    userType === 'user'
                      ? 'bg-gradient-to-br from-blue-50 to-cyan-50 border-blue-400 shadow-lg scale-105'
                      : 'bg-gray-50 border-gray-200 hover:border-blue-300'
                  }`}
                >
                  <div className="text-3xl mb-2">👤</div>
                  <div className="text-xs font-bold text-gray-700">User</div>
                </button>
                <button
                  type="button"
                  onClick={() => setUserType('provider')}
                  className={`p-4 rounded-xl text-center transition-all duration-300 border-2 ${
                    userType === 'provider'
                      ? 'bg-gradient-to-br from-purple-50 to-pink-50 border-purple-400 shadow-lg scale-105'
                      : 'bg-gray-50 border-gray-200 hover:border-purple-300'
                  }`}
                >
                  <div className="text-3xl mb-2">💼</div>
                  <div className="text-xs font-bold text-gray-700">Provider</div>
                </button>
                <button
                  type="button"
                  onClick={() => setUserType('admin')}
                  className={`p-4 rounded-xl text-center transition-all duration-300 border-2 ${
                    userType === 'admin'
                      ? 'bg-gradient-to-br from-yellow-50 to-orange-50 border-yellow-400 shadow-lg scale-105'
                      : 'bg-gray-50 border-gray-200 hover:border-yellow-300'
                  }`}
                >
                  <div className="text-3xl mb-2">👑</div>
                  <div className="text-xs font-bold text-gray-700">Admin</div>
                </button>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              {error && (
                <div className="bg-red-50 border-2 border-red-200 text-red-700 px-4 py-3 rounded-xl">
                  <p className="font-semibold">{error}</p>
                </div>
              )}

              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">Email Address</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-gray-400 text-xl">
                    📧
                  </div>
                  <input
                    type="email"
                    placeholder="your.email@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full pl-12 pr-4 py-4 border-2 border-gray-200 rounded-xl focus:border-blue-500 focus:ring-4 focus:ring-blue-100 transition-all duration-300 font-medium text-gray-700"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">Password</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-gray-400 text-xl">
                    🔒
                  </div>
                  <input
                    type="password"
                    placeholder="Enter your password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full pl-12 pr-4 py-4 border-2 border-gray-200 rounded-xl focus:border-blue-500 focus:ring-4 focus:ring-blue-100 transition-all duration-300 font-medium text-gray-700"
                    required
                  />
                </div>
              </div>

              <div className="flex items-center justify-between">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input type="checkbox" className="w-4 h-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500" />
                  <span className="text-sm text-gray-600 font-medium">Remember me</span>
                </label>
                <a href="#" className="text-sm font-bold text-blue-600 hover:text-cyan-600 transition-colors">
                  Forgot password?
                </a>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full py-4 bg-gradient-to-r from-blue-600 via-cyan-600 to-teal-600 text-white rounded-xl font-black text-lg hover:shadow-2xl hover:scale-105 transition-all duration-300 shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? 'Signing in...' : 'Sign In ✨'}
              </button>
            </form>

            {/* Test Credentials */}
            <div className="mt-6 p-4 bg-blue-50 border-2 border-blue-200 rounded-xl">
              <p className="text-xs font-bold text-blue-800 mb-2">🧪 Test Credentials:</p>
              <div className="space-y-1 text-xs">
                <p className="text-blue-700">
                  <span className="font-bold">User:</span> user@test.com / pass123
                </p>
                <p className="text-blue-700">
                  <span className="font-bold">Provider:</span> provider@test.com / pass123
                </p>
                <p className="text-blue-700">
                  <span className="font-bold">Admin:</span> admin@smartservice.ai / admin123
                </p>
              </div>
            </div>

            <div className="mt-4 text-center">
              <p className="text-sm text-gray-600">
                Don't have an account?{' '}
                <a href="#" className="font-bold text-blue-600 hover:text-cyan-600 transition-colors">
                  Sign up now
                </a>
              </p>
            </div>

            {/* Social Login */}
            <div className="mt-8 pt-6 border-t border-gray-200">
              <p className="text-xs text-center text-gray-500 mb-4 font-semibold">Or continue with</p>
              <div className="grid grid-cols-2 gap-3">
                <button className="flex items-center justify-center gap-2 px-4 py-3 border-2 border-gray-200 rounded-xl hover:border-blue-400 hover:bg-blue-50 transition-all duration-300 hover:scale-105">
                  <span className="text-xl">📘</span>
                  <span className="text-sm font-bold text-gray-700">Facebook</span>
                </button>
                <button className="flex items-center justify-center gap-2 px-4 py-3 border-2 border-gray-200 rounded-xl hover:border-red-400 hover:bg-red-50 transition-all duration-300 hover:scale-105">
                  <span className="text-xl">🔴</span>
                  <span className="text-sm font-bold text-gray-700">Google</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
      </div>
    </>
  )
}
