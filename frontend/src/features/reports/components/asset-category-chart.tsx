import { Label, Pie, PieChart } from 'recharts'
import { Package } from 'lucide-react'
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from '@/components/ui/chart'
import { ChartCard, EmptyChart } from './chart-card'
import { chartColors, formatLabel, toPercent } from './chart-utils'

const chartConfig = { count: { label: 'Assets' } } satisfies ChartConfig

export const AssetCategoryChart = ({
  data,
}: {
  data: Record<string, number>
}) => {
  const chartData = Object.entries(data)
    .map(([category, count], index) => ({
      category: formatLabel(category),
      count,
      fill: chartColors[index % chartColors.length],
    }))
    .sort((a, b) => b.count - a.count)

  const total = chartData.reduce((sum, item) => sum + item.count, 0)

  return (
    <ChartCard
      icon={Package}
      title="Assets by category"
      description="Distribution of IT assets across categories."
    >
      {total === 0 ? (
        <EmptyChart />
      ) : (
        <div className="flex flex-col items-center gap-6 sm:flex-row">
          <ChartContainer
            config={chartConfig}
            className="aspect-square h-52 shrink-0"
          >
            <PieChart>
              <ChartTooltip
                cursor={false}
                content={<ChartTooltipContent hideLabel nameKey="category" />}
              />
              <Pie
                data={chartData}
                dataKey="count"
                nameKey="category"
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
                      <text
                        x={cx}
                        y={cy}
                        textAnchor="middle"
                        dominantBaseline="middle"
                      >
                        <tspan
                          x={cx}
                          y={cy - 4}
                          className="fill-foreground text-3xl font-bold"
                        >
                          {total}
                        </tspan>
                        <tspan
                          x={cx}
                          y={cy + 18}
                          className="fill-muted-foreground text-xs"
                        >
                          Assets
                        </tspan>
                      </text>
                    )
                  }}
                />
              </Pie>
            </PieChart>
          </ChartContainer>

          <ul className="w-full flex-1 space-y-2.5">
            {chartData.map((item) => (
              <li
                key={item.category}
                className="flex items-center justify-between gap-3 text-sm"
              >
                <span className="flex min-w-0 items-center gap-2">
                  <span
                    className="size-2.5 shrink-0 rounded-full"
                    style={{ backgroundColor: item.fill }}
                  />
                  <span className="truncate">{item.category}</span>
                </span>
                <span className="shrink-0">
                  <span className="font-semibold">{item.count}</span>
                  <span className="text-muted-foreground ml-1.5 text-xs">
                    {toPercent(item.count, total)}%
                  </span>
                </span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </ChartCard>
  )
}