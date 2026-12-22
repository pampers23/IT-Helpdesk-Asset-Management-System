import { Package } from 'lucide-react'
import {
  assetStatusOrder,
  ChartPanel,
  EmptyChart,
  LegendRows,
  SegmentedBar,
  toSlices,
} from './chart-shell'

export const AssetStatusChart = ({ data }: { data: Record<string, number> }) => {
  const slices = toSlices(data, assetStatusOrder)
  const total = slices.reduce((sum, s) => sum + s.value, 0)

  return (
    <ChartPanel
      icon={Package}
      title="Asset status"
      description="Distribution of registered IT assets by status."
      badge={`${total} assets`}
    >
      {total === 0 ? (
        <EmptyChart />
      ) : (
        <div className="space-y-6">
          <SegmentedBar slices={slices} />
          <LegendRows slices={slices} />
        </div>
      )}
    </ChartPanel>
  )
}