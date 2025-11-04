import React from 'react'
import { Navigate } from 'react-router-dom'

// allowedRoles: array of roles allowed to access the route. If omitted, any authenticated user is allowed.
export default function ProtectedRoute({ children, allowedRoles }) {
  const userRaw = localStorage.getItem('user')
  if (!userRaw) {
    return <Navigate to="/login" replace />
  }

  try {
    const user = JSON.parse(userRaw)
    if (!allowedRoles || allowedRoles.length === 0) return children
    if (allowedRoles.includes(user.role)) return children
    // Not authorized
    return <Navigate to="/" replace />
  } catch (e) {
    return <Navigate to="/login" replace />
  }
}
