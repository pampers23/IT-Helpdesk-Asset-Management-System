import { useNavigate } from 'react-router-dom'
import {
  ArrowUpRight,
  CircleAlert,
  LayoutDashboard,
  Package,
  Ticket,
  Wrench,
} from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { cn } from '@/lib/utils'
import { useAuth } from '@/features/auth/use-auth'
import { useDashboard } from './use-dashboard'
import { TicketStatusChart } from '@/components/ticket-status-chart'
import { TicketPriorityChart } from '@/components/ticket-priority-chart'
import { AssetStatusChart } from '@/components/asset-status-chart'
import { MaintenanceStatusChart } from '@/components/maintenance-status-chart'
import { RecentTicketActivity } from '@/components/recent-ticket-activity'

type Tone = 'primary' | 'amber' | 'sky' | 'violet'

const tones: Record<Tone, { tile: string; bar: string }> = {
  primary: {
    tile: 'bg-primary/10 text-primary ring-primary/20',
    bar: 'from-primary to-transparent',
  },
  amber: {
    tile: 'bg-amber-500/10 text-amber-600 ring-amber-600/20 dark:text-amber-300',
    bar: 'from-amber-500 to-transparent',
  },
  sky: {
    tile: 'bg-sky-500/10 text-sky-600 ring-sky-600/20 dark:text-sky-300',
    bar: 'from-sky-500 to-transparent',
  },
  violet: {
    tile: 'bg-violet-500/10 text-violet-600 ring-violet-600/20 dark:text-violet-300',
    bar: 'from-violet-500 to-transparent',
  },
}

function getGreeting() {
  const hour = new Date().getHours()
  if (hour < 12) return 'Good morning'
  if (hour < 18) return 'Good afternoon'
  return 'Good evening'
}

function KpiTile({
  icon: Icon,
  title,
  value,
  hint,
  tone,
  onClick,
}: {
  icon: LucideIcon
  title: string
  value: number
  hint: string
  tone: Tone
  onClick: () => void
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="group bg-card hover:border-foreground/15 focus-visible:ring-ring/50 relative overflow-hidden rounded-2xl border p-5 text-left shadow-sm transition-colors outline-none focus-visible:ring-[3px]"
    >
      <div
        className={cn(
          'absolute inset-x-0 top-0 h-0.5 bg-linear-to-r opacity-70',
          tones[tone].bar,
        )}
      />
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="text-muted-foreground text-xs font-medium">{title}</p>
          <p className="mt-1.5 text-3xl font-bold tracking-tight">{value}</p>
        </div>
        <div
          className={cn(
            'flex size-10 shrink-0 items-center justify-center rounded-xl ring-1 ring-inset',
            tones[tone].tile,
          )}
        >
          <Icon className="size-5" />
        </div>
      </div>
      <div className="mt-3 flex items-center justify-between gap-2">
        <p className="text-muted-foreground truncate text-xs">{hint}</p>
        <ArrowUpRight className="text-muted-foreground size-3.5 shrink-0 opacity-0 transition-opacity group-hover:opacity-100" />
      </div>
    </button>
  )
}

function DashboardSkeleton() {
  return (
    <div className="space-y-6">
      <div className="bg-muted h-32 animate-pulse rounded-3xl" />
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {Array.from({ length: 4 }).map((_, i) => (
          <div key={i} className="bg-muted h-32 animate-pulse rounded-2xl" />
        ))}
      </div>
      <div className="grid gap-4 lg:grid-cols-2">
        {Array.from({ length: 4 }).map((_, i) => (
          <div key={i} className="bg-muted h-72 animate-pulse rounded-2xl" />
        ))}
      </div>
      <div className="bg-muted h-80 animate-pulse rounded-2xl" />
    </div>
  )
}

