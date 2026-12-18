import { api } from '@/lib/api'
import type { Asset, AssetDetails, AssetHistory, CreateAssetPayload, UpdateAssetPayload, } from '@/lib/types/type'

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

export const createAsset = async (
  payload: CreateAssetPayload,
): Promise<Asset> => {
  const { data } = await api.post<Asset>('/assets', payload)
  return data
}

export const updateAsset = async (
  id: number,
  payload: UpdateAssetPayload,
): Promise<Asset> => {
  const { data } = await api.patch<Asset>(`/assets/${id}`, payload)
  return data
}

export const retireAsset = async (id: number): Promise<Asset> => {
  const { data } = await api.patch<Asset>(`/assets/${id}/retire`)
  return data
}

export const assignAsset = async (
  id: number,
  assignedToId: number,
): Promise<Asset> => {
  const { data } = await api.patch<Asset>(`/assets/${id}/assign`, {
    assignedToId,
  })
  return data
}

export const unassignAsset = async (id: number): Promise<Asset> => {
  const { data } = await api.patch<Asset>(`/assets/${id}/unassign`)
  return data
}