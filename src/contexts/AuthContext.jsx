import { createContext, useContext, useState } from 'react'
import { getUserByPassword } from '../services/usersService'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [auth, setAuth] = useState({ isLoggedIn: false, isInstructor: false, userId: null })

  async function login(password) {
    const user = await getUserByPassword(password)
    if (!user) return false
    setAuth({
      isLoggedIn: true,
      isInstructor: user.role === 'instructor',
      userId: user.id,
    })
    return true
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