export const Dashboard = () => {
  const navigate = useNavigate()
  const { user } = useAuth()
  const { data, isLoading, isError, error } = useDashboard()

  if (isLoading) return <DashboardSkeleton />

  if (isError) {
    return (
      <div className="text-destructive py-16 text-center text-sm">
        Failed to load dashboard: {error.message}
      </div>
    )
  }

  if (!data) {
    return (
      <div className="text-muted-foreground py-16 text-center text-sm">
        No dashboard data available.
      </div>
    )
  }

  const openTickets = data.tickets.byStatus.OPEN ?? 0
  const inProgressTickets = data.tickets.byStatus.IN_PROGRESS ?? 0
  const availableAssets = data.assets.byStatus.AVAILABLE ?? 0
  const assignedAssets = data.assets.byStatus.ASSIGNED ?? 0
  const openMaintenance = data.maintenance.byStatus.OPEN ?? 0
  const inProgressMaintenance = data.maintenance.byStatus.IN_PROGRESS ?? 0

  const today = new Intl.DateTimeFormat('en-PH', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  }).format(new Date())

  const summary =
    openTickets > 0
      ? `${openTickets} open ${openTickets === 1 ? 'ticket needs' : 'tickets need'} attention.`
      : 'No open tickets right now.'

  return (
    <div className="space-y-6 pb-8">
      {/* Hero */}
      <header className="bg-card relative overflow-hidden rounded-3xl border shadow-sm">
        <div className="from-primary via-primary/40 absolute inset-x-0 top-0 h-1 bg-linear-to-r to-transparent" />
        <div className="bg-primary/15 pointer-events-none absolute -top-24 -right-24 size-72 rounded-full blur-3xl" />
        <div className="from-primary/5 pointer-events-none absolute inset-0 bg-linear-to-br to-transparent" />

        <div className="relative flex flex-col gap-4 p-7 md:flex-row md:items-center md:justify-between">
          <div className="flex items-center gap-4">
            <div className="from-primary/25 to-primary/5 text-primary ring-primary/20 flex size-14 shrink-0 items-center justify-center rounded-2xl bg-linear-to-br shadow-inner ring-1 ring-inset">
              <LayoutDashboard className="size-7" />
            </div>
            <div>
              <h1 className="text-2xl font-bold tracking-tight">
                {getGreeting()}
                {user?.firstName ? `, ${user.firstName}` : ''}
              </h1>
              <p className="text-muted-foreground text-sm">
                Overview of your IT helpdesk operations. {summary}
              </p>
            </div>
          </div>

          <span className="bg-muted/70 text-muted-foreground ring-border w-fit rounded-full px-3 py-1 text-xs font-medium ring-1 ring-inset">
            {today}
          </span>
        </div>
      </header>

      {/* KPI tiles */}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <KpiTile
          icon={Ticket}
          title="Total tickets"
          value={data.tickets.total}
          hint={`${inProgressTickets} in progress`}
          tone="primary"
          onClick={() => navigate('/tickets')}
        />
        <KpiTile
          icon={CircleAlert}
          title="Open tickets"
          value={openTickets}
          hint="Tickets awaiting action"
          tone="amber"
          onClick={() => navigate('/tickets')}
        />
        <KpiTile
          icon={Package}
          title="Total assets"
          value={data.assets.total}
          hint={`${availableAssets} available · ${assignedAssets} assigned`}
          tone="sky"
          onClick={() => navigate('/assets')}
        />
        <KpiTile
          icon={Wrench}
          title="Maintenance records"
          value={data.maintenance.total}
          hint={`${openMaintenance} open · ${inProgressMaintenance} in progress`}
          tone="violet"
          onClick={() => navigate('/maintenance')}
        />
      </div>

      {/* Charts */}
      <div className="grid gap-4 lg:grid-cols-2">
        <TicketStatusChart data={data.tickets.byStatus} />
        <TicketPriorityChart data={data.tickets.byPriority} />
        <AssetStatusChart data={data.assets.byStatus} />
        <MaintenanceStatusChart data={data.maintenance.byStatus} />
      </div>

      <RecentTicketActivity data={data.recentTicketActivity} />
    </div>
  )
}