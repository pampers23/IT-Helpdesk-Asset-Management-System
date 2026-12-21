import type { LucideIcon } from 'lucide-react'
import { cn } from '@/lib/utils'

export function ChartCard({
  icon: Icon,
  title,
  description,
  total,
  totalLabel,
  className,
  children,
}: {
  icon: LucideIcon
  title: string
  description: string
  total?: number
  totalLabel?: string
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
        {total !== undefined && (
          <span className="bg-muted text-muted-foreground shrink-0 rounded-full px-2.5 py-0.5 text-xs font-medium">
            {total} {totalLabel}
          </span>
        )}
      </div>
      <div className="flex-1 p-6">{children}</div>
    </section>
  )
}

export function EmptyChart({ text = 'No data available yet.' }: { text?: string }) {
  return (
    <div className="text-muted-foreground flex h-48 items-center justify-center text-sm">
      {text}
    </div>
  )
}