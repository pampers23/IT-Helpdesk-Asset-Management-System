import { Bar, BarChart, CartesianGrid, Cell, LabelList, XAxis } from 'recharts'
import { Flag } from 'lucide-react'
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from '@/components/ui/chart'
import { ChartPanel, EmptyChart, ticketPriorityOrder, toSlices } from './chart-shell'

const chartConfig = { value: { label: 'Tickets' } } satisfies ChartConfig

export const TicketPriorityChart = ({ data }: { data: Record<string, number> }) => {
  const slices = toSlices(data, ticketPriorityOrder)
  const total = slices.reduce((sum, s) => sum + s.value, 0)

  return (
    <ChartPanel
      icon={Flag}
      title="Ticket priority"
      description="Distribution of tickets by priority level."
      badge={`${total} tickets`}
    >
      {total === 0 ? (
        <EmptyChart />
      ) : (
        <ChartContainer config={chartConfig} className="h-60 w-full">
          <BarChart
            accessibilityLayer
            data={slices}
            margin={{ top: 24, right: 8, bottom: 0, left: 8 }}
          >
            <CartesianGrid vertical={false} strokeDasharray="3 3" />
            <XAxis dataKey="label" tickLine={false} axisLine={false} tickMargin={10} />
            <ChartTooltip
              cursor={{ fill: 'var(--muted)', opacity: 0.4 }}
              content={<ChartTooltipContent hideLabel />}
            />
            <Bar dataKey="value" radius={[8, 8, 0, 0]} maxBarSize={64}>
              {slices.map((s) => (
                <Cell key={s.key} fill={s.color} />
              ))}
              <LabelList
                dataKey="value"
                position="top"
                className="fill-foreground text-xs font-semibold"
              />
            </Bar>
          </BarChart>
        </ChartContainer>
      )}
    </ChartPanel>
  )
}