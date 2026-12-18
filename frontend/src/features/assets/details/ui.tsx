import type { LucideIcon } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { cn } from '@/lib/utils'
import { formatLabel, getInitials } from './lib'
import { fallbackStatusStyle, statusStyles } from './styles'

export function StatusBadge({ value }: { value: string }) {
  const style = statusStyles[value] ?? fallbackStatusStyle
  return (
    <Badge
      variant="secondary"
      className={cn(
        'gap-1.5 rounded-full border-0 px-2.5 font-medium ring-1 ring-inset',
        style.badge,
      )}
    >
      <span className={cn('size-1.5 rounded-full', style.dot)} />
      {formatLabel(value)}
    </Badge>
  )
}

export function Avatar({
  firstName,
  lastName,
  className,
}: {
  firstName: string
  lastName: string
  className?: string
}) {
  return (
    <div
      className={cn(
        'from-primary/25 to-primary/5 text-primary ring-primary/20 flex size-9 shrink-0 items-center justify-center rounded-full bg-linear-to-br text-xs font-semibold ring-1 ring-inset',
        className,
      )}
    >
      {getInitials(firstName, lastName)}
    </div>
  )
}

export function IconTile({
  icon: Icon,
  className,
}: {
  icon: LucideIcon
  className?: string
}) {
  return (
    <div
      className={cn(
        'bg-muted/70 text-muted-foreground ring-border flex size-10 shrink-0 items-center justify-center rounded-xl ring-1 ring-inset',
        className,
      )}
    >
      <Icon className="size-4" />
    </div>
  )
}

export function Caption({ children }: { children: React.ReactNode }) {
  return (
    <p className="text-muted-foreground text-[11px] font-medium tracking-wider uppercase">
      {children}
    </p>
  )
}

export function SectionCard({
  icon,
  title,
  description,
  action,
  children,
}: {
  icon: LucideIcon
  title: string
  description?: string
  action?: React.ReactNode
  children: React.ReactNode
}) {
  return (
    <section className="bg-card overflow-hidden rounded-2xl border shadow-sm">
      <div className="flex items-center gap-3 border-b px-6 py-4">
        <IconTile icon={icon} className="size-9" />
        <div className="min-w-0 flex-1">
          <h2 className="text-sm font-semibold">{title}</h2>
          {description && (
            <p className="text-muted-foreground text-xs">{description}</p>
          )}
        </div>
        {action}
      </div>
      <div className="p-6">{children}</div>
    </section>
  )
}