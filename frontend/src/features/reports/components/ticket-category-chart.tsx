import { Ticket } from 'lucide-react'
import { BreakdownBars } from './breakdown-bars'
import { ChartCard, EmptyChart } from './chart-card'
import { chartColors, formatLabel } from './chart-utils'

export const TicketCategoryChart = ({
  data,
}: {
  data: Record<string, number>
}) => {
  const items = Object.entries(data)
    .map(([category, value], index) => ({
      label: formatLabel(category),
      value,
      color: chartColors[index % chartColors.length],
    }))
    .sort((a, b) => b.value - a.value)

  const total = items.reduce((sum, item) => sum + item.value, 0)

  return (
    <ChartCard
      icon={Ticket}
      title="Tickets by category"
      description="Breakdown of reported issues by category."
      total={total}
      totalLabel="tickets"
      className="lg:col-span-2"
    >
      {total === 0 ? <EmptyChart /> : <BreakdownBars items={items} columns={2} />}
    </ChartCard>
  )
}