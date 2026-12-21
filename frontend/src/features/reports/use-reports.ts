
import { useQuery } from '@tanstack/react-query'
import {
  getTicketStatistics,
  getAssetStatistics,
  getMaintenanceStatistics,
} from '@/features/reports/report-service/report-service'

export const useTicketStatistics = () => {
  return useQuery({
    queryKey: ['reports', 'tickets'],
    queryFn: getTicketStatistics,
  })
}

export const useAssetStatistics = () => {
  return useQuery({
    queryKey: ['reports', 'assets'],
    queryFn: getAssetStatistics,
  })
}

export const useMaintenanceStatistics = () => {
  return useQuery({
    queryKey: ['reports', 'maintenance'],
    queryFn: getMaintenanceStatistics,
  })
}
