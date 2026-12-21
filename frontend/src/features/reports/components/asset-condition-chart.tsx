import { Gauge } from 'lucide-react'
import { BreakdownBars } from './breakdown-bars'
import { ChartCard, EmptyChart } from './chart-card'
import { chartColors, formatLabel } from './chart-utils'

// Condition names are a guess; anything else uses the palette.
const conditionColors: Record<string, string> = {
  NEW: '#10b981',
  GOOD: '#22c55e',
  FAIR: '#f59e0b',
  POOR: '#f97316',
  DAMAGED: '#ef4444',
}

export const AssetConditionChart = ({
  data,
}: {
  data: Record<string, number>
}) => {
  const items = Object.entries(data)
    .map(([condition, value], index) => ({
      label: formatLabel(condition),
      value,
      color: conditionColors[condition] ?? chartColors[index % chartColors.length],
    }))
    .sort((a, b) => b.value - a.value)

  const total = items.reduce((sum, item) => sum + item.value, 0)

  return (
    <ChartCard
      icon={Gauge}
      title="Asset condition"
      description="Assets by their current physical condition."
      total={total}
      totalLabel="assets"
    >
      {total === 0 ? <EmptyChart /> : <BreakdownBars items={items} />}
    </ChartCard>
  )
}