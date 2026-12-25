
import api from "./api"

import type {
  LoginCredentials,
  RegisterData,
  LoginResponse,
  RegisterResponse,
  User,
  AccessTokenResponse,
  LogoutResponse,
} from "@/types/auth"

// Register a new user
export const registerUser = async (
  userData: RegisterData
): Promise<RegisterResponse> => {
  const response = await api.post<RegisterResponse>(
    "/auth/register",
    userData
  )

  return response.data
}

// Login user
export const loginUser = async (
  credentials: LoginCredentials
): Promise<LoginResponse> => {
  const response = await api.post<LoginResponse>(
    "/auth/login",
    credentials
  )

  return response.data
}

// Get currently authenticated user
export const getCurrentUser = async (
  accessToken: string
): Promise<User> => {
  const response = await api.get<User>(
    "/auth/me",
    {
      headers: {
        Authorization: `Bearer ${accessToken}`,
      },
    }
  )

  return response.data
}

// Generate a new access token
export const refreshAccessToken = async (
  refreshToken: string
): Promise<AccessTokenResponse> => {
  const response = await api.post<AccessTokenResponse>(
    "/auth/refresh-token",
    {},
    {
      headers: {
        Authorization: `Bearer ${refreshToken}`,
      },
    }
  )

  return response.data
}

// Logout authenticated user
export const logoutUser = async (
  accessToken: string
): Promise<LogoutResponse> => {
  const response = await api.post<LogoutResponse>(
    "/auth/logout",
    {},
    {
      headers: {
        Authorization: `Bearer ${accessToken}`,
      },
    }
  )

  return response.data
}
