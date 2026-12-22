import type { ReactNode } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import {
  ArrowLeft, ArrowRight, Calendar, ChevronRight, CircleDot, Clock, Package,
  Tag, Ticket, TriangleAlert, UserCheck, UserRound,
} from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useTicket, useTicketHistory } from '@/features/tickets/use-tickets'
import { formatDate, formatLabel, priorityStyles, statusStyles, StyledBadge } from '@/features/tickets/ticket-ui'
import { cn } from '@/lib/utils'

const actionConfig: Record<string, { label: string; icon: LucideIcon; className: string }> = {
  CREATED: {
    label: 'Ticket created',
    icon: Ticket,
    className: 'bg-blue-50 text-blue-600 dark:bg-blue-950 dark:text-blue-400',
  },
  ASSIGNED: {
    label: 'Ticket assigned',
    icon: UserCheck,
    className: 'bg-violet-50 text-violet-600 dark:bg-violet-950 dark:text-violet-400',
  },
  STATUS_CHANGED: {
    label: 'Status changed',
    icon: CircleDot,
    className: 'bg-amber-50 text-amber-600 dark:bg-amber-950 dark:text-amber-400',
  },
}

function Meta({ icon: Icon, label, children }: { icon: LucideIcon; label: string; children: ReactNode }) {
  return (
    <div className="flex min-w-0 items-start gap-3 px-4 py-3">
      <Icon className="text-muted-foreground mt-0.5 size-4 shrink-0" />
      <div className="min-w-0">
        <dt className="text-muted-foreground text-xs">{label}</dt>
        <dd className="mt-0.5 text-sm font-medium wrap-break-word">{children}</dd>
      </div>
    </div>
  )
}

