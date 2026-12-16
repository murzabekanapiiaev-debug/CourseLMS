import { createContext, useContext, useEffect, useState } from 'react'
import { parseToken } from '../api/auth'

const AuthContext = createContext(null)

export const useAuth = () => useContext(AuthContext)

export const AuthProvider = ({ children }) => {
  const [token, setToken] = useState(localStorage.getItem('token'))
  const user = token ? parseToken(token) : null

  const login = (newToken) => {
    localStorage.setItem('token', newToken)
    setToken(newToken)
  }
  const logout = () => {
    localStorage.removeItem('token')
    setToken(null)
  }

  // an expired or broken token is removed automatically
  useEffect(() => {
    if (token && !user) logout()
  }, [token])

  return <AuthContext.Provider value={{ user, login, logout }}>{children}</AuthContext.Provider>
}
