import { ClipboardList } from 'lucide-react'
import { cn } from '@/lib/utils'
import { statuses, statusStyles } from './constants'
import { formatLabel } from './lib'
import type { MaintenanceRecord } from './types'

export function MaintenanceStats({
  records,
  activeStatus,
  onSelect,
}: {
  records: MaintenanceRecord[]
  activeStatus: string
  onSelect: (status: string) => void
}) {
  return (
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-5">
      <div className="bg-card flex items-center gap-3 rounded-2xl border p-4 shadow-sm">
        <div className="bg-primary/10 text-primary flex size-10 items-center justify-center rounded-xl">
          <ClipboardList className="size-5" />
        </div>
        <div>
          <p className="text-muted-foreground text-xs">Total records</p>
          <p className="text-2xl font-bold">{records.length}</p>
        </div>
      </div>

      {statuses.map((s) => {
        const style = statusStyles[s]
        return (
          <button
            key={s}
            type="button"
            onClick={() => onSelect(activeStatus === s ? 'ALL' : s)}
            className={cn(
              'bg-card hover:bg-muted/40 flex items-center gap-3 rounded-2xl border p-4 text-left shadow-sm transition-colors',
              activeStatus === s && 'ring-ring/50 border-ring ring-[3px]',
            )}
          >
            <div
              className={cn(
                'flex size-10 items-center justify-center rounded-xl ring-1 ring-inset',
                style.badge,
              )}
            >
              <span className={cn('size-2.5 rounded-full', style.dot)} />
            </div>
            <div>
              <p className="text-muted-foreground text-xs">{formatLabel(s)}</p>
              <p className="text-2xl font-bold">
                {records.filter((record) => record.status === s).length}
              </p>
            </div>
          </button>
        )
      })}
    </div>
  )
}