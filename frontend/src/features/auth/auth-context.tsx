import { createContext, useEffect, useState } from 'react'
import type { ReactNode } from 'react'
import type { AuthUser } from '@/lib/types/type'
import { getProfile, login as loginRequest } from './auth-service'
import { getToken, removeToken, saveToken } from '@/lib/token-storage'

export type AuthContextType = {
  user: AuthUser | null
  isAuthenticated: boolean
  isLoading: boolean
  login: (email: string, password: string) => Promise<void>
  logout: () => void
}

export const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  const isAuthenticated = user !== null

  useEffect(() => {
    async function restoreSession() {
      const token = getToken()

      if (!token) {
        setIsLoading(false)
        return
      }

      try {
        const profile = await getProfile()
        setUser(profile)
      } catch {
        removeToken()
      } finally {
        setIsLoading(false)
      }
    }

    restoreSession()
  }, [])

  async function login(email: string, password: string): Promise<void> {
    const response = await loginRequest(email, password)
    saveToken(response.access_token)
    setUser(response.user)
  }

  function logout(): void {
    removeToken()
    setUser(null)
  }

  return (
    <AuthContext.Provider
      value={{ user, isAuthenticated, isLoading, login, logout }}
    >
      {children}
    </AuthContext.Provider>
  )
}