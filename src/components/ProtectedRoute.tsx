import { useEffect, useState } from 'react'
import { Navigate, Outlet } from 'react-router-dom'
import { AUTH_EXPIRED_EVENT, hasAuthToken } from '../services/api'

export function ProtectedRoute() {
  const [authenticated, setAuthenticated] = useState<boolean>(() => hasAuthToken())

  useEffect(() => {
    const syncAuth = () => setAuthenticated(hasAuthToken())
    window.addEventListener(AUTH_EXPIRED_EVENT, syncAuth)
    window.addEventListener('storage', syncAuth)
    return () => {
      window.removeEventListener(AUTH_EXPIRED_EVENT, syncAuth)
      window.removeEventListener('storage', syncAuth)
    }
  }, [])

  if (!authenticated) {
    return <Navigate to="/admin/login" replace />
  }

  return <Outlet />
}
