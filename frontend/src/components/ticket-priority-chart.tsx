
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
    label: 'Tickets',
    color: 'var(--chart-2)',
  },
} satisfies ChartConfig

type TicketPriorityChartProps = {
  data: Record<string, number>
}

export const TicketPriorityChart = ({
  data,
}: TicketPriorityChartProps) => {
  const chartData = Object.entries(data).map(([priority, count]) => ({
    priority,
    count,
  }))

  return (
    <Card>
      <CardHeader>
        <CardTitle>Ticket Priority</CardTitle>
        <CardDescription>
          Distribution of tickets by priority level.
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
              dataKey="priority"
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
