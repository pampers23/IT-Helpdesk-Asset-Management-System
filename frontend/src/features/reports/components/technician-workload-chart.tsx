import { UserRound, Users } from 'lucide-react'
import type { MaintenanceTechnicianStatistics } from '@/lib/types/type'
import { ChartCard, EmptyChart } from './chart-card'
import { getInitials } from './chart-utils'

export const TechnicianWorkloadChart = ({
  data,
}: {
  data: MaintenanceTechnicianStatistics[]
}) => {
  const rows = [...data].sort((a, b) => b.totalMaintenance - a.totalMaintenance)
  const total = rows.reduce((sum, row) => sum + row.totalMaintenance, 0)
  const max = Math.max(...rows.map((row) => row.totalMaintenance), 1)

  return (
    <ChartCard
      icon={Users}
      title="Technician workload"
      description="Maintenance records assigned to each technician."
      total={total}
      totalLabel="records"
    >
      {rows.length === 0 ? (
        <EmptyChart />
      ) : (
        <ul className="space-y-4">
          {rows.map((row) => {
            const unassigned = row.technicianId === null
            return (
              <li
                key={row.technicianId ?? 'unassigned'}
                className="flex items-center gap-3"
              >
                {unassigned ? (
                  <div className="flex size-9 shrink-0 items-center justify-center rounded-full bg-amber-500/10 text-amber-600 ring-1 ring-amber-600/20 ring-inset dark:text-amber-300">
                    <UserRound className="size-4" />
                  </div>
                ) : (
                  <div className="from-primary/25 to-primary/5 text-primary ring-primary/20 flex size-9 shrink-0 items-center justify-center rounded-full bg-linear-to-br text-xs font-semibold ring-1 ring-inset">
                    {getInitials(row.technicianName)}
                  </div>
                )}

                <div className="min-w-0 flex-1 space-y-1.5">
                  <div className="flex items-center justify-between gap-3 text-sm">
                    <span className="truncate font-medium">
                      {unassigned ? 'Unassigned' : row.technicianName}
                    </span>
                    <span className="shrink-0 font-semibold">
                      {row.totalMaintenance}
                    </span>
                  </div>
                  <div className="bg-muted h-2 overflow-hidden rounded-full">
                    <div
                      className="h-full rounded-full transition-all duration-500"
                      style={{
                        width: `${(row.totalMaintenance / max) * 100}%`,
                        backgroundColor: unassigned
                          ? '#f59e0b'
                          : 'var(--chart-3)',
                      }}
                    />
                  </div>
                </div>
              </li>
            )
          })}
        </ul>
      )}
    </ChartCard>
  )
}