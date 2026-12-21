
import { api } from '@/lib/api'
import type {
  TicketStatistics,
  AssetStatistics,
  MaintenanceStatistics,
} from '@/lib/types/type'

export const getTicketStatistics = async (): Promise<TicketStatistics> => {
  const { data } = await api.get<TicketStatistics>('/reports/tickets')
  return data
}

export const getAssetStatistics = async (): Promise<AssetStatistics> => {
  const { data } = await api.get<AssetStatistics>('/reports/assets')
  return data
}

export const getMaintenanceStatistics = async (): Promise<MaintenanceStatistics> => {
  const { data } = await api.get<MaintenanceStatistics>('/reports/maintenance')
  return data
}
