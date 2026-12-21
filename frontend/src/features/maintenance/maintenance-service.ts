
import { api } from '@/lib/api'
import type { MaintenanceRecord, MaintenanceHistory } from '@/lib/types/type'

export const getMaintenanceRecords = async (): Promise<MaintenanceRecord[]> => {
  const { data } = await api.get<MaintenanceRecord[]>('/maintenance')
  return data
}

export interface CreateMaintenancePayload {
  assetId: number
  type: 'INSPECTION' | 'REPAIR'
  description: string
  scheduledAt?: string
}

export const createMaintenanceRecord = async (
  payload: CreateMaintenancePayload,
): Promise<MaintenanceRecord> => {
  const { data } = await api.post<MaintenanceRecord>(
    '/maintenance',
    payload,
  )

  return data
}

export interface UpdateMaintenanceStatusPayload {
  status: 'IN_PROGRESS' | 'COMPLETED' | 'CANCELLED'
  resolutionNotes?: string
}

export const updateMaintenanceStatus = async (
  id: number,
  payload: UpdateMaintenanceStatusPayload,
): Promise<MaintenanceRecord> => {
  const { data } = await api.patch<MaintenanceRecord>(
    `/maintenance/${id}/status`,
    payload,
  )

  return data
}

export interface AssignMaintenancePayload {
  assignedToId: number
}

export const assignMaintenanceRecord = async (
  id: number,
  payload: AssignMaintenancePayload,
): Promise<MaintenanceRecord> => {
  const { data } = await api.patch<MaintenanceRecord>(
    `/maintenance/${id}/assign`,
    payload,
  )

  return data
}

export const getMaintenanceRecord = async (
  id: number,
): Promise<MaintenanceRecord> => {
  const { data } = await api.get<MaintenanceRecord>(`/maintenance/${id}`)
  return data
}

export const getMaintenanceHistory = async (
  id: number,
): Promise<MaintenanceHistory[]> => {
  const { data } = await api.get<MaintenanceHistory[]>(
    `/maintenance/${id}/history`,
  )

  return data
}