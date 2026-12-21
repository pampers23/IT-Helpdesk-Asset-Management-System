import { Search, Wrench } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { cn } from '@/lib/utils'
import { statusStyles } from './constants'
import { formatLabel, getInitials } from './lib'

export function StatusBadge({ value }: { value: string }) {
  const style = statusStyles[value] ?? statusStyles.CANCELLED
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

export function TypeBadge({ value }: { value: string }) {
  const Icon = value === 'REPAIR' ? Wrench : Search
  return (
    <span className="text-muted-foreground inline-flex items-center gap-1.5 text-sm">
      <Icon className="size-3.5" />
      {formatLabel(value)}
    </span>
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
        'from-primary/25 to-primary/5 text-primary ring-primary/20 flex size-8 shrink-0 items-center justify-center rounded-full bg-linear-to-br text-xs font-semibold ring-1 ring-inset',
        className,
      )}
    >
      {getInitials(firstName, lastName)}
    </div>
  )
}