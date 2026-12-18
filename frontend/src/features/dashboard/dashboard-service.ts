import { api } from '@/lib/api'
import type { DashboardSummary } from '@/lib/types/type'

export const getDashboardSummary = async (): Promise<DashboardSummary> => {
  const { data } = await api.get<DashboardSummary>('/dashboard/summary')

  return data
}
