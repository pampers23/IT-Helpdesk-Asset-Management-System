import { Badge } from '@/components/ui/badge'
import { cn } from '@/lib/utils'
import { formatLabel, getInitials } from './lib'

const roleStyles: Record<string, string> = {
  ADMIN:
    'bg-violet-500/10 text-violet-700 ring-violet-600/20 dark:text-violet-300 dark:ring-violet-400/25',
  IT_TECHNICIAN:
    'bg-sky-500/10 text-sky-700 ring-sky-600/20 dark:text-sky-300 dark:ring-sky-400/25',
  EMPLOYEE:
    'bg-zinc-500/10 text-zinc-600 ring-zinc-500/20 dark:text-zinc-400 dark:ring-zinc-400/20',
}

export function RoleBadge({ value }: { value: string }) {
  return (
    <Badge
      variant="secondary"
      className={cn(
        'rounded-full border-0 px-2.5 font-medium ring-1 ring-inset',
        roleStyles[value] ?? roleStyles.EMPLOYEE,
      )}
    >
      {formatLabel(value)}
    </Badge>
  )
}

export function ActiveBadge({ isActive }: { isActive: boolean }) {
  return (
    <Badge
      variant="secondary"
      className={cn(
        'gap-1.5 rounded-full border-0 px-2.5 font-medium ring-1 ring-inset',
        isActive
          ? 'bg-emerald-500/10 text-emerald-700 ring-emerald-600/20 dark:text-emerald-300 dark:ring-emerald-400/25'
          : 'bg-zinc-500/10 text-zinc-600 ring-zinc-500/20 dark:text-zinc-400 dark:ring-zinc-400/20',
      )}
    >
      <span
        className={cn(
          'size-1.5 rounded-full',
          isActive ? 'bg-emerald-500' : 'bg-zinc-400',
        )}
      />
      {isActive ? 'Active' : 'Inactive'}
    </Badge>
  )
}

export function UserAvatar({
  firstName,
  lastName,
  muted,
  className,
}: {
  firstName: string
  lastName: string
  muted?: boolean
  className?: string
}) {
  return (
    <div
      className={cn(
        'flex size-10 shrink-0 items-center justify-center rounded-full text-xs font-semibold ring-1 ring-inset',
        muted
          ? 'bg-muted text-muted-foreground ring-border'
          : 'from-primary/25 to-primary/5 text-primary ring-primary/20 bg-linear-to-br',
        className,
      )}
    >
      {getInitials(firstName, lastName)}
    </div>
  )
}