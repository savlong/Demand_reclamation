import React, { createContext, useContext, useEffect, useMemo, useState } from 'react'
import api from '../api'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let mounted = true
    async function load() {
      try {
        const res = await api.get('/api/me')
        if (mounted) setUser(res.data)
      } catch (e) {
        if (mounted) setUser(null)
      } finally {
        if (mounted) setLoading(false)
      }
    }
    load()
    return () => { mounted = false }
  }, [])

  const login = async (email, password, remember=false) => {
    const res = await api.post('/api/login', { email, password, remember })
    setUser(res.data.user)
    return res.data.user
  }

  const registerStudent = async (payload) => {
    const res = await api.post('/api/register/etudiant', payload)
    setUser(res.data.user)
    return res.data.user
  }

  const logout = async () => {
    await api.post('/api/logout')
    setUser(null)
  }

  const value = useMemo(() => ({ user, setUser, loading, login, registerStudent, logout }), [user, loading])

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  return useContext(AuthContext)
}
