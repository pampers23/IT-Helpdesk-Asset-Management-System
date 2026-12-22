import {
  useMutation,
  useQuery,
  useQueryClient,
} from '@tanstack/react-query'

import {
  createUser,
  getManagedUser,
  getManagedUsers,
  updateUser,
  updateUserStatus,
} from './user-service'

import type { UserFilters } from '@/lib/types/type'

export const useManagedUsers = (filters: UserFilters = {}) => {
  return useQuery({
    queryKey: ['managed-users', filters],
    queryFn: () => getManagedUsers(filters),
  })
}

export const useManagedUser = (id: number) => {
  return useQuery({
    queryKey: ['managed-user', id],
    queryFn: () => getManagedUser(id),
    enabled: Number.isInteger(id) && id > 0,
  })
}

export const useCreateUser = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: createUser,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['managed-users'] })
    },
  })
}

export const useUpdateUser = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: ({
      id,
      payload,
    }: {
      id: number
      payload: Parameters<typeof updateUser>[1]
    }) => updateUser(id, payload),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ['managed-users'] })
      queryClient.invalidateQueries({
        queryKey: ['managed-user', variables.id],
      })
    },
  })
}

export const useUpdateUserStatus = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: ({
      id,
      isActive,
    }: {
      id: number
      isActive: boolean
    }) => updateUserStatus(id, isActive),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ['managed-users'] })
      queryClient.invalidateQueries({
        queryKey: ['managed-user', variables.id],
      })
    },
  })
}