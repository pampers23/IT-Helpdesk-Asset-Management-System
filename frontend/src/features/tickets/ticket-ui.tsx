import { Badge } from '@/components/ui/badge'
import { cn } from '@/lib/utils'

export type Style = { badge: string; dot: string }

const tone = {
  gray: { badge: 'bg-muted text-muted-foreground', dot: 'bg-gray-400' },
  blue: { badge: 'bg-blue-50 text-blue-700 dark:bg-blue-950 dark:text-blue-300', dot: 'bg-blue-500' },
  amber: { badge: 'bg-amber-50 text-amber-700 dark:bg-amber-950 dark:text-amber-300', dot: 'bg-amber-500' },
  green: { badge: 'bg-green-50 text-green-700 dark:bg-green-950 dark:text-green-300', dot: 'bg-green-500' },
  orange: { badge: 'bg-orange-50 text-orange-700 dark:bg-orange-950 dark:text-orange-300', dot: 'bg-orange-500' },
  red: { badge: 'bg-red-50 text-red-700 dark:bg-red-950 dark:text-red-300', dot: 'bg-red-500' },
} satisfies Record<string, Style>

export const statusStyles: Record<string, Style> = {
  OPEN: tone.blue,
  IN_PROGRESS: tone.amber,
  RESOLVED: tone.green,
  CLOSED: tone.gray,
}

export const priorityStyles: Record<string, Style> = {
  LOW: tone.gray,
  MEDIUM: tone.blue,
  HIGH: tone.orange,
  CRITICAL: tone.red,
}

export function formatLabel(value: string) {
  return value
    .replaceAll('_', ' ')
    .toLowerCase()
    .replace(/^\w/, (c) => c.toUpperCase())
}

export function formatDate(value: string | Date) {
  return new Date(value).toLocaleDateString(undefined, {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  })
}

export function StyledBadge({
  value,
  styles,
}: {
  value: string
  styles: Record<string, Style>
}) {
  const style = styles[value] ?? tone.gray
  return (
    <Badge
      variant="secondary"
      className={cn('gap-1.5 rounded-full border-0 font-medium', style.badge)}
    >
      <span className={cn('size-1.5 rounded-full', style.dot)} />
      {formatLabel(value)}
    </Badge>
  )
}