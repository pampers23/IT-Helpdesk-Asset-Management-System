
import {
  Bar,
  BarChart,
  CartesianGrid,
  XAxis,
  YAxis,
} from 'recharts'

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'

import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from '@/components/ui/chart'

const chartConfig = {
  count: {
    label: 'Maintenance',
    color: 'var(--chart-4)',
  },
} satisfies ChartConfig

type MaintenanceStatusChartProps = {
  data: Record<string, number>
}

export const MaintenanceStatusChart = ({
  data,
}: MaintenanceStatusChartProps) => {
  const chartData = Object.entries(data).map(([status, count]) => ({
    status: status.replace('_', ' '),
    count,
  }))

  return (
    <Card>
      <CardHeader>
        <CardTitle>Maintenance Status</CardTitle>
        <CardDescription>
          Distribution of maintenance records by status.
        </CardDescription>
      </CardHeader>

      <CardContent>
        <ChartContainer config={chartConfig} className="h-[300px] w-full">
          <BarChart
            accessibilityLayer
            data={chartData}
            margin={{ top: 12, right: 12, bottom: 0, left: 0 }}
          >
            <CartesianGrid vertical={false} />

            <XAxis
              dataKey="status"
              tickLine={false}
              axisLine={false}
              tickMargin={10}
            />

            <YAxis allowDecimals={false} width={32} />

            <ChartTooltip content={<ChartTooltipContent />} />

            <Bar
              dataKey="count"
              fill="var(--color-count)"
              radius={4}
            />
          </BarChart>
        </ChartContainer>
      </CardContent>
    </Card>
  )
}
