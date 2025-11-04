import React, { useState } from 'react'
import { BrowserRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom'
import Home from './pages/Home'
import ProviderDashboard from './pages/ProviderDashboard'
import ProviderProfile from './pages/ProviderProfile'
import AdminDashboard from './pages/AdminDashboard'
import Login from './pages/Login'
import Profile from './pages/Profile'
import ProtectedRoute from './components/ProtectedRoute'

// Centralized API base URL
export const API_BASE = 'http://localhost:8000'

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gray-50">
        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login />} />
            <Route path="/provider/:providerId" element={<ProviderProfile />} />
            <Route path="/profile" element={
              <ProtectedRoute>
                <Profile />
              </ProtectedRoute>
            } />
            <Route path="/provider" element={
              <ProtectedRoute allowedRoles={['provider']}>
                <ProviderDashboard />
              </ProtectedRoute>
            } />
            <Route path="/admin" element={
              <ProtectedRoute allowedRoles={['admin']}>
                <AdminDashboard />
              </ProtectedRoute>
            } />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  )
}

function Footer() {
  return (
    <footer className="relative bg-gradient-to-br from-gray-900 via-indigo-900 to-purple-900 text-gray-300 py-16 mt-20 overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-purple-600/10 rounded-full blur-3xl"></div>
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          {/* About */}
          <div>
            <div className="flex items-center gap-3 mb-4 group">
              <div className="w-10 h-10 bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 rounded-xl flex items-center justify-center text-white font-black text-lg shadow-lg group-hover:shadow-xl group-hover:scale-110 transition-all duration-300">
                S
              </div>
              <span className="text-xl font-black text-white">SmartService AI</span>
            </div>
            <p className="text-sm text-gray-400 leading-relaxed">
              AI-powered platform connecting users with trusted service providers across Bangladesh. 🇧🇩
            </p>
            <div className="flex gap-3 mt-4">
              <a href="#" className="w-9 h-9 bg-white/10 hover:bg-gradient-to-r hover:from-indigo-500 hover:to-cyan-500 rounded-lg flex items-center justify-center transition-all duration-300 hover:scale-110 hover:shadow-lg">
                <span className="text-lg">📘</span>
              </a>
              <a href="#" className="w-9 h-9 bg-white/10 hover:bg-gradient-to-r hover:from-blue-500 hover:to-cyan-500 rounded-lg flex items-center justify-center transition-all duration-300 hover:scale-110 hover:shadow-lg">
                <span className="text-lg">🐦</span>
              </a>
              <a href="#" className="w-9 h-9 bg-white/10 hover:bg-gradient-to-r hover:from-pink-500 hover:to-rose-500 rounded-lg flex items-center justify-center transition-all duration-300 hover:scale-110 hover:shadow-lg">
                <span className="text-lg">📷</span>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-black text-white mb-4 flex items-center gap-2">
              <span className="text-xl">🔗</span>
              Quick Links
            </h4>
            <ul className="space-y-3 text-sm">
              <li>
                <Link to="/" className="hover:text-white transition-all duration-300 hover:translate-x-1 inline-block group">
                  <span className="group-hover:text-blue-400">→</span> Home
                </Link>
              </li>
              <li>
                <Link to="/provider" className="hover:text-white transition-all duration-300 hover:translate-x-1 inline-block group">
                  <span className="group-hover:text-cyan-400">→</span> For Providers
                </Link>
              </li>
              <li>
                <Link to="/admin" className="hover:text-white transition-all duration-300 hover:translate-x-1 inline-block group">
                  <span className="group-hover:text-pink-400">→</span> Admin
                </Link>
              </li>
              <li>
                <Link to="/login" className="hover:text-white transition-all duration-300 hover:translate-x-1 inline-block group">
                  <span className="group-hover:text-cyan-400">→</span> Login
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-black text-white mb-4 flex items-center gap-2">
              <span className="text-xl">🛠️</span>
              Services
            </h4>
            <ul className="space-y-3 text-sm text-gray-400">
              <li className="flex items-center gap-2 hover:text-white transition-colors">
                <span>🧹</span> House Cleaning
              </li>
              <li className="flex items-center gap-2 hover:text-white transition-colors">
                <span>🔧</span> Plumbing
              </li>
              <li className="flex items-center gap-2 hover:text-white transition-colors">
                <span>⚡</span> Electrical Work
              </li>
              <li className="flex items-center gap-2 hover:text-white transition-colors">
                <span>❄️</span> AC Repair
              </li>
            </ul>
          </div>

          {/* Team */}
          <div>
            <h4 className="font-black text-white mb-4 flex items-center gap-2">
              <span className="text-xl">👥</span>
              Team
            </h4>
            <div className="mb-4">
              <p className="text-sm font-black text-transparent bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text mb-2">
                SuspiciousActivityDetected
              </p>
              <ul className="space-y-2 text-xs text-gray-400">
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-blue-400 rounded-full"></span>
                  Md Mushfiqur Rahman
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-purple-400 rounded-full"></span>
                  Md Arafatuzzaman
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-pink-400 rounded-full"></span>
                  Fahim Ahmed
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-cyan-400 rounded-full"></span>
                  Anika Tabassum
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-gray-400">
            © 2025 SmartService AI. Built with ❤️ by Team <span className="text-blue-400 font-bold">SuspiciousActivityDetected</span>
          </p>
          <div className="flex items-center gap-2 text-xs text-gray-500">
            <span className="px-3 py-1 bg-white/5 rounded-full">Powered by AI 🤖</span>
            <span className="px-3 py-1 bg-white/5 rounded-full">Made in 🇧🇩</span>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default App

