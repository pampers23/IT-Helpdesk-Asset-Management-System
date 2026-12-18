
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
    label: 'Assets',
    color: 'var(--chart-3)',
  },
} satisfies ChartConfig

type AssetStatusChartProps = {
  data: Record<string, number>
}

export const AssetStatusChart = ({
  data,
}: AssetStatusChartProps) => {
  const chartData = Object.entries(data).map(([status, count]) => ({
    status: status.replace('_', ' '),
    count,
  }))

  return (
    <Card>
      <CardHeader>
        <CardTitle>Asset Status</CardTitle>
        <CardDescription>
          Distribution of registered IT assets by status.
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
