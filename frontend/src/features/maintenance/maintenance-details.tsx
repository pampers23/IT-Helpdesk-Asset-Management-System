import { useNavigate, useParams } from 'react-router-dom'
import {
  ArrowLeft,
  CalendarClock,
  CalendarPlus,
  Check,
  ChevronRight,
  CircleCheck,
  CircleX,
  ClipboardList,
  Copy,
  FileText,
  Package,
  Search,
  TriangleAlert,
  UserRound,
  Wrench,
} from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { toast } from 'sonner'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import { useMaintenanceRecord, useMaintenanceHistory } from './use-maintenance'
import { formatLabel } from './components/lib'
import { Avatar, StatusBadge } from './components/ui'

const accents: Record<string, { bar: string; glow: string }> = {
  OPEN: { bar: 'from-sky-500 via-sky-400/40 to-transparent', glow: 'bg-sky-500/20' },
  IN_PROGRESS: { bar: 'from-amber-500 via-amber-400/40 to-transparent', glow: 'bg-amber-500/20' },
  COMPLETED: { bar: 'from-emerald-500 via-emerald-400/40 to-transparent', glow: 'bg-emerald-500/20' },
  CANCELLED: { bar: 'from-zinc-400 via-zinc-300/30 to-transparent', glow: 'bg-zinc-400/20' },
}

const steps = [
  { key: 'OPEN', label: 'Open' },
  { key: 'IN_PROGRESS', label: 'In progress' },
  { key: 'COMPLETED', label: 'Completed' },
]

function formatDateTime(value: string | null) {
  if (!value) return null
  return new Date(value).toLocaleString('en-PH', {
    dateStyle: 'medium',
    timeStyle: 'short',
  })
}

function Caption({ children }: { children: React.ReactNode }) {
  return (
    <p className="text-muted-foreground text-[11px] font-medium tracking-wider uppercase">
      {children}
    </p>
  )
}

function IconTile({ icon: Icon, className }: { icon: LucideIcon; className?: string }) {
  return (
    <div
      className={cn(
        'bg-muted/70 text-muted-foreground ring-border flex size-9 shrink-0 items-center justify-center rounded-xl ring-1 ring-inset',
        className,
      )}
    >
      <Icon className="size-4" />
    </div>
  )
}

function Cell({
  label,
  leading,
  children,
}: {
  label: string
  leading: React.ReactNode
  children: React.ReactNode
}) {
  return (
    <div className="bg-card flex min-w-0 items-center gap-3 px-5 py-4">
      {leading}
      <div className="min-w-0">
        <Caption>{label}</Caption>
        <div className="mt-0.5 text-sm font-semibold break-words">{children}</div>
      </div>
    </div>
  )
}

function PersonCell({
  label,
  person,
  empty,
}: {
  label: string
  person?: { firstName: string; lastName: string } | null
  empty: string
}) {
  return (
    <Cell
      label={label}
      leading={
        person ? (
          <Avatar firstName={person.firstName} lastName={person.lastName} className="size-9 text-xs" />
        ) : (
          <IconTile icon={UserRound} className="rounded-full" />
        )
      }
    >
      {person ? (
        `${person.firstName} ${person.lastName}`
      ) : (
        <span className="text-muted-foreground font-normal">{empty}</span>
      )}
    </Cell>
  )
}

function Panel({
  icon,
  title,
  children,
}: {
  icon: LucideIcon
  title: string
  children: React.ReactNode
}) {
  return (
    <section className="bg-card flex flex-col overflow-hidden rounded-2xl border shadow-sm">
      <div className="flex items-center gap-3 border-b px-5 py-3.5">
        <IconTile icon={icon} />
        <h2 className="text-sm font-semibold">{title}</h2>
      </div>
      <div className="flex-1 p-5">{children}</div>
    </section>
  )
}

