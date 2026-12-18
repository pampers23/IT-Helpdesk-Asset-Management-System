import { api } from '@/lib/api'
import type { Asset, AssetDetails, AssetHistory } from '@/lib/types/type'

export const getAssets = async (): Promise<Asset[]> => {
  const { data } = await api.get<Asset[]>('/assets')
  return data
}

export const getAvailableAssets = async (): Promise<Asset[]> => {
  const { data } = await api.get<Asset[]>('/assets/available')
  return data
}

export const getAsset = async (id: number): Promise<AssetDetails> => {
  const { data } = await api.get<AssetDetails>(`/assets/${id}`)
  return data
}

export const getAssetHistory = async (
  id: number,
): Promise<AssetHistory[]> => {
  const { data } = await api.get<AssetHistory[]>(`/assets/${id}/history`)
  return data
}