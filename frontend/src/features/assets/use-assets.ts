import { useQuery } from '@tanstack/react-query'
import { getAsset, getAssetHistory, getAssets, getAvailableAssets } from './asset-service'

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