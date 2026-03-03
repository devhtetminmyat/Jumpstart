import { createContext, useContext, useState, useEffect } from 'react'
import { authAPI } from '../services/api'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [vendor, setVendor] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const token = localStorage.getItem('token')
    const stored = localStorage.getItem('vendor')
    if (token && stored) {
      try {
        setVendor(JSON.parse(stored))
      } catch {
        localStorage.removeItem('vendor')
      }
    }
    setLoading(false)
  }, [])

  const login = async (email, password) => {
    const res = await authAPI.login({ email, password })
    const { token, vendor: vendorData } = res.data
    localStorage.setItem('token', token)
    localStorage.setItem('vendor', JSON.stringify(vendorData))
    setVendor(vendorData)
    return vendorData
  }

  const signup = async (data) => {
    const res = await authAPI.signup(data)
    const { token, vendor: vendorData } = res.data
    localStorage.setItem('token', token)
    localStorage.setItem('vendor', JSON.stringify(vendorData))
    setVendor(vendorData)
    return vendorData
  }

  const logout = () => {
    localStorage.removeItem('token')
    localStorage.removeItem('vendor')
    setVendor(null)
  }

  return (
    <AuthContext.Provider value={{ vendor, loading, login, signup, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  return useContext(AuthContext)
}
