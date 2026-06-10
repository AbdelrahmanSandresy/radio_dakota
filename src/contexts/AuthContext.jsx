import { createContext, useContext, useState } from 'react'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [auth, setAuth] = useState({ isLoggedIn: false, isInstructor: false })

  function login(password) {
    if (password === 'instructor') {
      setAuth({ isLoggedIn: true, isInstructor: true })
      return true
    }
    if (password === 'dakota') {
      setAuth({ isLoggedIn: true, isInstructor: false })
      return true
    }
    return false
  }

  return (
    <AuthContext.Provider value={{ ...auth, login }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  return useContext(AuthContext)
}