function ProgressSteps({ status }: { status: string }) {
  if (status === 'CANCELLED') {
    return (
      <div className="text-muted-foreground flex items-center gap-2 text-sm">
        <CircleX className="size-4" />
        This maintenance record was cancelled.
      </div>
    )
  }

  const current = steps.findIndex((step) => step.key === status)
  const completed = status === 'COMPLETED'

  return (
    <ol className="flex items-center">
      {steps.map((step, index) => {
        const done = index < current || completed
        const active = index === current && !completed
        const isLast = index === steps.length - 1

        return (
          <li key={step.key} className={cn('flex items-center', !isLast && 'flex-1')}>
            <div className="flex items-center gap-2.5">
              <span
                className={cn(
                  'flex size-7 shrink-0 items-center justify-center rounded-full text-xs font-semibold ring-1 ring-inset',
                  done && 'bg-emerald-500 text-white ring-emerald-500',
                  active && 'bg-primary text-primary-foreground ring-primary',
                  !done && !active && 'bg-muted text-muted-foreground ring-border',
                )}
              >
                {done ? <Check className="size-3.5" /> : index + 1}
              </span>
              <span
                className={cn(
                  'text-xs font-medium whitespace-nowrap',
                  done || active ? 'text-foreground' : 'text-muted-foreground',
                )}
              >
                {step.label}
              </span>
            </div>
            {!isLast && (
              <span className={cn('mx-4 h-px flex-1', done ? 'bg-emerald-500' : 'bg-border')} />
            )}
          </li>
        )
      })}
    </ol>
  )
}


function MaintenanceTimeline({
  history,
  isLoading,
  isError,
}: {
  history: import('@/lib/types/type').MaintenanceHistory[] | undefined
  isLoading: boolean
  isError: boolean
}) {
  const getActionDetails = (action: string) => {
    switch (action) {
      case 'CREATED':
        return {
          title: 'Maintenance created',
          description: 'A new maintenance record was created.',
          icon: ClipboardList,
          color: 'bg-sky-500/10 text-sky-600 ring-sky-500/20',
        }

      case 'ASSIGNED':
        return {
          title: 'Technician assigned',
          description: 'The maintenance assignment was updated.',
          icon: UserRound,
          color: 'bg-violet-500/10 text-violet-600 ring-violet-500/20',
        }

      case 'STATUS_CHANGED':
        return {
          title: 'Status updated',
          description: 'The maintenance status was changed.',
          icon: Wrench,
          color: 'bg-amber-500/10 text-amber-600 ring-amber-500/20',
        }

      default:
        return {
          title: formatLabel(action),
          description: 'Maintenance activity recorded.',
          icon: ClipboardList,
          color: 'bg-muted text-muted-foreground ring-border',
        }
    }
  }

  return (
    <Panel icon={CalendarClock} title="Maintenance History">
      {isLoading ? (
        <div className="space-y-5">
          {[1, 2, 3].map((item) => (
            <div key={item} className="flex gap-3">
              <div className="bg-muted size-9 animate-pulse rounded-full" />
              <div className="flex-1 space-y-2">
                <div className="bg-muted h-4 w-40 animate-pulse rounded" />
                <div className="bg-muted h-3 w-56 animate-pulse rounded" />
              </div>
            </div>
          ))}
        </div>
      ) : isError ? (
        <p className="text-destructive text-sm">
          Unable to load maintenance history.
        </p>
      ) : !history?.length ? (
        <p className="text-muted-foreground text-sm">
          No maintenance history is available.
        </p>
      ) : (
        <ol className="space-y-6">
          {history.map((item, index) => {
            const details = getActionDetails(item.action)
            const ActionIcon = details.icon

            return (
              <li key={item.id} className="relative flex gap-4">
                {index !== history.length - 1 && (
                  <span className="bg-border absolute top-10 bottom-[-24px] left-[17px] w-px" />
                )}

                <div
                  className={cn(
                    'relative z-10 flex size-9 shrink-0 items-center justify-center rounded-full ring-1 ring-inset',
                    details.color,
                  )}
                >
                  <ActionIcon className="size-4" />
                </div>

                <div className="min-w-0 flex-1 space-y-2">
                  <div className="flex flex-col justify-between gap-1 sm:flex-row sm:items-center">
                    <p className="text-sm font-semibold">
                      {details.title}
                    </p>

                    <time className="text-muted-foreground text-xs">
                      {formatDateTime(item.createdAt)}
                    </time>
                  </div>

                  <p className="text-muted-foreground text-sm">
                    {details.description}
                  </p>

                  {item.action === 'STATUS_CHANGED' && (
                    <div className="flex flex-wrap items-center gap-2 text-xs">
                      <span className="bg-muted rounded-md px-2 py-1">
                        {item.previousStatus
                          ? formatLabel(item.previousStatus)
                          : 'None'}
                      </span>

                      <ChevronRight className="text-muted-foreground size-3.5" />

                      <span className="bg-primary/10 text-primary rounded-md px-2 py-1 font-medium">
                        {item.newStatus
                          ? formatLabel(item.newStatus)
                          : 'Unknown'}
                      </span>
                    </div>
                  )}

                  {item.action === 'ASSIGNED' && (
                    <div className="text-muted-foreground text-xs">
                      {item.previousAssignedTo
                        ? `${item.previousAssignedTo.firstName} ${item.previousAssignedTo.lastName}`
                        : 'Previously unassigned'}
                      {' → '}
                      {item.newAssignedTo
                        ? `${item.newAssignedTo.firstName} ${item.newAssignedTo.lastName}`
                        : 'Unassigned'}
                    </div>
                  )}

                  <div className="text-muted-foreground flex items-center gap-2 pt-1 text-xs">
                    <UserRound className="size-3.5" />
                    <span>
                      {item.performedBy.firstName}{' '}
                      {item.performedBy.lastName}
                    </span>
                  </div>
                </div>
              </li>
            )
          })}
        </ol>
      )}
    </Panel>
  )
}

