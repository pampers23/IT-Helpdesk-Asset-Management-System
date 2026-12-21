import { cn } from '@/lib/utils'
import { toPercent } from './chart-utils'

export type BreakdownItem = {
  label: string
  value: number
  color: string
}

export function BreakdownBars({
  items,
  columns = 1,
}: {
  items: BreakdownItem[]
  columns?: 1 | 2
}) {
  const total = items.reduce((sum, item) => sum + item.value, 0)

  return (
    <ul
      className={cn(
        'grid gap-x-10 gap-y-5',
        columns === 2 && 'md:grid-cols-2',
      )}
    >
      {items.map((item) => {
        const percent = toPercent(item.value, total)
        return (
          <li key={item.label} className="space-y-2">
            <div className="flex items-center justify-between gap-3 text-sm">
              <span className="flex min-w-0 items-center gap-2">
                <span
                  className="size-2.5 shrink-0 rounded-full"
                  style={{ backgroundColor: item.color }}
                />
                <span className="truncate font-medium">{item.label}</span>
              </span>
              <span className="shrink-0">
                <span className="font-semibold">{item.value}</span>
                <span className="text-muted-foreground ml-1.5 text-xs">
                  {percent}%
                </span>
              </span>
            </div>
            <div className="bg-muted h-2 overflow-hidden rounded-full">
              <div
                className="h-full rounded-full transition-all duration-500"
                style={{ width: `${percent}%`, backgroundColor: item.color }}
              />
            </div>
          </li>
        )
      })}
    </ul>
  )
}