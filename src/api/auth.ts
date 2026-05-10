import axiosInstance from '../api/axios'
import type { UserProfile } from '../types/user'

interface RegisterPayload {
  email: string
  password: string
  role: string
  username: string
}

interface LoginPayload {
  password: string
  username: string
}

interface AuthResponse {
  statusCode: number
  data: {
    user: UserProfile
    accessToken: string
    refreshToken: string
  }
  message: string
  success: boolean
}

interface UserResponse {
  statusCode: number
  data: UserProfile
  message: string
  success: boolean
}

export async function registerUser(payload: RegisterPayload): Promise<AuthResponse> {
  const response = await axiosInstance.post<AuthResponse>('/users/register', payload)
  return response.data
}

export async function loginUser(payload: LoginPayload): Promise<AuthResponse> {
  const response = await axiosInstance.post<AuthResponse>('/users/login', payload)
  return response.data
}

export async function logoutUser(): Promise<{ message: string; success: boolean }> {
  const response = await axiosInstance.post('/users/logout')
  return response.data
}

export async function getCurrentUser(): Promise<UserResponse> {
  const response = await axiosInstance.get<UserResponse>('/users/current-user')
  return response.data
}