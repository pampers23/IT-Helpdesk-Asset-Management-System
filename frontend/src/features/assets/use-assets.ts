import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import {
  createAsset,
  getAsset,
  getAssetHistory,
  getAssets,
  getAvailableAssets,
  retireAsset,
  updateAsset,
  assignAsset,
  unassignAsset,
} from './asset-service'
import type { UpdateAssetPayload } from '@/lib/types/type'

export const useAssets = (enabled = true) =>
  useQuery({
    queryKey: ['assets'],
    queryFn: getAssets,
    enabled,
})

export const useAvailableAssets = () => {
  return useQuery({
    queryKey: ['assets', 'available'],
    queryFn: getAvailableAssets,
  })
}

export const useAsset = (id: number) => {
  return useQuery({
    queryKey: ['asset', id],
    queryFn: () => getAsset(id),
    enabled: Number.isInteger(id) && id > 0,
  })
}

export const useAssetHistory = (id: number) => {
  return useQuery({
    queryKey: ['asset', id, 'history'],
    queryFn: () => getAssetHistory(id),
    enabled: Number.isInteger(id) && id > 0,
  })
}

export const useCreateAsset = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: createAsset,
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ['assets'],
      })
    },
  })
}

export const useUpdateAsset = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: ({
      id,
      payload,
    }: {
      id: number
      payload: UpdateAssetPayload
    }) => updateAsset(id, payload),

    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({
        queryKey: ['assets'],
      })

      queryClient.invalidateQueries({
        queryKey: ['asset', variables.id],
      })
    },
  })
}

export const useRetireAsset = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (id: number) => retireAsset(id),

    onSuccess: (_, id) => {
      queryClient.invalidateQueries({
        queryKey: ['assets'],
      })

      queryClient.invalidateQueries({
        queryKey: ['asset', id],
      })

      queryClient.invalidateQueries({
        queryKey: ['asset-history', id],
      })

      queryClient.invalidateQueries({
        queryKey: ['dashboard'],
      })
    },
  })
}

export const useAssignAsset = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: ({
      id,
      assignedToId,
    }: {
      id: number
      assignedToId: number
    }) => assignAsset(id, assignedToId),

    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ['assets'] })
      queryClient.invalidateQueries({ queryKey: ['asset', variables.id] })
      queryClient.invalidateQueries({
        queryKey: ['asset', variables.id, 'history'],
      })
      queryClient.invalidateQueries({ queryKey: ['dashboard'] })
    },
  })
}

export const useUnassignAsset = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (id: number) => unassignAsset(id),

    onSuccess: (_, id) => {
      queryClient.invalidateQueries({ queryKey: ['assets'] })
      queryClient.invalidateQueries({ queryKey: ['asset', id] })
      queryClient.invalidateQueries({
        queryKey: ['asset', id, 'history'],
      })
      queryClient.invalidateQueries({ queryKey: ['dashboard'] })
    },
  })
}