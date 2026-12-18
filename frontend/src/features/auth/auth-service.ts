import { api } from '@/lib/api'
import type { AuthUser, LoginResponse } from '@/lib/types/type'

export async function login(email: string, password: string) {
  const response = await api.post<LoginResponse>('/auth/login', { email, password })
  return response.data
}

export async function getProfile(): Promise<AuthUser> {
  const response = await api.get<AuthUser>('/auth/profile')
  return response.data
}