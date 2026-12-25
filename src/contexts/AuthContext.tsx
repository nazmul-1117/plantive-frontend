
import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react"

import {
  loginUser,
  registerUser,
  getCurrentUser,
  logoutUser,
} from "@/services/auth-service"

import {
  saveTokens,
  getAccessToken,
  clearTokens,
} from "@/services/token-service"

import type {
  User,
  LoginCredentials,
  RegisterData,
} from "@/types/auth"

interface AuthContextType {
  user: User | null
  isAuthenticated: boolean
  isLoading: boolean
  login: (credentials: LoginCredentials) => Promise<void>
  register: (data: RegisterData) => Promise<void>
  logout: () => Promise<void>
}

const AuthContext = createContext<AuthContextType | undefined>(
  undefined
)

interface AuthProviderProps {
  children: ReactNode
}

export function AuthProvider({ children }: AuthProviderProps) {
  const [user, setUser] = useState<User | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  // Restore the authenticated user after a page refresh
  useEffect(() => {
    const initializeAuth = async () => {
      const accessToken = getAccessToken()

      if (!accessToken) {
        setIsLoading(false)
        return
      }

      try {
        const currentUser = await getCurrentUser(accessToken)
        setUser(currentUser)
      } catch {
        clearTokens()
        setUser(null)
      } finally {
        setIsLoading(false)
      }
    }

    initializeAuth()
  }, [])

  // Login
  const login = async (credentials: LoginCredentials) => {
    const response = await loginUser(credentials)

    saveTokens(
      response.access_token,
      response.refresh_token
    )

    try {
      const currentUser = await getCurrentUser(
        response.access_token
      )

      setUser(currentUser)
    } catch (error) {
      clearTokens()
      setUser(null)
      throw error
    }
  }

  // Register
  const register = async (data: RegisterData) => {
    await registerUser(data)
  }

  // Logout
  const logout = async () => {
    const accessToken = getAccessToken()

    try {
      if (accessToken) {
        await logoutUser(accessToken)
      }
    } finally {
      clearTokens()
      setUser(null)
    }
  }

  const value: AuthContextType = {
    user,
    isAuthenticated: user !== null,
    isLoading,
    login,
    register,
    logout,
  }

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  )
}

// Custom hook
export function useAuth() {
  const context = useContext(AuthContext)

  if (!context) {
    throw new Error(
      "useAuth must be used inside an AuthProvider"
    )
  }

  return context
}
