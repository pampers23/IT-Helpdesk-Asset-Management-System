
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { getMaintenanceRecords, createMaintenanceRecord, type UpdateMaintenanceStatusPayload, updateMaintenanceStatus, assignMaintenanceRecord, getMaintenanceRecord, getMaintenanceHistory,  } from '@/features/maintenance/maintenance-service'
import { getUsers } from '@/lib/services/user-service'

export const useMaintenance = () => {
  return useQuery({
    queryKey: ['maintenance'],
    queryFn: getMaintenanceRecords,
  })
}

export const useCreateMaintenance = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: createMaintenanceRecord,
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ['maintenance'],
      })

      queryClient.invalidateQueries({
        queryKey: ['assets'],
      })

      queryClient.invalidateQueries({
        queryKey: ['dashboard'],
      })
    },
  })
}

export const useUpdateMaintenanceStatus = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: ({
      id,
      payload,
    }: {
      id: number
      payload: UpdateMaintenanceStatusPayload
    }) => updateMaintenanceStatus(id, payload),

    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['maintenance'] })
      queryClient.invalidateQueries({ queryKey: ['assets'] })
      queryClient.invalidateQueries({ queryKey: ['dashboard'] })
    },
  })
}
export const useAssignMaintenance = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: ({
      id,
      assignedToId,
    }: {
      id: number
      assignedToId: number
    }) =>
      assignMaintenanceRecord(id, { assignedToId }),

    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['maintenance'] })
      queryClient.invalidateQueries({ queryKey: ['dashboard'] })
    },
  })
}

export const useTechnicians = (enabled = true) => {
  return useQuery({
    queryKey: ['technicians'],
    queryFn: async () => {
      const users = await getUsers()

      return users.filter(
        (user) => user.role === 'IT_TECHNICIAN' && user.isActive,
      )
    },
    enabled,
  })
}

export const useMaintenanceRecord = (id: number) => {
  return useQuery({
    queryKey: ['maintenance', id],
    queryFn: () => getMaintenanceRecord(id),
    enabled: Number.isInteger(id) && id > 0,
  })
}

export const useMaintenanceHistory = (id: number) => {
  return useQuery({
    queryKey: ['maintenance', id, 'history'],
    queryFn: () => getMaintenanceHistory(id),
    enabled: Number.isInteger(id) && id > 0,
  })
}