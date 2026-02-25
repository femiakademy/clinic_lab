import React, { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { authApi } from '../services/api.js'

const AuthContext = createContext(null)

const LS_KEY = 'clinic_lab_user'

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Restore session from localStorage so refresh doesn't log you out.
    try {
      const raw = localStorage.getItem(LS_KEY)
      if (raw) setUser(JSON.parse(raw))
    } catch (e) {
      // ignore
    } finally {
      setLoading(false)
    }
  }, [])

  async function login({ email, password }) {
    const result = await authApi.login({ email, password })
    setUser(result.user)
    localStorage.setItem(LS_KEY, JSON.stringify(result.user))
    return result.user
  }

  async function logout() {
    await authApi.logout()
    setUser(null)
    localStorage.removeItem(LS_KEY)
  }

  const value = useMemo(() => ({ user, loading, login, logout }), [user, loading])
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider')
  return ctx
}