export function TicketDetails() {
  const { id } = useParams()
  const navigate = useNavigate()
  const ticketId = Number(id)

  const { data: ticket, isLoading, isError } = useTicket(ticketId)
  const {
    data: history,
    isLoading: isHistoryLoading,
    isError: isHistoryError,
  } = useTicketHistory(ticketId)

  if (isLoading) {
    return (
      <div className="space-y-6">
        <div className="bg-muted h-16 animate-pulse rounded-xl" />
        <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_18rem]">
          <div className="bg-muted h-72 animate-pulse rounded-xl" />
          <div className="bg-muted h-72 animate-pulse rounded-xl" />
        </div>
      </div>
    )
  }

  if (isError || !ticket) {
    return (
      <div className="mx-auto flex max-w-md flex-col items-center gap-4 py-16 text-center">
        <div className="bg-destructive/10 text-destructive flex size-12 items-center justify-center rounded-full">
          <TriangleAlert className="size-6" />
        </div>
        <div className="space-y-1">
          <h1 className="text-lg font-semibold">Ticket unavailable</h1>
          <p className="text-muted-foreground text-sm">
            The ticket may not exist or you may not have permission to view it.
          </p>
        </div>
        <Button variant="outline" onClick={() => navigate('/tickets')}>
          <ArrowLeft className="size-4" />
          Back to tickets
        </Button>
      </div>
    )
  }

  const fullName = (person: { firstName: string; lastName: string }) =>
    `${person.firstName} ${person.lastName}`

  return (
    <div className="space-y-6">
      <nav aria-label="Breadcrumb" className="text-muted-foreground flex items-center gap-1 text-sm">
        <button onClick={() => navigate('/tickets')} className="hover:text-foreground transition-colors">
          Tickets
        </button>
        <ChevronRight className="size-3.5" />
        <span className="text-foreground font-medium">#{ticket.id}</span>
      </nav>

      <header className="space-y-3">
        <h1 className="text-2xl font-semibold tracking-tight wrap-break-word">{ticket.title}</h1>
        <div className="flex flex-wrap gap-2">
          <StyledBadge value={ticket.status} styles={statusStyles} />
          <StyledBadge value={ticket.priority} styles={priorityStyles} />
        </div>
      </header>

      <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_18rem]">
        <div className="min-w-0 space-y-6">
          <section className="bg-card space-y-3 rounded-xl border p-6">
            <h2 className="text-sm font-semibold">Description</h2>
            <p className="max-w-3xl text-sm leading-7 wrap-break-word whitespace-pre-wrap">
              {ticket.description}
            </p>
          </section>

          <section className="bg-card space-y-5 rounded-xl border p-6">
            <h2 className="text-sm font-semibold">Activity</h2>

            {isHistoryLoading ? (
              <div className="space-y-3">
                {Array.from({ length: 3 }).map((_, i) => (
                  <div key={i} className="bg-muted h-12 animate-pulse rounded-lg" />
                ))}
              </div>
            ) : isHistoryError ? (
              <p className="text-destructive text-sm">Unable to load ticket history.</p>
            ) : !history || history.length === 0 ? (
              <p className="text-muted-foreground text-sm">No activity recorded yet.</p>
            ) : (
              <ol>
                {history.map((item, index) => {
                  const config = actionConfig[item.action] ?? {
                    label: formatLabel(item.action),
                    icon: CircleDot,
                    className: 'bg-muted text-muted-foreground',
                  }
                  const Icon = config.icon

                  return (
                    <li key={item.id} className="relative flex gap-4 pb-6 last:pb-0">
                      {index < history.length - 1 && (
                        <span aria-hidden className="bg-border absolute top-9 left-4.25 h-[calc(100%-2.25rem)] w-px" />
                      )}
                      <div className={cn('flex size-9 shrink-0 items-center justify-center rounded-full', config.className)}>
                        <Icon className="size-4" />
                      </div>
                      <div className="min-w-0 flex-1 space-y-1.5 pt-1">
                        <div className="flex flex-wrap items-baseline justify-between gap-x-4">
                          <p className="text-sm font-medium">{config.label}</p>
                          <time dateTime={item.createdAt} className="text-muted-foreground text-xs">
                            {new Date(item.createdAt).toLocaleString()}
                          </time>
                        </div>

                        {item.action === 'ASSIGNED' && (
                          <p className="flex flex-wrap items-center gap-2 text-sm">
                            <span className="text-muted-foreground">
                              {item.previousAssignedToId ? `Technician #${item.previousAssignedToId}` : 'Unassigned'}
                            </span>
                            <ArrowRight className="text-muted-foreground size-3.5" />
                            <span>
                              {item.newAssignedToId ? `Technician #${item.newAssignedToId}` : 'Unassigned'}
                            </span>
                          </p>
                        )}

                        {item.action === 'STATUS_CHANGED' && (
                          <div className="flex items-center gap-2">
                            {item.previousStatus && <StyledBadge value={item.previousStatus} styles={statusStyles} />}
                            <ArrowRight className="text-muted-foreground size-3.5" />
                            {item.newStatus && <StyledBadge value={item.newStatus} styles={statusStyles} />}
                          </div>
                        )}

                        <p className="text-muted-foreground text-xs">By {fullName(item.performedBy)}</p>
                      </div>
                    </li>
                  )
                })}
              </ol>
            )}
          </section>
        </div>

        <dl className="bg-card order-first divide-y rounded-xl border lg:order-last">
          <Meta icon={UserRound} label="Requester">{fullName(ticket.createdBy)}</Meta>
          <Meta icon={UserCheck} label="Assigned to">
            {ticket.assignedTo ? fullName(ticket.assignedTo) : 'Unassigned'}
          </Meta>
          <Meta icon={Tag} label="Category">{formatLabel(ticket.category)}</Meta>
          <Meta icon={Package} label="Asset">
            {ticket.asset ? `${ticket.asset.name} (${ticket.asset.assetTag})` : 'None'}
          </Meta>
          <Meta icon={Calendar} label="Created">{formatDate(ticket.createdAt)}</Meta>
          <Meta icon={Clock} label="Updated">{formatDate(ticket.updatedAt)}</Meta>
        </dl>
      </div>
    </div>
  )
}