import { Label, Pie, PieChart } from 'recharts'
import { Ticket } from 'lucide-react'
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from '@/components/ui/chart'
import {
  ChartPanel,
  EmptyChart,
  LegendRows,
  ticketStatusOrder,
  toSlices,
} from './chart-shell'

const chartConfig = { value: { label: 'Tickets' } } satisfies ChartConfig

export const TicketStatusChart = ({ data }: { data: Record<string, number> }) => {
  const slices = toSlices(data, ticketStatusOrder)
  const total = slices.reduce((sum, s) => sum + s.value, 0)
  const chartData = slices
    .filter((s) => s.value > 0)
    .map((s) => ({ label: s.label, value: s.value, fill: s.color }))

  return (
    <ChartPanel
      icon={Ticket}
      title="Ticket status"
      description="Distribution of tickets by current status."
    >
      {total === 0 ? (
        <EmptyChart />
      ) : (
        <div className="flex flex-col items-center gap-6 sm:flex-row">
          <ChartContainer config={chartConfig} className="aspect-square h-52 shrink-0">
            <PieChart>
              <ChartTooltip
                cursor={false}
                content={<ChartTooltipContent hideLabel nameKey="label" />}
              />
              <Pie
                data={chartData}
                dataKey="value"
                nameKey="label"
                innerRadius={62}
                outerRadius={92}
                paddingAngle={3}
                cornerRadius={4}
                strokeWidth={0}
              >
                <Label
                  content={({ viewBox }) => {
                    if (!viewBox || !('cx' in viewBox)) return null
                    const cx = viewBox.cx ?? 0
                    const cy = viewBox.cy ?? 0
                    return (
                      <text x={cx} y={cy} textAnchor="middle" dominantBaseline="middle">
                        <tspan x={cx} y={cy - 4} className="fill-foreground text-3xl font-bold">
                          {total}
                        </tspan>
                        <tspan x={cx} y={cy + 18} className="fill-muted-foreground text-xs">
                          Tickets
                        </tspan>
                      </text>
                    )
                  }}
                />
              </Pie>
            </PieChart>
          </ChartContainer>

          <div className="w-full flex-1">
            <LegendRows slices={slices} />
          </div>
        </div>
      )}
    </ChartPanel>
  )
}