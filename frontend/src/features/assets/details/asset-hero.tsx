
import { Archive, Copy, Package, Pencil, UserPlus, UserMinus } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import { copyToClipboard, formatLabel } from './lib'
import { fallbackStatusStyle, statusStyles } from './styles'
import { StatusBadge } from './ui'
import type { Asset } from './types'

export function AssetHero({
  asset,
  canRetire,
  isRetiring,
  onEdit,
  onRetire,
  onAssign,
  onUnassign,
}: {
  asset: Asset
  canRetire: boolean
  isRetiring: boolean
  onEdit: () => void
  onRetire: () => void
  onAssign: () => void
  onUnassign: () => void
}) {
  const style = statusStyles[asset.status] ?? fallbackStatusStyle

  return (
    <header className="bg-card relative overflow-hidden rounded-3xl border shadow-sm">
      <div
        className={cn(
          'absolute inset-x-0 top-0 h-1 bg-linear-to-r',
          style.accent,
        )}
      />
      <div
        className={cn(
          'pointer-events-none absolute -top-24 -right-24 size-72 rounded-full blur-3xl',
          style.glow,
        )}
      />
      <div className="from-primary/5 pointer-events-none absolute inset-0 bg-linear-to-br to-transparent" />

      <div className="relative flex flex-col gap-6 p-7 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex min-w-0 items-center gap-5">
          <div className="from-primary/25 to-primary/5 text-primary ring-primary/20 flex size-20 shrink-0 items-center justify-center rounded-3xl bg-linear-to-br shadow-inner ring-1 ring-inset">
            <Package className="size-10" />
          </div>

          <div className="min-w-0 space-y-2.5">
            <div className="flex flex-wrap items-center gap-2">
              <StatusBadge value={asset.status} />
              <span className="text-muted-foreground text-xs">
                {formatLabel(asset.category)}
              </span>
            </div>
            <h1 className="truncate text-3xl font-bold tracking-tight md:text-4xl">
              {asset.name}
            </h1>
            <button
              type="button"
              onClick={() => copyToClipboard(asset.assetTag, 'Asset tag')}
              className="bg-muted/70 text-muted-foreground ring-border hover:text-foreground inline-flex items-center gap-1.5 rounded-md px-2 py-1 font-mono text-xs font-medium ring-1 ring-inset transition-colors"
            >
              {asset.assetTag}
              <Copy className="size-3" />
            </button>

            {asset.assignedTo && (
              <p className="text-muted-foreground text-sm">
                Assigned to:{' '}
                <span className="text-foreground font-medium">
                  {asset.assignedTo.firstName} {asset.assignedTo.lastName}
                </span>
              </p>
            )}
          </div>
        </div>

        <div className="flex shrink-0 flex-wrap gap-2">
          {asset.status === 'AVAILABLE' && (
            <Button onClick={onAssign}>
              <UserPlus className="size-4" />
              Assign asset
            </Button>
          )}

          {asset.status === 'ASSIGNED' && (
            <Button variant="outline" onClick={onUnassign}>
              <UserMinus className="size-4" />
              Unassign
            </Button>
          )}

          <Button onClick={onEdit}>
            <Pencil className="size-4" />
            Edit asset
          </Button>

          {canRetire && (
            <Button
              variant="outline"
              onClick={onRetire}
              disabled={isRetiring}
              className="text-destructive hover:text-destructive"
            >
              <Archive className="size-4" />
              {isRetiring ? 'Retiring...' : 'Retire'}
            </Button>
          )}
        </div>
      </div>
    </header>
  )
}