export const MaintenanceDetails = () => {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const { data: maintenance, isLoading, isError } = useMaintenanceRecord(Number(id))

  const {
    data: history,
    isLoading: isHistoryLoading,
    isError: isHistoryError,
  } = useMaintenanceHistory(Number(id))

  const goBack = () => navigate('/maintenance')

  if (isLoading) {
    return (
      <div className="space-y-6">
        <div className="bg-muted h-9 w-24 animate-pulse rounded-md" />
        <div className="bg-muted h-48 animate-pulse rounded-3xl" />
        <div className="bg-muted h-20 animate-pulse rounded-2xl" />
        <div className="grid gap-6 md:grid-cols-2">
          <div className="bg-muted h-40 animate-pulse rounded-2xl" />
          <div className="bg-muted h-40 animate-pulse rounded-2xl" />
        </div>
      </div>
    )
  }

  if (isError || !maintenance) {
    return (
      <div className="mx-auto flex max-w-md flex-col items-center gap-4 py-16 text-center">
        <div className="bg-destructive/10 text-destructive ring-destructive/20 flex size-12 items-center justify-center rounded-full ring-1 ring-inset">
          <TriangleAlert className="size-6" />
        </div>
        <div className="space-y-1">
          <h1 className="text-lg font-semibold">Record unavailable</h1>
          <p className="text-muted-foreground text-sm">
            The maintenance record may not exist or you may not have permission to view it.
          </p>
        </div>
        <Button variant="outline" onClick={goBack}>
          <ArrowLeft className="size-4" />
          Back to maintenance
        </Button>
      </div>
    )
  }

  const accent = accents[maintenance.status] ?? accents.CANCELLED
  const TypeIcon = maintenance.type === 'REPAIR' ? Wrench : Search
  const isClosed = maintenance.status === 'COMPLETED' || maintenance.status === 'CANCELLED'
  const isOverdue =
    !!maintenance.scheduledAt && !isClosed && new Date(maintenance.scheduledAt) < new Date()

  const copyAssetTag = () => {
    navigator.clipboard
      .writeText(maintenance.asset.assetTag)
      .then(() => toast.success('Asset tag copied'))
      .catch(() => toast.error('Could not copy'))
  }

  return (
    <div className="space-y-6 pb-8">
      <div className="flex items-center justify-between gap-4">
        <Button variant="outline" size="sm" onClick={goBack}>
          <ArrowLeft className="size-4" />
          Back
        </Button>
        <nav className="text-muted-foreground flex items-center gap-1 text-sm">
          <button onClick={goBack} className="hover:text-foreground transition-colors">
            Maintenance
          </button>
          <ChevronRight className="size-3.5" />
          <span className="text-foreground font-medium">#{maintenance.id}</span>
        </nav>
      </div>

      {/* Hero with built-in progress */}
      <header className="bg-card relative overflow-hidden rounded-3xl border shadow-sm">
        <div className={cn('absolute inset-x-0 top-0 h-1 bg-linear-to-r', accent.bar)} />
        <div
          className={cn(
            'pointer-events-none absolute -top-24 -right-24 size-72 rounded-full blur-3xl',
            accent.glow,
          )}
        />
        <div className="from-primary/5 pointer-events-none absolute inset-0 bg-linear-to-br to-transparent" />

        <div className="relative flex flex-col gap-6 p-7 lg:flex-row lg:items-center lg:justify-between lg:gap-12">
          <div className="flex min-w-0 items-center gap-5">
            <div className="from-primary/25 to-primary/5 text-primary ring-primary/20 flex size-16 shrink-0 items-center justify-center rounded-2xl bg-linear-to-br shadow-inner ring-1 ring-inset">
              <TypeIcon className="size-8" />
            </div>
            <div className="min-w-0 space-y-2">
              <div className="flex flex-wrap items-center gap-2">
                <StatusBadge value={maintenance.status} />
                <span className="text-muted-foreground text-xs">
                  {formatLabel(maintenance.type)} · #{maintenance.id}
                </span>
                {isOverdue && (
                  <span className="bg-destructive/10 text-destructive rounded-full px-2 py-0.5 text-[10px] font-semibold uppercase">
                    Overdue
                  </span>
                )}
              </div>
              <h1 className="truncate text-3xl font-bold tracking-tight">
                {maintenance.asset.name}
              </h1>
              <button
                type="button"
                onClick={copyAssetTag}
                className="bg-muted/70 text-muted-foreground ring-border hover:text-foreground inline-flex items-center gap-1.5 rounded-md px-2 py-1 font-mono text-xs font-medium ring-1 ring-inset transition-colors"
              >
                {maintenance.asset.assetTag}
                <Copy className="size-3" />
              </button>
            </div>
          </div>

          <div className="bg-background/60 w-full rounded-2xl border p-5 backdrop-blur lg:max-w-md lg:flex-1">
            <ProgressSteps status={maintenance.status} />
          </div>
        </div>
      </header>

      {/* At a glance */}
      <dl className="bg-border grid gap-px overflow-hidden rounded-2xl border shadow-sm sm:grid-cols-2 xl:grid-cols-5">
        <PersonCell label="Reported by" person={maintenance.reportedBy} empty="Unknown" />
        <PersonCell label="Technician" person={maintenance.assignedTo} empty="Unassigned" />
        <Cell
          label="Scheduled"
          leading={
            <IconTile
              icon={CalendarClock}
              className={cn(isOverdue && 'bg-destructive/10 text-destructive ring-destructive/20')}
            />
          }
        >
          {formatDateTime(maintenance.scheduledAt) ? (
            <span className={cn(isOverdue && 'text-destructive')}>
              {formatDateTime(maintenance.scheduledAt)}
            </span>
          ) : (
            <span className="text-muted-foreground font-normal">Not scheduled</span>
          )}
        </Cell>
        <Cell
          label="Completed"
          leading={
            <IconTile
              icon={CircleCheck}
              className={cn(
                maintenance.completedAt && 'bg-emerald-500/10 text-emerald-600 ring-emerald-600/20',
              )}
            />
          }
        >
          {formatDateTime(maintenance.completedAt) ?? (
            <span className="text-muted-foreground font-normal">Not completed</span>
          )}
        </Cell>
        <Cell label="Created" leading={<IconTile icon={CalendarPlus} />}>
          {formatDateTime(maintenance.createdAt)}
        </Cell>
      </dl>

      {/* Description and resolution side by side */}
      <div className="grid gap-6 md:grid-cols-2">
        <Panel icon={FileText} title="Description">
          <p className="text-sm leading-7 whitespace-pre-wrap">{maintenance.description}</p>
        </Panel>

        <Panel icon={ClipboardList} title="Resolution notes">
          {maintenance.resolutionNotes ? (
            <p className="text-sm leading-7 whitespace-pre-wrap">{maintenance.resolutionNotes}</p>
          ) : (
            <p className="text-muted-foreground text-sm">
              {maintenance.status === 'CANCELLED'
                ? 'This record was cancelled, so no resolution notes were added.'
                : 'No resolution notes have been added yet.'}
            </p>
          )}
        </Panel>
      </div>

      {/* Asset bar */}
      <section className="bg-card flex flex-col gap-4 rounded-2xl border p-5 shadow-sm sm:flex-row sm:items-center">
        <div className="flex min-w-0 items-center gap-3 sm:flex-1">
          <IconTile icon={Package} className="size-11" />
          <div className="min-w-0">
            <Caption>Asset under maintenance</Caption>
            <p className="truncate text-sm font-semibold">{maintenance.asset.name}</p>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-x-8 gap-y-3">
          <div>
            <Caption>Asset tag</Caption>
            <p className="mt-0.5 font-mono text-xs font-medium">{maintenance.asset.assetTag}</p>
          </div>
          <div>
            <Caption>Category</Caption>
            <p className="mt-0.5 text-sm font-medium">{formatLabel(maintenance.asset.category)}</p>
          </div>
        </div>
      </section>

      {/* Maintenance history */}
      <MaintenanceTimeline
        history={history}
        isLoading={isHistoryLoading}
        isError={isHistoryError}
      />
    </div>
  )
}