import { api } from '@/lib/api'
import type {
  CreateUserPayload,
  ManagedUser,
  UpdateUserPayload,
  UserFilters,
  UserListResponse,
  AuthUser
} from '@/lib/types/type'

interface UsersResponse {
  data: AuthUser[]
  meta: {
    total: number
    page: number
    limit: number
    totalPages: number
  }
}

export const getManagedUsers = async (
  filters: UserFilters = {},
): Promise<UserListResponse> => {
  const { data } = await api.get<UserListResponse>('/users', {
    params: filters,
  })

  return data
}

export const getManagedUser = async (
  id: number,
): Promise<ManagedUser> => {
  const { data } = await api.get<ManagedUser>(`/users/${id}`)
  return data
}

export const createUser = async (
  payload: CreateUserPayload,
): Promise<ManagedUser> => {
  const { data } = await api.post<ManagedUser>('/users', payload)
  return data
}

export const updateUser = async (
  id: number,
  payload: UpdateUserPayload,
): Promise<ManagedUser> => {
  const { data } = await api.patch<ManagedUser>(`/users/${id}`, payload)
  return data
}

export const updateUserStatus = async (
  id: number,
  isActive: boolean,
): Promise<ManagedUser> => {
  const { data } = await api.patch<ManagedUser>(`/users/${id}/status`, {
    isActive,
  })
  return data
}

export const getUsers = async (): Promise<AuthUser[]> => {
  const { data } = await api.get<UsersResponse>('/users', {
    params: {
      limit: 1000,
    },
  })

  return data.data
}