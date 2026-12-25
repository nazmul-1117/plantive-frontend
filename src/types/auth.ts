
export interface LoginCredentials {
  identifier: string
  password: string
}

export interface RegisterData {
  first_name: string
  last_name?: string | null
  username?: string | null
  bio?: string | null
  password: string
  avatar_url?: string | null
  email: string
}

export interface User {
  user_uid: string
  first_name: string
  last_name: string | null
  email: string
  username: string
  auth_provider: string
  avatar_url: string | null
  bio: string | null
  is_active: boolean
  is_verified: boolean
  created_at: string
  updated_at: string
}

export interface LoginResponse {
  access_token: string
  refresh_token: string
  token_type: string
  user: User | null
}

export interface RegisterResponse {
  success: boolean
  message: string
  data: User | null
}

export interface AccessTokenResponse {
  access_token: string
  token_type: string
}

export interface LogoutResponse {
  success: boolean
  message: string
}
