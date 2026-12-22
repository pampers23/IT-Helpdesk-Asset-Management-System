import { Activity, ArrowRight, CircleDot, Ticket, UserCheck } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { cn } from '@/lib/utils'
import { ChartPanel, formatLabel, statusColors } from './chart-shell'

interface TicketActivity {
  id: number
  action: string
  previousStatus: string | null
  newStatus: string | null
  createdAt: string
  performedBy: { firstName: string; lastName: string }
  ticket: { id: number; title: string }
}

const actionConfig: Record<string, { label: string; icon: LucideIcon; tile: string }> = {
  CREATED: {
    label: 'created a ticket',
    icon: Ticket,
    tile: 'bg-sky-500/10 text-sky-600 ring-sky-600/20 dark:text-sky-300',
  },
  ASSIGNED: {
    label: 'updated the assignment on',
    icon: UserCheck,
    tile: 'bg-violet-500/10 text-violet-600 ring-violet-600/20 dark:text-violet-300',
  },
  STATUS_CHANGED: {
    label: 'changed the status of',
    icon: CircleDot,
    tile: 'bg-amber-500/10 text-amber-600 ring-amber-600/20 dark:text-amber-300',
  },
}

function timeAgo(dateString: string) {
  const seconds = Math.floor((Date.now() - new Date(dateString).getTime()) / 1000)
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

function StatusPill({ status }: { status: string | null }) {
  const color = (status && statusColors[status]) || 'var(--color-zinc-400)'
  return (
    <span className="bg-muted/60 ring-border inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-medium whitespace-nowrap ring-1 ring-inset">
      <span className="size-1.5 rounded-full" style={{ backgroundColor: color }} />
      {status ? formatLabel(status) : 'Unknown'}
    </span>
  )
}

export const RecentTicketActivity = ({ data }: { data: TicketActivity[] }) => {
  return (
    <ChartPanel
      icon={Activity}
      title="Recent ticket activity"
      description="Latest activity across your tickets."
      badge={data.length > 0 ? `${data.length} latest` : undefined}
    >
      {data.length === 0 ? (
        <div className="text-muted-foreground flex h-32 items-center justify-center text-sm">
          No recent ticket activity.
        </div>
      ) : (
        <ul className="space-y-2">
          {data.map((activity) => {
            const config = actionConfig[activity.action] ?? {
              label: formatLabel(activity.action).toLowerCase(),
              icon: CircleDot,
              tile: 'bg-muted text-muted-foreground ring-border',
            }
            const Icon = config.icon
            const { firstName, lastName } = activity.performedBy
            const initials = `${firstName[0] ?? ''}${lastName[0] ?? ''}`.toUpperCase()

            return (
              <li
                key={activity.id}
                className="hover:bg-muted/40 flex items-center gap-3 rounded-xl border p-3 transition-colors"
              >
                <div
                  className={cn(
                    'flex size-10 shrink-0 items-center justify-center rounded-xl ring-1 ring-inset',
                    config.tile,
                  )}
                >
                  <Icon className="size-4" />
                </div>

                <div className="grid min-w-0 flex-1 gap-1.5 md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] md:items-center md:gap-6">
                  <div className="flex min-w-0 items-center gap-2">
                    <div className="from-primary/25 to-primary/5 text-primary ring-primary/20 flex size-6 shrink-0 items-center justify-center rounded-full bg-linear-to-br text-[10px] font-semibold ring-1 ring-inset">
                      {initials}
                    </div>
                    <p className="truncate text-sm">
                      <span className="font-medium">
                        {firstName} {lastName}
                      </span>{' '}
                      <span className="text-muted-foreground">{config.label}</span>
                    </p>
                  </div>

                  <p className="bg-muted/50 truncate rounded-lg px-3 py-1.5 text-sm">
                    <span className="text-muted-foreground font-mono text-xs">
                      #{activity.ticket.id}
                    </span>{' '}
                    {activity.ticket.title}
                  </p>
                </div>

                {activity.action === 'STATUS_CHANGED' && (
                  <div className="hidden shrink-0 items-center gap-2 xl:flex">
                    <StatusPill status={activity.previousStatus} />
                    <ArrowRight className="text-muted-foreground size-3.5" />
                    <StatusPill status={activity.newStatus} />
                  </div>
                )}

                <time
                  dateTime={activity.createdAt}
                  title={new Date(activity.createdAt).toLocaleString()}
                  className="text-muted-foreground w-24 shrink-0 text-right text-xs"
                >
                  {timeAgo(activity.createdAt)}
                </time>
              </li>
            )
          })}
        </ul>
      )}
    </ChartPanel>
  )
}