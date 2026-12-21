import type { useMaintenance } from '../use-maintenance'

export type MaintenanceRecord = NonNullable<
  ReturnType<typeof useMaintenance>['data']
>[number]