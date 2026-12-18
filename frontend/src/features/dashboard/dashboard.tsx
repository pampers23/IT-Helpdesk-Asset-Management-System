
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import {
  Ticket,
  CircleAlert,
  Package,
  Wrench,
} from 'lucide-react'
import { useDashboard } from './use-dashboard'
import { TicketStatusChart } from '@/components/ticket-status-chart'
import { TicketPriorityChart } from '@/components/ticket-priority-chart'
import { AssetStatusChart } from '@/components/asset-status-chart'
import { MaintenanceStatusChart } from '@/components/maintenance-status-chart'
import { RecentTicketActivity } from '@/components/recent-ticket-activity'

export const Dashboard = () => {
  const { data, isLoading, isError, error } = useDashboard()

  if (isLoading) {
    return <div>Loading dashboard...</div>
  }

  if (isError) {
    return (
      <div className="text-destructive">
        Failed to load dashboard: {error.message}
      </div>
    )
  }

  if (!data) {
    return <div>No dashboard data available.</div>
  }

  const summaryCards = [
    {
      title: 'Total Tickets',
      value: data.tickets.total,
      description: 'All registered tickets',
      icon: Ticket,
    },
    {
      title: 'Open Tickets',
      value: data.tickets.byStatus.OPEN ?? 0,
      description: 'Tickets awaiting action',
      icon: CircleAlert,
    },
    {
      title: 'Total Assets',
      value: data.assets.total,
      description: 'Registered IT assets',
      icon: Package,
    },
    {
      title: 'Maintenance Records',
      value: data.maintenance.total,
      description: 'Total maintenance records',
      icon: Wrench,
    },
  ]

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold tracking-tight">
          Dashboard
        </h2>
        <p className="text-muted-foreground">
          Overview of your IT helpdesk operations.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {summaryCards.map((item) => {
          const Icon = item.icon

          return (
            <Card key={item.title}>
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle>{item.title}</CardTitle>
                <Icon className="size-5 text-muted-foreground" />
              </CardHeader>

              <CardContent>
                <div className="text-3xl font-bold">
                  {item.value}
                </div>
                <CardDescription className="mt-1">
                  {item.description}
                </CardDescription>
              </CardContent>
            </Card>
          )
        })}
      </div>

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
