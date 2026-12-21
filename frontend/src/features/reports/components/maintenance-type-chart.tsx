import { Bar, BarChart, Cell, CartesianGrid, LabelList, XAxis } from 'recharts'
import { Wrench } from 'lucide-react'
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from '@/components/ui/chart'
import { ChartCard, EmptyChart } from './chart-card'
import { chartColors, formatLabel } from './chart-utils'

const chartConfig = { count: { label: 'Records' } } satisfies ChartConfig

export const MaintenanceTypeChart = ({
  data,
}: {
  data: Record<string, number>
}) => {
  const chartData = Object.entries(data).map(([type, count]) => ({
    type: formatLabel(type),
    count,
  }))
  const total = chartData.reduce((sum, item) => sum + item.count, 0)

  return (
    <ChartCard
      icon={Wrench}
      title="Maintenance by type"
      description="Inspections compared with repairs."
      total={total}
      totalLabel="records"
    >
      {total === 0 ? (
        <EmptyChart />
      ) : (
        <ChartContainer config={chartConfig} className="h-56 w-full">
          <BarChart
            accessibilityLayer
            data={chartData}
            margin={{ top: 24, right: 8, bottom: 0, left: 8 }}
          >
            <CartesianGrid vertical={false} strokeDasharray="3 3" />
            <XAxis
              dataKey="type"
              tickLine={false}
              axisLine={false}
              tickMargin={10}
            />
            <ChartTooltip
              cursor={{ fill: 'var(--muted)', opacity: 0.4 }}
              content={<ChartTooltipContent hideLabel />}
            />
            <Bar dataKey="count" radius={[8, 8, 0, 0]} maxBarSize={72}>
              {chartData.map((item, index) => (
                <Cell
                  key={item.type}
                  fill={chartColors[index % chartColors.length]}
                />
              ))}
              <LabelList
                dataKey="count"
                position="top"
                className="fill-foreground text-xs font-semibold"
              />
            </Bar>
          </BarChart>
        </ChartContainer>
      )}
    </ChartCard>
  )
}