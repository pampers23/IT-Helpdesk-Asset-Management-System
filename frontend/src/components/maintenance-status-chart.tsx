import { Wrench } from 'lucide-react'
import {
  ChartPanel,
  EmptyChart,
  maintenanceStatusOrder,
  SegmentedBar,
  toPercent,
  toSlices,
} from './chart-shell'

export const MaintenanceStatusChart = ({ data }: { data: Record<string, number> }) => {
  const slices = toSlices(data, maintenanceStatusOrder)
  const total = slices.reduce((sum, s) => sum + s.value, 0)
  const completed = data.COMPLETED ?? 0
  const rate = toPercent(completed, total)

  return (
    <ChartPanel
      icon={Wrench}
      title="Maintenance status"
      description="Distribution of maintenance records by status."
      badge={`${total} records`}
    >
      {total === 0 ? (
        <EmptyChart />
      ) : (
        <div className="space-y-6">
          <div className="space-y-2">
            <div className="flex items-baseline justify-between">
              <p className="text-muted-foreground text-xs font-medium">Completion rate</p>
              <p className="text-2xl font-bold tracking-tight">{rate}%</p>
            </div>
            <SegmentedBar slices={slices} />
          </div>

          <div className="grid grid-cols-2 gap-3">
            {slices.map((s) => (
              <div
                key={s.key}
                className="bg-muted/30 flex items-center gap-3 rounded-xl border p-3"
              >
                <span
                  className="h-9 w-1 shrink-0 rounded-full"
                  style={{ backgroundColor: s.color }}
                />
                <div>
                  <p className="text-muted-foreground text-xs">{s.label}</p>
                  <p className="text-xl font-bold">{s.value}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </ChartPanel>
  )
}