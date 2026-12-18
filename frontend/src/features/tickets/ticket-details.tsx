import { useNavigate, useParams } from 'react-router-dom'
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  ChevronRight,
  CircleDot,
  Clock,
  FileText,
  History,
  Package,
  Tag,
  Ticket,
  TriangleAlert,
  UserCheck,
  UserRound,
} from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { useTicket, useTicketHistory } from '@/features/tickets/use-tickets'
import { cn } from '@/lib/utils'

type Style = { badge: string; dot: string }

const statusStyles: Record<string, Style> = {
  OPEN: { badge: 'bg-blue-50 text-blue-700 dark:bg-blue-950 dark:text-blue-300', dot: 'bg-blue-500' },
  IN_PROGRESS: { badge: 'bg-amber-50 text-amber-700 dark:bg-amber-950 dark:text-amber-300', dot: 'bg-amber-500' },
  RESOLVED: { badge: 'bg-green-50 text-green-700 dark:bg-green-950 dark:text-green-300', dot: 'bg-green-500' },
  CLOSED: { badge: 'bg-muted text-muted-foreground', dot: 'bg-gray-400' },
}

const priorityStyles: Record<string, Style> = {
  LOW: { badge: 'bg-muted text-muted-foreground', dot: 'bg-gray-400' },
  MEDIUM: { badge: 'bg-blue-50 text-blue-700 dark:bg-blue-950 dark:text-blue-300', dot: 'bg-blue-500' },
  HIGH: { badge: 'bg-orange-50 text-orange-700 dark:bg-orange-950 dark:text-orange-300', dot: 'bg-orange-500' },
  CRITICAL: { badge: 'bg-red-50 text-red-700 dark:bg-red-950 dark:text-red-300', dot: 'bg-red-500' },
}

const actionConfig: Record<
  string,
  { label: string; icon: LucideIcon; className: string }
