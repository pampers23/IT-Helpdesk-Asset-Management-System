import { useQuery } from '@tanstack/react-query'
import { getDashboardSummary } from './dashboard-service'

export const useDashboard = () => {
  return useQuery({
    queryKey: ['dashboard', 'summary'],
    queryFn: getDashboardSummary,
  })
}
