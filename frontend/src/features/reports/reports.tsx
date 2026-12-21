import {
  BarChart3,
  Download,
  FileText,
  Package,
  Percent,
  Ticket,
  TicketCheck,
  UserX,
  Wrench,
} from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import {
  useAssetStatistics,
  useMaintenanceStatistics,
  useTicketStatistics,
} from './use-reports'
import { AssetCategoryChart } from './components/asset-category-chart'
import { AssetConditionChart } from './components/asset-condition-chart'
import { MaintenanceTypeChart } from './components/maintenance-type-chart'
import { TechnicianWorkloadChart } from './components/technician-workload-chart'
import { TicketCategoryChart } from './components/ticket-category-chart'
import { exportReportsToCSV } from './lib/export-reports'
import { exportReportsToPDF } from './lib/export-reports-pdf'

type Tone = 'default' | 'success' | 'warning'

const tones: Record<Tone, string> = {
  default: 'bg-primary/10 text-primary ring-primary/20',
  success: 'bg-emerald-500/10 text-emerald-600 ring-emerald-600/20 dark:text-emerald-300',
  warning: 'bg-amber-500/10 text-amber-600 ring-amber-600/20 dark:text-amber-300',
}

function KpiTile({
  icon: Icon,
  title,
  value,
  description,
  tone = 'default',
  progress,
}: {
  icon: LucideIcon
  title: string
  value: React.ReactNode
  description: string
  tone?: Tone
  progress?: number
}) {
  return (
    <div className="bg-card hover:border-foreground/15 rounded-2xl border p-5 shadow-sm transition-colors">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="text-muted-foreground text-xs font-medium">{title}</p>
          <p className="mt-1.5 text-3xl font-bold tracking-tight">{value}</p>
        </div>
        <div
          className={cn(
            'flex size-10 shrink-0 items-center justify-center rounded-xl ring-1 ring-inset',
            tones[tone],
          )}
        >
          <Icon className="size-5" />
        </div>
      </div>

      {progress !== undefined && (
        <div className="bg-muted mt-3 h-1.5 overflow-hidden rounded-full">
          <div
            className="h-full rounded-full bg-emerald-500 transition-all duration-500"
            style={{ width: `${Math.min(progress, 100)}%` }}
          />
        </div>
      )}

      <p className="text-muted-foreground mt-3 text-xs">{description}</p>
    </div>
  )
}

function SectionHeader({
  icon: Icon,
  title,
  description,
}: {
  icon: LucideIcon
  title: string
  description: string
}) {
  return (
    <div className="flex items-center gap-3">
      <div className="bg-muted/70 text-muted-foreground ring-border flex size-9 items-center justify-center rounded-xl ring-1 ring-inset">
        <Icon className="size-4" />
      </div>
      <div>
        <h3 className="text-base font-semibold">{title}</h3>
        <p className="text-muted-foreground text-sm">{description}</p>
      </div>
    </div>
  )
}

function ReportsSkeleton() {
  return (
    <div className="space-y-8">
      <div className="bg-muted h-28 animate-pulse rounded-3xl" />
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {Array.from({ length: 6 }).map((_, i) => (
          <div key={i} className="bg-muted h-32 animate-pulse rounded-2xl" />
        ))}
      </div>
      <div className="grid gap-4 lg:grid-cols-2">
        <div className="bg-muted h-72 animate-pulse rounded-2xl" />
        <div className="bg-muted h-72 animate-pulse rounded-2xl" />
      </div>
    </div>
  )
}

