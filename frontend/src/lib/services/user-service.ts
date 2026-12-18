import { api } from '@/lib/api'
import type { AuthUser } from '../types/type'

export const getUsers = async (): Promise<AuthUser[]> => {
  const { data } = await api.get<AuthUser[]>('/users')
  return data
}