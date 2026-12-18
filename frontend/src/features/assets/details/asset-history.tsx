import { ArrowRight, History } from 'lucide-react'
import { cn } from '@/lib/utils'
import { formatLabel, timeAgo } from './lib'
import { historyConfig } from './styles'
import { Avatar, SectionCard, StatusBadge } from './ui'
import type { AssetHistoryItem } from './types'

function HistoryRow({ item }: { item: AssetHistoryItem }) {
  const config = historyConfig[item.action] ?? {
    label: formatLabel(item.action),
    icon: History,
    tile: 'bg-muted text-muted-foreground ring-border',
  }
  const Icon = config.icon

  return (
    <li className="hover:bg-muted/40 flex flex-col gap-3 rounded-xl border p-3.5 transition-colors md:flex-row md:items-center">
      <div className="flex min-w-0 items-center gap-3 md:w-72 md:shrink-0">
        <div
          className={cn(
            'flex size-10 shrink-0 items-center justify-center rounded-xl ring-1 ring-inset',
            config.tile,
          )}
        >
          <Icon className="size-4" />
        </div>
        <div className="min-w-0">
          <p className="text-sm font-semibold">{config.label}</p>
          <p className="text-muted-foreground truncate text-xs">
            by {item.performedBy.firstName} {item.performedBy.lastName}
          </p>
        </div>
      </div>

      <div className="flex min-w-0 flex-1 flex-wrap items-center gap-2">
        {item.action === 'STATUS_CHANGED' && (
          <>
            {item.previousStatus && <StatusBadge value={item.previousStatus} />}
            <ArrowRight className="text-muted-foreground size-3.5" />
            {item.newStatus && <StatusBadge value={item.newStatus} />}
          </>
        )}
        {item.employee && (
          <div className="flex items-center gap-2">
            <Avatar
              firstName={item.employee.firstName}
              lastName={item.employee.lastName}
              className="size-6 text-[10px]"
            />
            <span className="text-sm">
              {item.employee.firstName} {item.employee.lastName}
            </span>
          </div>
        )}
      </div>

      <time
        dateTime={item.createdAt}
        title={new Date(item.createdAt).toLocaleString()}
        className="text-muted-foreground shrink-0 text-xs md:text-right"
      >
        {timeAgo(item.createdAt)}
        <span className="block">
          {new Date(item.createdAt).toLocaleDateString()}
        </span>
      </time>
    </li>
  )
}

export function AssetHistory({
  history,
  isLoading,
  isError,
}: {
  history?: AssetHistoryItem[]
  isLoading: boolean
  isError: boolean
}) {
  return (
    <SectionCard
      icon={History}
      title="Asset history"
      description="A record of changes and activities associated with this asset."
      action={
        history && history.length > 0 ? (
          <span className="bg-muted text-muted-foreground rounded-full px-2.5 py-0.5 text-xs font-medium">
            {history.length} {history.length === 1 ? 'entry' : 'entries'}
          </span>
        ) : undefined
      }
    >
      {isLoading ? (
        <div className="space-y-3">
          {Array.from({ length: 3 }).map((_, i) => (
            <div key={i} className="bg-muted h-14 animate-pulse rounded-xl" />
          ))}
        </div>
      ) : isError ? (
        <p className="text-destructive text-sm">Failed to load asset history.</p>
      ) : !history || history.length === 0 ? (
        <div className="text-muted-foreground py-8 text-center">
          <History className="mx-auto mb-2 size-8 opacity-50" />
          <p className="text-sm">No history available for this asset.</p>
        </div>
      ) : (
        <ul className="space-y-3">
          {history.map((item) => (
            <HistoryRow key={item.id} item={item} />
          ))}
        </ul>
      )}
    </SectionCard>
  )
}