export const Reports = () => {
  const tickets = useTicketStatistics()
  const assets = useAssetStatistics()
  const maintenance = useMaintenanceStatistics()

  const isLoading = tickets.isLoading || assets.isLoading || maintenance.isLoading
  const isError = tickets.isError || assets.isError || maintenance.isError

  if (isLoading) return <ReportsSkeleton />

  if (isError) {
    return (
      <div className="text-destructive py-16 text-center text-sm">
        Failed to load reports. Please try again.
      </div>
    )
  }

  if (!tickets.data || !assets.data || !maintenance.data) {
    return (
      <div className="text-muted-foreground py-16 text-center text-sm">
        No report data available.
      </div>
    )
  }

  const ticketData = tickets.data
  const assetData = assets.data
  const maintenanceData = maintenance.data

  const completionRate =
    maintenanceData.totalMaintenance > 0
      ? (maintenanceData.byStatus.COMPLETED / maintenanceData.totalMaintenance) * 100
      : 0

  const unassignedMaintenance =
    maintenanceData.byTechnician.find((t) => t.technicianId === null)
      ?.totalMaintenance ?? 0

  const exportPayload = {
    tickets: ticketData,
    assets: assetData,
    maintenance: maintenanceData,
  }

  return (
    <div className="space-y-10 pb-8">
      {/* Header */}
      <header className="bg-card relative overflow-hidden rounded-3xl border shadow-sm">
        <div className="from-primary via-primary/40 absolute inset-x-0 top-0 h-1 bg-linear-to-r to-transparent" />
        <div className="bg-primary/15 pointer-events-none absolute -top-24 -right-24 size-72 rounded-full blur-3xl" />
        <div className="from-primary/5 pointer-events-none absolute inset-0 bg-linear-to-br to-transparent" />

        <div className="relative flex flex-col gap-5 p-7 md:flex-row md:items-center md:justify-between">
          <div className="flex items-center gap-4">
            <div className="from-primary/25 to-primary/5 text-primary ring-primary/20 flex size-14 shrink-0 items-center justify-center rounded-2xl bg-linear-to-br shadow-inner ring-1 ring-inset">
              <BarChart3 className="size-7" />
            </div>
            <div>
              <h1 className="text-2xl font-bold tracking-tight">
                Reports &amp; analytics
              </h1>
              <p className="text-muted-foreground text-sm">
                Statistical insights into helpdesk operations and asset management.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            <Button variant="outline" onClick={() => exportReportsToCSV(exportPayload)}>
              <Download className="size-4" />
              Export CSV
            </Button>
            <Button onClick={() => exportReportsToPDF(exportPayload)}>
              <FileText className="size-4" />
              Export PDF
            </Button>
          </div>
        </div>
      </header>

      {/* Overview */}
      <section className="space-y-4">
        <SectionHeader
          icon={BarChart3}
          title="Overview"
          description="Key numbers across tickets, assets and maintenance."
        />
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          <KpiTile
            icon={Ticket}
            title="Total tickets"
            value={ticketData.totalTickets}
            description="Total registered tickets"
          />
          <KpiTile
            icon={Package}
            title="Total assets"
            value={assetData.totalAssets}
            description="Total registered IT assets"
          />
          <KpiTile
            icon={Wrench}
            title="Total maintenance"
            value={maintenanceData.totalMaintenance}
            description="Total maintenance records"
          />
          <KpiTile
            icon={TicketCheck}
            title="Open tickets"
            value={ticketData.byStatus.OPEN ?? 0}
            description="Tickets awaiting resolution"
            tone="warning"
          />
          <KpiTile
            icon={Percent}
            title="Maintenance completion"
            value={`${completionRate.toFixed(1)}%`}
            description="Share of maintenance records completed"
            tone="success"
            progress={completionRate}
          />
          <KpiTile
            icon={UserX}
            title="Unassigned maintenance"
            value={unassignedMaintenance}
            description="Records without an assigned technician"
            tone={unassignedMaintenance > 0 ? 'warning' : 'default'}
          />
        </div>
      </section>

      {/* Tickets */}
      <section className="space-y-4">
        <SectionHeader
          icon={Ticket}
          title="Ticket analytics"
          description="Breakdown of reported IT issues."
        />
        <div className="grid gap-4 lg:grid-cols-2">
          <TicketCategoryChart data={ticketData.byCategory} />
        </div>
      </section>

      {/* Assets */}
      <section className="space-y-4">
        <SectionHeader
          icon={Package}
          title="Asset analytics"
          description="Inventory distribution and physical condition."
        />
        <div className="grid gap-4 lg:grid-cols-2">
          <AssetCategoryChart data={assetData.byCategory} />
          <AssetConditionChart data={assetData.byCondition} />
        </div>
      </section>

      {/* Maintenance */}
      <section className="space-y-4">
        <SectionHeader
          icon={Wrench}
          title="Maintenance analytics"
          description="Activity distribution and technician workload."
        />
        <div className="grid gap-4 lg:grid-cols-2">
          <MaintenanceTypeChart data={maintenanceData.byType} />
          <TechnicianWorkloadChart data={maintenanceData.byTechnician} />
        </div>
      </section>
    </div>
  )
}