> = {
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

function formatLabel(value: string) {
  return value
    .replaceAll('_', ' ')
    .toLowerCase()
    .replace(/^\w/, (c) => c.toUpperCase())
}

function getInitials(firstName: string, lastName: string) {
  return `${firstName[0] ?? ''}${lastName[0] ?? ''}`.toUpperCase()
}

function StyledBadge({ value, styles }: { value: string; styles: Record<string, Style> }) {
  const style = styles[value] ?? { badge: 'bg-muted', dot: 'bg-gray-400' }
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

function Meta({
  icon: Icon,
  label,
  children,
}: {
  icon: LucideIcon
  label: string
  children: React.ReactNode
}) {
  return (
    <div className="flex min-w-0 items-center gap-3 px-5 py-4">
      <div className="bg-muted text-muted-foreground flex size-9 shrink-0 items-center justify-center rounded-lg">
        <Icon className="size-4" />
      </div>
      <div className="min-w-0">
        <dt className="text-muted-foreground text-xs">{label}</dt>
        <dd className="mt-0.5 truncate text-sm font-medium">{children}</dd>
      </div>
    </div>
  )
}

function PersonMeta({
  icon,
  label,
  person,
  emptyText,
}: {
  icon: LucideIcon
  label: string
  person: { firstName: string; lastName: string } | null
  emptyText: string
}) {
  const Icon = icon
  return (
    <div className="flex min-w-0 items-center gap-3 px-5 py-4">
      {person ? (
        <div className="bg-primary/10 text-primary flex size-9 shrink-0 items-center justify-center rounded-full text-xs font-semibold">
          {getInitials(person.firstName, person.lastName)}
        </div>
      ) : (
        <div className="bg-muted text-muted-foreground flex size-9 shrink-0 items-center justify-center rounded-full">
          <Icon className="size-4" />
        </div>
      )}
      <div className="min-w-0">
        <dt className="text-muted-foreground text-xs">{label}</dt>
        <dd className="mt-0.5 truncate text-sm font-medium">
          {person ? (
            `${person.firstName} ${person.lastName}`
          ) : (
            <span className="text-muted-foreground font-normal">{emptyText}</span>
          )}
        </dd>
      </div>
    </div>
  )
}

function SectionHeading({
  icon: Icon,
  title,
  description,
}: {
  icon: LucideIcon
  title: string
  description?: string
}) {
  return (
    <div className="flex items-start gap-3">
      <div className="bg-muted text-muted-foreground flex size-8 shrink-0 items-center justify-center rounded-lg">
        <Icon className="size-4" />
      </div>
      <div>
        <h2 className="text-sm font-semibold">{title}</h2>
        {description && (
          <p className="text-muted-foreground text-sm">{description}</p>
        )}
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
        <div className="bg-muted h-9 w-24 animate-pulse rounded-md" />
        <div className="bg-muted h-28 animate-pulse rounded-xl" />
        <div className="bg-muted h-32 animate-pulse rounded-xl" />
        <div className="bg-muted h-40 animate-pulse rounded-xl" />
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

  const technician = ticket.assignedTo
    ? { firstName: ticket.assignedTo.firstName, lastName: ticket.assignedTo.lastName }
    : null

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between gap-4">
        <Button variant="outline" size="sm" onClick={() => navigate('/tickets')}>
          <ArrowLeft className="size-4" />
          Back
        </Button>

        <nav className="text-muted-foreground flex items-center gap-1 text-sm">
          <button
            onClick={() => navigate('/tickets')}
            className="hover:text-foreground transition-colors"
          >
            Tickets
          </button>
          <ChevronRight className="size-3.5" />
          <span className="text-foreground font-medium">#{ticket.id}</span>
        </nav>
      </div>

      <header className="bg-card flex flex-col gap-4 rounded-xl border p-6 md:flex-row md:items-center md:justify-between">
        <div className="min-w-0 space-y-2">
          <span className="bg-muted text-muted-foreground inline-flex rounded-md px-2 py-0.5 text-xs font-medium">
            Ticket #{ticket.id}
          </span>
          <h1 className="text-3xl font-bold tracking-tight">{ticket.title}</h1>
        </div>
        <div className="flex shrink-0 flex-wrap gap-2">
          <StyledBadge value={ticket.status} styles={statusStyles} />
          <StyledBadge value={ticket.priority} styles={priorityStyles} />
        </div>
      </header>

      <dl className="bg-card divide-y rounded-xl border sm:grid sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-3 [&>*]:sm:border-b [&>*]:sm:border-r lg:[&>*:nth-child(3n)]:border-r-0 sm:[&>*:nth-last-child(-n+2)]:border-b-0 lg:[&>*:nth-last-child(-n+3)]:border-b-0 [&>*:nth-child(2n)]:max-lg:border-r-0">
        <PersonMeta
          icon={UserRound}
          label="Requester"
          person={{
            firstName: ticket.createdBy.firstName,
            lastName: ticket.createdBy.lastName,
          }}
          emptyText="Unknown"
        />
        <PersonMeta
          icon={UserRound}
          label="Assigned to"
          person={technician}
          emptyText="Unassigned"
        />
        <Meta icon={Tag} label="Category">
          {formatLabel(ticket.category)}
        </Meta>
        <Meta icon={Package} label="Asset">
          {ticket.asset ? (
            `${ticket.asset.name} (${ticket.asset.assetTag})`
          ) : (
            <span className="text-muted-foreground font-normal">None</span>
          )}
        </Meta>
        <Meta icon={Calendar} label="Created">
          {new Date(ticket.createdAt).toLocaleDateString()}
        </Meta>
        <Meta icon={Clock} label="Updated">
          {new Date(ticket.updatedAt).toLocaleDateString()}
        </Meta>
      </dl>

      <section className="bg-card space-y-4 rounded-xl border p-6">
        <SectionHeading icon={FileText} title="Description" />
        <p className="text-muted-foreground max-w-3xl text-sm leading-7 whitespace-pre-wrap">
          {ticket.description}
        </p>
      </section>

      <section className="bg-card space-y-5 rounded-xl border p-6">
        <SectionHeading
          icon={History}
          title="Activity"
          description="History of changes made to this ticket."
        />

        {isHistoryLoading ? (
          <div className="space-y-3">
            {Array.from({ length: 3 }).map((_, i) => (
              <div key={i} className="bg-muted h-12 animate-pulse rounded-lg" />
            ))}
          </div>
        ) : isHistoryError ? (
          <p className="text-destructive text-sm">
            Unable to load ticket history.
          </p>
        ) : !history || history.length === 0 ? (
          <p className="text-muted-foreground text-sm">
            No activity recorded yet.
          </p>
        ) : (
          <ol>
            {history.map((item, index) => {
              const config = actionConfig[item.action] ?? {
                label: formatLabel(item.action),
                icon: CircleDot,
                className: 'bg-muted text-muted-foreground',
              }
              const Icon = config.icon
              const isLast = index === history.length - 1

              return (
                <li key={item.id} className="relative flex gap-4 pb-6 last:pb-0">
                  {!isLast && (
                    <span
                      aria-hidden
                      className="bg-border absolute top-9 left-4.25 h-[calc(100%-2.25rem)] w-px"
                    />
                  )}

                  <div
                    className={cn(
                      'flex size-9 shrink-0 items-center justify-center rounded-full',
                      config.className,
                    )}
                  >
                    <Icon className="size-4" />
                  </div>

                  <div className="min-w-0 flex-1 space-y-1.5 pt-1">
                    <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-0.5">
                      <p className="text-sm font-medium">{config.label}</p>
                      <time
                        dateTime={item.createdAt}
                        className="text-muted-foreground text-xs"
                      >
                        {new Date(item.createdAt).toLocaleString()}
                      </time>
                    </div>

                    {item.action === 'ASSIGNED' && (
                      <p className="bg-muted/50 inline-flex rounded-md px-3 py-1 text-sm">
                        <span className="text-muted-foreground">
                          {item.previousAssignedToId
                            ? `Technician #${item.previousAssignedToId}`
                            : 'Unassigned'}
                        </span>
                        <ArrowRight className="text-muted-foreground mx-2 size-3.5 self-center" />
                        <span>
                          {item.newAssignedToId
                            ? `Technician #${item.newAssignedToId}`
                            : 'Unassigned'}
                        </span>
                      </p>
                    )}

                    {item.action === 'STATUS_CHANGED' && (
                      <div className="flex items-center gap-2">
                        {item.previousStatus && (
                          <StyledBadge
                            value={item.previousStatus}
                            styles={statusStyles}
                          />
                        )}
                        <ArrowRight className="text-muted-foreground size-3.5" />
                        {item.newStatus && (
                          <StyledBadge
                            value={item.newStatus}
                            styles={statusStyles}
                          />
                        )}
                      </div>
                    )}

                    <p className="text-muted-foreground text-xs">
                      By {item.performedBy.firstName} {item.performedBy.lastName}
                    </p>
                  </div>
                </li>
              )
            })}
          </ol>
        )}
      </section>
    </div>
  )
}