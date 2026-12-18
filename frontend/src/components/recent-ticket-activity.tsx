import { ArrowRight, CircleDot, Ticket, UserCheck } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { cn } from '@/lib/utils'

interface Activity {
  id: number
  action: string
  previousStatus: string | null
  newStatus: string | null
  createdAt: string
  performedBy: {
    firstName: string
    lastName: string
  }
  ticket: {
    id: number
    title: string
  }
}

interface RecentTicketActivityProps {
  data: Activity[]
}

const actionConfig: Record<
  string,
  { label: string; icon: LucideIcon; className: string }
> = {
  CREATED: {
    label: 'created a ticket',
    icon: Ticket,
    className: 'bg-blue-50 text-blue-600 dark:bg-blue-950 dark:text-blue-400',
  },
  ASSIGNED: {
    label: 'updated the assignment on',
    icon: UserCheck,
    className:
      'bg-violet-50 text-violet-600 dark:bg-violet-950 dark:text-violet-400',
  },
  STATUS_CHANGED: {
    label: 'changed the status of',
    icon: CircleDot,
    className:
      'bg-amber-50 text-amber-600 dark:bg-amber-950 dark:text-amber-400',
  },
}

const statusStyles: Record<string, string> = {
  OPEN: 'bg-blue-50 text-blue-700 dark:bg-blue-950 dark:text-blue-300',
  IN_PROGRESS:
    'bg-amber-50 text-amber-700 dark:bg-amber-950 dark:text-amber-300',
  RESOLVED: 'bg-green-50 text-green-700 dark:bg-green-950 dark:text-green-300',
  CLOSED: 'bg-muted text-muted-foreground',
}

function formatStatus(status: string | null) {
  if (!status) return 'Unknown'
  return status
    .replaceAll('_', ' ')
    .toLowerCase()
    .replace(/^\w/, (c) => c.toUpperCase())
}

function StatusBadge({ status }: { status: string | null }) {
  return (
    <span
      className={cn(
        'rounded-full px-2 py-0.5 text-xs font-medium whitespace-nowrap',
        (status && statusStyles[status]) ?? 'bg-muted text-muted-foreground',
      )}
    >
      {formatStatus(status)}
    </span>
  )
}

function timeAgo(dateString: string) {
  const seconds = Math.floor(
    (Date.now() - new Date(dateString).getTime()) / 1000,
  )
  const units: [number, Intl.RelativeTimeFormatUnit][] = [
    [60 * 60 * 24 * 30, 'month'],
    [60 * 60 * 24 * 7, 'week'],
    [60 * 60 * 24, 'day'],
    [60 * 60, 'hour'],
    [60, 'minute'],
  ]
  const rtf = new Intl.RelativeTimeFormat('en', { numeric: 'auto' })

  for (const [size, unit] of units) {
    if (seconds >= size) return rtf.format(-Math.floor(seconds / size), unit)
  }
  return 'just now'
}

export const RecentTicketActivity = ({ data }: RecentTicketActivityProps) => {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Recent Ticket Activity</CardTitle>
        <CardDescription>Latest activity across your tickets</CardDescription>
      </CardHeader>

      <CardContent>
        {data.length === 0 ? (
          <p className="text-muted-foreground text-sm">
            No recent ticket activity.
          </p>
        ) : (
          <ul className="divide-y">
            {data.map((activity) => {
              const config = actionConfig[activity.action] ?? {
                label: activity.action.replaceAll('_', ' ').toLowerCase(),
                icon: CircleDot,
                className: 'bg-muted text-muted-foreground',
              }
              const Icon = config.icon
              const fullName = `${activity.performedBy.firstName} ${activity.performedBy.lastName}`

              return (
                <li
                  key={activity.id}
                  className="flex items-center gap-3 py-3 first:pt-0 last:pb-0"
                >
                  <div
                    className={cn(
                      'flex size-8 shrink-0 items-center justify-center rounded-full',
                      config.className,
                    )}
                  >
                    <Icon className="size-4" />
                  </div>

                  <div className="grid min-w-0 flex-1 gap-1 md:grid-cols-2 md:items-center md:gap-4">
                    <p className="truncate text-sm">
                      <span className="font-medium">{fullName}</span>{' '}
                      <span className="text-muted-foreground">
                        {config.label}
                      </span>
                    </p>

                    <p className="bg-muted/50 truncate rounded-md px-3 py-1 text-sm">
                      <span className="text-muted-foreground">
                        #{activity.ticket.id}
                      </span>{' '}
                      {activity.ticket.title}
                    </p>
                  </div>

                  {activity.action === 'STATUS_CHANGED' && (
                    <div className="hidden shrink-0 items-center gap-2 lg:flex">
                      <StatusBadge status={activity.previousStatus} />
                      <ArrowRight className="text-muted-foreground size-3.5" />
                      <StatusBadge status={activity.newStatus} />
                    </div>
                  )}

                  <time
                    dateTime={activity.createdAt}
                    title={new Date(activity.createdAt).toLocaleString()}
                    className="text-muted-foreground w-20 shrink-0 text-right text-xs"
                  >
                    {timeAgo(activity.createdAt)}
                  </time>
                </li>
              )
            })}
          </ul>
        )}
      </CardContent>
    </Card>
  )
}