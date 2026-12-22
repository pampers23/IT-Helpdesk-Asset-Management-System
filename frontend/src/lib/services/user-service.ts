import { api } from '@/lib/api'
import type { AuthUser } from '../types/type'

interface UsersResponse {
  data: AuthUser[]
  meta: {
    total: number
    page: number
    limit: number
    totalPages: number
  }
}

export const getUsers = async (): Promise<AuthUser[]> => {
  const { data } = await api.get<UsersResponse>('/users', {
    params: {
      limit: 1000,
    },
  })

  return data.data
}