import { createContext, useContext, useState, useEffect, useCallback, useRef } from 'react'
import { authAPI } from '../services/api'
import toast from 'react-hot-toast'

const AuthContext = createContext(null)

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider')
  }
  return context
}

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)
  const checkingRef = useRef(false)

  const checkAuth = useCallback(async () => {
    // Prevent multiple simultaneous checks
    if (checkingRef.current) return
    
    checkingRef.current = true
    try {
      const res = await authAPI.me()
      setUser(res.data.user)
    } catch (error) {
      // Silently fail - user is not authenticated
      setUser(null)
    } finally {
      setLoading(false)
      checkingRef.current = false
    }
  }, [])

  useEffect(() => {
    checkAuth()
  }, [checkAuth])

  const login = async (email, password) => {
    try {
      const res = await authAPI.login({ email, password })
      setUser(res.data.user)
      toast.success('Logged in successfully!')
      return res.data
    } catch (error) {
      toast.error(error.response?.data?.message || 'Login failed')
      throw error
    }
  }

  const signup = async (name, email, password, role) => {
    try {
      const res = await authAPI.signup({ name, email, password, role })
      setUser(res.data.user)
      toast.success('Account created successfully!')
      return res.data
    } catch (error) {
      toast.error(error.response?.data?.message || 'Signup failed')
      throw error
    }
  }

  const logout = async () => {
    try {
      await authAPI.logout()
      setUser(null)
      toast.success('Logged out successfully!')
    } catch (error) {
      toast.error('Logout failed')
    }
  }

  return (
    <AuthContext.Provider value={{ user, loading, login, signup, logout, checkAuth }}>
      {children}
    </AuthContext.Provider>
  )
}

