import type { LucideIcon } from 'lucide-react'
import { cn } from '@/lib/utils'

// Tailwind v4 exposes its palette as CSS variables, so these also work in SVG fills.
export const statusColors: Record<string, string> = {
  OPEN: 'var(--color-sky-500)',
  IN_PROGRESS: 'var(--color-amber-500)',
  RESOLVED: 'var(--color-emerald-500)',
  CLOSED: 'var(--color-zinc-400)',
  COMPLETED: 'var(--color-emerald-500)',
  CANCELLED: 'var(--color-zinc-400)',
  AVAILABLE: 'var(--color-emerald-500)',
  ASSIGNED: 'var(--color-sky-500)',
  MAINTENANCE: 'var(--color-amber-500)',
  RETIRED: 'var(--color-zinc-400)',
  LOW: 'var(--color-zinc-400)',
  MEDIUM: 'var(--color-sky-500)',
  HIGH: 'var(--color-orange-500)',
  CRITICAL: 'var(--color-red-500)',
}

export const fallbackColors = [
  'var(--chart-1)',
  'var(--chart-2)',
  'var(--chart-3)',
  'var(--chart-4)',
  'var(--chart-5)',
]

export const ticketStatusOrder = ['OPEN', 'IN_PROGRESS', 'RESOLVED', 'CLOSED']
export const ticketPriorityOrder = ['LOW', 'MEDIUM', 'HIGH', 'CRITICAL']
export const assetStatusOrder = ['AVAILABLE', 'ASSIGNED', 'MAINTENANCE', 'RETIRED']
export const maintenanceStatusOrder = ['OPEN', 'IN_PROGRESS', 'COMPLETED', 'CANCELLED']

export function formatLabel(value: string) {
  return value
    .replaceAll('_', ' ')
    .toLowerCase()
    .replace(/^\w/, (c) => c.toUpperCase())
}

export function toPercent(value: number, total: number) {
  return total > 0 ? Math.round((value / total) * 100) : 0
}

export type Slice = { key: string; label: string; value: number; color: string }

// Keeps a fixed order and always includes every known key, even at 0.
export function toSlices(data: Record<string, number>, order: string[]): Slice[] {
  const keys = [...order, ...Object.keys(data).filter((k) => !order.includes(k))]
  return keys.map((key, index) => ({
    key,
    label: formatLabel(key),
    value: data[key] ?? 0,
    color: statusColors[key] ?? fallbackColors[index % fallbackColors.length],
  }))
}

export function ChartPanel({
  icon: Icon,
  title,
  description,
  badge,
  className,
  children,
}: {
  icon: LucideIcon
  title: string
  description: string
  badge?: string
  className?: string
  children: React.ReactNode
}) {
  return (
    <section
      className={cn(
        'bg-card flex flex-col overflow-hidden rounded-2xl border shadow-sm',
        className,
      )}
    >
      <div className="flex items-start gap-3 border-b px-6 py-4">
        <div className="bg-muted/70 text-muted-foreground ring-border flex size-9 shrink-0 items-center justify-center rounded-xl ring-1 ring-inset">
          <Icon className="size-4" />
        </div>
        <div className="min-w-0 flex-1">
          <h3 className="text-sm font-semibold">{title}</h3>
          <p className="text-muted-foreground text-xs">{description}</p>
        </div>
        {badge && (
          <span className="bg-muted text-muted-foreground shrink-0 rounded-full px-2.5 py-0.5 text-xs font-medium">
            {badge}
          </span>
        )}
      </div>
      <div className="flex-1 p-6">{children}</div>
    </section>
  )
}

export function EmptyChart({ text = 'No data available yet.' }: { text?: string }) {
  return (
    <div className="text-muted-foreground flex h-52 items-center justify-center text-sm">
      {text}
    </div>
  )
}

export function SegmentedBar({ slices }: { slices: Slice[] }) {
  const total = slices.reduce((sum, s) => sum + s.value, 0)
  return (
    <div className="bg-muted flex h-3 gap-0.5 overflow-hidden rounded-full">
      {slices
        .filter((s) => s.value > 0)
        .map((s) => (
          <div
            key={s.key}
            title={`${s.label}: ${s.value}`}
            className="h-full transition-all duration-500 first:rounded-l-full last:rounded-r-full"
            style={{ width: `${(s.value / total) * 100}%`, backgroundColor: s.color }}
          />
        ))}
    </div>
  )
}

export function LegendRows({ slices }: { slices: Slice[] }) {
  const total = slices.reduce((sum, s) => sum + s.value, 0)
  return (
    <ul className="divide-y">
      {slices.map((s) => (
        <li
          key={s.key}
          className="flex items-center justify-between gap-3 py-2.5 text-sm first:pt-0 last:pb-0"
        >
          <span className="flex min-w-0 items-center gap-2.5">
            <span
              className="size-2.5 shrink-0 rounded-full"
              style={{ backgroundColor: s.color }}
            />
            <span className="truncate">{s.label}</span>
          </span>
          <span className="shrink-0">
            <span className="font-semibold">{s.value}</span>
            <span className="text-muted-foreground ml-2 inline-block w-9 text-right text-xs">
              {toPercent(s.value, total)}%
            </span>
          </span>
        </li>
      ))}
    </ul>
  )
}