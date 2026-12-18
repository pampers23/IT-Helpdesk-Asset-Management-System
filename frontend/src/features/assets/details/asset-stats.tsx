import { CalendarPlus, Gauge, Timer, UserRound } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { cn } from '@/lib/utils'
import { formatLabel, timeAgo } from './lib'
import { conditionTones } from './styles'
import { Avatar, Caption, IconTile } from './ui'
import type { Asset } from './types'

function StatTile({
  icon,
  label,
  hint,
  leading,
  children,
}: {
  icon?: LucideIcon
  label: string
  hint?: string
  leading?: React.ReactNode
  children: React.ReactNode
}) {
  return (
    <div className="bg-card hover:border-foreground/15 flex items-center gap-3.5 rounded-2xl border p-4 shadow-sm transition-colors">
      {leading ?? (icon && <IconTile icon={icon} />)}
      <div className="min-w-0">
        <Caption>{label}</Caption>
        <div className="mt-0.5 truncate text-sm font-semibold">{children}</div>
        {hint && (
          <p className="text-muted-foreground truncate text-xs">{hint}</p>
        )}
      </div>
    </div>
  )
}

export function AssetStats({ asset }: { asset: Asset }) {
  const tone = asset.condition ? conditionTones[asset.condition] : undefined

  return (
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      <StatTile
        label="Assigned to"
        icon={UserRound}
        leading={
          asset.assignedTo ? (
            <Avatar
              firstName={asset.assignedTo.firstName}
              lastName={asset.assignedTo.lastName}
              className="size-10 text-sm"
            />
          ) : undefined
        }
      >
        {asset.assignedTo ? (
          `${asset.assignedTo.firstName} ${asset.assignedTo.lastName}`
        ) : (
          <span className="text-muted-foreground font-normal">Unassigned</span>
        )}
      </StatTile>

      <StatTile icon={Gauge} label="Condition">
        {asset.condition ? (
          <span className={cn(tone)}>{formatLabel(asset.condition)}</span>
        ) : (
          <span className="text-muted-foreground font-normal">Not set</span>
        )}
      </StatTile>

      <StatTile
        icon={Timer}
        label="In inventory"
        hint={`Added ${new Date(asset.createdAt).toLocaleDateString()}`}
      >
        {timeAgo(asset.createdAt)}
      </StatTile>

      <StatTile
        icon={CalendarPlus}
        label="Last updated"
        hint={new Date(asset.updatedAt).toLocaleDateString()}
      >
        {timeAgo(asset.updatedAt)}
      </StatTile>
    </div>
  )
}