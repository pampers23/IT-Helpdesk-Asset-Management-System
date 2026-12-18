import { useNavigate, useParams } from 'react-router-dom'
import { toast } from 'sonner'
import {
  ArrowLeft,
  ArrowRight,
  Barcode,
  Building2,
  CalendarPlus,
  ChevronRight,
  Copy,
  Cpu,
  FileText,
  Gauge,
  History,
  Package,
  RefreshCw,
  Tag,
  Timer,
  TriangleAlert,
  UserCheck,
  UserMinus,
  UserRound,
} from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { useAsset, useAssetHistory } from '@/features/assets/use-assets'
import { cn } from '@/lib/utils'

type StatusStyle = { badge: string; dot: string; accent: string; glow: string }

const statusStyles: Record<string, StatusStyle> = {
  AVAILABLE: {
    badge: 'bg-emerald-500/10 text-emerald-700 ring-emerald-600/20 dark:text-emerald-300 dark:ring-emerald-400/25',
    dot: 'bg-emerald-500',
    accent: 'from-emerald-500 via-emerald-400/40 to-transparent',
    glow: 'bg-emerald-500/20',
  },
  ASSIGNED: {
    badge: 'bg-sky-500/10 text-sky-700 ring-sky-600/20 dark:text-sky-300 dark:ring-sky-400/25',
    dot: 'bg-sky-500',
    accent: 'from-sky-500 via-sky-400/40 to-transparent',
    glow: 'bg-sky-500/20',
  },
  MAINTENANCE: {
    badge: 'bg-amber-500/10 text-amber-700 ring-amber-600/25 dark:text-amber-300 dark:ring-amber-400/25',
    dot: 'bg-amber-500',
    accent: 'from-amber-500 via-amber-400/40 to-transparent',
    glow: 'bg-amber-500/20',
  },
  RETIRED: {
    badge: 'bg-zinc-500/10 text-zinc-600 ring-zinc-500/20 dark:text-zinc-400 dark:ring-zinc-400/20',
    dot: 'bg-zinc-400',
    accent: 'from-zinc-400 via-zinc-300/30 to-transparent',
    glow: 'bg-zinc-400/20',
  },
}
const fallbackStyle = statusStyles.RETIRED

// Condition names are a guess; unknown values fall back to a neutral tone.
const conditionTones: Record<string, string> = {
  NEW: 'text-emerald-600 dark:text-emerald-400',
  GOOD: 'text-emerald-600 dark:text-emerald-400',
  FAIR: 'text-amber-600 dark:text-amber-400',
  POOR: 'text-orange-600 dark:text-orange-400',
  DAMAGED: 'text-rose-600 dark:text-rose-400',
}

const historyConfig: Record<string, { label: string; icon: LucideIcon; tile: string }> = {
  ASSIGNED: {
    label: 'Asset assigned',
    icon: UserCheck,
    tile: 'bg-sky-500/10 text-sky-600 ring-sky-600/20 dark:text-sky-300',
  },
  UNASSIGNED: {
    label: 'Asset unassigned',
    icon: UserMinus,
    tile: 'bg-rose-500/10 text-rose-600 ring-rose-600/20 dark:text-rose-300',
  },
  STATUS_CHANGED: {
    label: 'Status changed',
    icon: RefreshCw,
    tile: 'bg-violet-500/10 text-violet-600 ring-violet-600/20 dark:text-violet-300',
  },
}

function formatLabel(value: string) {
  return value.replaceAll('_', ' ').toLowerCase().replace(/^\w/, (c) => c.toUpperCase())
}

function getInitials(firstName: string, lastName: string) {
  return `${firstName[0] ?? ''}${lastName[0] ?? ''}`.toUpperCase()
}

function timeAgo(dateString: string) {
  const seconds = Math.floor((Date.now() - new Date(dateString).getTime()) / 1000)
  const units: [number, Intl.RelativeTimeFormatUnit][] = [
    [60 * 60 * 24 * 365, 'year'],
    [60 * 60 * 24 * 30, 'month'],
    [60 * 60 * 24 * 7, 'week'],
    [60 * 60 * 24, 'day'],
    [60 * 60, 'hour'],
    [60, 'minute'],
  ]
  const rtf = new Intl.RelativeTimeFormat('en', { numeric: 'auto' })
  for (const [size, unit] of units) {
    if (seconds >= size) return rtf.format(-Math.floor(seconds / size), unit)
  }
  return 'just now'
}

function copyToClipboard(text: string, label: string) {
  navigator.clipboard
    .writeText(text)
    .then(() => toast.success(`${label} copied`))
    .catch(() => toast.error('Could not copy'))
}

function StatusBadge({ value }: { value: string }) {
  const style = statusStyles[value] ?? fallbackStyle
  return (
    <Badge
      variant="secondary"
      className={cn('gap-1.5 rounded-full border-0 px-2.5 font-medium ring-1 ring-inset', style.badge)}
    >
      <span className={cn('size-1.5 rounded-full', style.dot)} />
      {formatLabel(value)}
    </Badge>
  )
}

function Avatar({
  firstName,
  lastName,
  className,
}: {
  firstName: string
  lastName: string
  className?: string
}) {
  return (
    <div
      className={cn(
        'from-primary/25 to-primary/5 text-primary ring-primary/20 flex size-9 shrink-0 items-center justify-center rounded-full bg-gradient-to-br text-xs font-semibold ring-1 ring-inset',
        className,
      )}
    >
      {getInitials(firstName, lastName)}
    </div>
  )
}

function IconTile({ icon: Icon, className }: { icon: LucideIcon; className?: string }) {
  return (
    <div
      className={cn(
        'bg-muted/70 text-muted-foreground ring-border flex size-10 shrink-0 items-center justify-center rounded-xl ring-1 ring-inset',
        className,
      )}
    >
      <Icon className="size-4" />
    </div>
  )
}

function Caption({ children }: { children: React.ReactNode }) {
  return (
    <p className="text-muted-foreground text-[11px] font-medium tracking-wider uppercase">
      {children}
    </p>
  )
}

function StatTile({
  icon,
  label,
  children,
  hint,
}: {
  icon: LucideIcon
  label: string
  children: React.ReactNode
  hint?: string
}) {
  return (
    <div className="bg-card flex items-center gap-3.5 rounded-2xl border p-4 shadow-sm">
      <IconTile icon={icon} />
      <div className="min-w-0">
        <Caption>{label}</Caption>
        <div className="mt-0.5 truncate text-sm font-semibold">{children}</div>
        {hint && <p className="text-muted-foreground truncate text-xs">{hint}</p>}
      </div>
    </div>
  )
}

function Spec({
  icon: Icon,
  label,
  children,
  copyValue,
}: {
  icon: LucideIcon
  label: string
  children: React.ReactNode
  copyValue?: string
}) {
  return (
    <div className="group bg-card flex min-w-0 items-center gap-3 px-5 py-4">
      <Icon className="text-muted-foreground size-4 shrink-0" />
      <div className="min-w-0 flex-1">
        <Caption>{label}</Caption>
        <div className="mt-0.5 truncate text-sm font-medium">{children}</div>
      </div>
      {copyValue && (
        <button
          type="button"
          onClick={() => copyToClipboard(copyValue, label)}
          aria-label={`Copy ${label}`}
          className="text-muted-foreground hover:bg-muted hover:text-foreground rounded-md p-1.5 opacity-0 transition group-hover:opacity-100 focus-visible:opacity-100"
        >
          <Copy className="size-3.5" />
        </button>
      )}
    </div>
  )
}

function Card({
  icon,
  title,
  description,
  children,
}: {
  icon: LucideIcon
  title: string
  description?: string
  children: React.ReactNode
}) {
  return (
    <section className="bg-card overflow-hidden rounded-2xl border shadow-sm">
      <div className="flex items-center gap-3 border-b px-6 py-4">
        <IconTile icon={icon} className="size-9" />
        <div>
          <h2 className="text-sm font-semibold">{title}</h2>
          {description && <p className="text-muted-foreground text-xs">{description}</p>}
        </div>
      </div>
      <div className="p-6">{children}</div>
    </section>
  )
}

export const AssetDetails = () => {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()

  const assetId = Number(id)
  const { data: asset, isLoading, isError } = useAsset(assetId)
  const {
    data: history,
    isLoading: isHistoryLoading,
    isError: isHistoryError,
  } = useAssetHistory(assetId)

  if (isLoading) {
    return (
      <div className="space-y-6">
        <div className="bg-muted h-9 w-24 animate-pulse rounded-md" />
        <div className="bg-muted h-44 animate-pulse rounded-3xl" />
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="bg-muted h-20 animate-pulse rounded-2xl" />
          ))}
        </div>
        <div className="bg-muted h-48 animate-pulse rounded-2xl" />
      </div>
    )
  }

  if (isError || !asset) {
    return (
      <div className="mx-auto flex max-w-md flex-col items-center gap-4 py-16 text-center">
        <div className="bg-destructive/10 text-destructive ring-destructive/20 flex size-12 items-center justify-center rounded-full ring-1 ring-inset">
          <TriangleAlert className="size-6" />
        </div>
        <div className="space-y-1">
          <h1 className="text-lg font-semibold">Asset unavailable</h1>
          <p className="text-muted-foreground text-sm">
            The asset may not exist or you may not have permission to view it.
          </p>
        </div>
        <Button variant="outline" onClick={() => navigate('/assets')}>
          <ArrowLeft className="size-4" />
          Back to assets
        </Button>
      </div>
    )
  }

  const heroStyle = statusStyles[asset.status] ?? fallbackStyle
  const conditionTone = asset.condition ? conditionTones[asset.condition] : undefined

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between gap-4">
        <Button variant="outline" size="sm" onClick={() => navigate('/assets')}>
          <ArrowLeft className="size-4" />
          Back
        </Button>

        <nav className="text-muted-foreground flex items-center gap-1 text-sm">
          <button
            onClick={() => navigate('/assets')}
            className="hover:text-foreground transition-colors"
          >
            Assets
          </button>
          <ChevronRight className="size-3.5" />
          <span className="text-foreground font-medium">{asset.assetTag}</span>
        </nav>
      </div>

      {/* Hero */}
      <header className="bg-card relative overflow-hidden rounded-3xl border shadow-sm">
        <div className={cn('absolute inset-x-0 top-0 h-1 bg-gradient-to-r', heroStyle.accent)} />
        <div
          className={cn(
            'pointer-events-none absolute -top-24 -right-24 size-72 rounded-full blur-3xl',
            heroStyle.glow,
          )}
        />
        <div className="from-primary/[0.05] pointer-events-none absolute inset-0 bg-gradient-to-br to-transparent" />

        <div className="relative flex flex-col gap-6 p-7 md:flex-row md:items-center md:justify-between">
          <div className="flex min-w-0 items-center gap-5">
            <div className="from-primary/25 to-primary/5 text-primary ring-primary/20 flex size-20 shrink-0 items-center justify-center rounded-3xl bg-gradient-to-br shadow-inner ring-1 ring-inset">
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
            </div>
          </div>

          <div className="bg-background/60 flex shrink-0 items-center gap-3 rounded-2xl border p-3 pr-5 backdrop-blur">
            {asset.assignedTo ? (
              <>
                <Avatar
                  firstName={asset.assignedTo.firstName}
                  lastName={asset.assignedTo.lastName}
                  className="size-11 text-sm"
                />
                <div>
                  <Caption>Assigned to</Caption>
                  <p className="text-sm font-semibold">
                    {asset.assignedTo.firstName} {asset.assignedTo.lastName}
                  </p>
                </div>
              </>
            ) : (
              <>
                <div className="bg-muted ring-border text-muted-foreground flex size-11 items-center justify-center rounded-full ring-1 ring-inset">
                  <UserRound className="size-5" />
                </div>
                <div>
                  <Caption>Assigned to</Caption>
                  <p className="text-muted-foreground text-sm">Unassigned</p>
                </div>
              </>
            )}
          </div>
        </div>
      </header>

      {/* Stat tiles */}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatTile icon={RefreshCw} label="Status">
          <StatusBadge value={asset.status} />
        </StatTile>
        <StatTile icon={Gauge} label="Condition">
          {asset.condition ? (
            <span className={cn(conditionTone)}>{formatLabel(asset.condition)}</span>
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

      {/* Specifications */}
      <section className="bg-card overflow-hidden rounded-2xl border shadow-sm">
        <div className="flex items-center gap-3 border-b px-6 py-4">
          <IconTile icon={Cpu} className="size-9" />
          <h2 className="text-sm font-semibold">Specifications</h2>
        </div>
        <dl className="bg-border grid gap-px sm:grid-cols-2 lg:grid-cols-4">
          <Spec icon={Tag} label="Category">
            {formatLabel(asset.category)}
          </Spec>
          <Spec icon={Building2} label="Brand">
            {asset.brand || <span className="text-muted-foreground font-normal">N/A</span>}
          </Spec>
          <Spec icon={Cpu} label="Model">
            {asset.model || <span className="text-muted-foreground font-normal">N/A</span>}
          </Spec>
          <Spec icon={Barcode} label="Serial number" copyValue={asset.serialNumber || undefined}>
            {asset.serialNumber ? (
              <span className="font-mono text-xs">{asset.serialNumber}</span>
            ) : (
              <span className="text-muted-foreground font-normal">N/A</span>
            )}
          </Spec>
        </dl>
      </section>

      {/* Description */}
      <Card icon={FileText} title="Description">
        <p className="max-w-4xl text-sm leading-7 whitespace-pre-wrap">
          {asset.description || (
            <span className="text-muted-foreground">No description available.</span>
          )}
        </p>
      </Card>

      {/* History */}
      <Card
        icon={History}
        title="Asset history"
        description="A record of changes and activities associated with this asset."
      >
        {isHistoryLoading ? (
          <div className="space-y-3">
            {Array.from({ length: 3 }).map((_, i) => (
              <div key={i} className="bg-muted h-14 animate-pulse rounded-xl" />
            ))}
          </div>
        ) : isHistoryError ? (
          <p className="text-destructive text-sm">Failed to load asset history.</p>
        ) : !history || history.length === 0 ? (
          <div className="text-muted-foreground py-8 text-center">
            <History className="mx-auto mb-2 size-8 opacity-50" />
            <p className="text-sm">No history available for this asset.</p>
          </div>
        ) : (
          <ul className="space-y-3">
            {history.map((item) => {
              const config = historyConfig[item.action] ?? {
                label: formatLabel(item.action),
                icon: History,
                tile: 'bg-muted text-muted-foreground ring-border',
              }
              const Icon = config.icon

              return (
                <li
                  key={item.id}
                  className="hover:bg-muted/40 flex flex-col gap-3 rounded-xl border p-3.5 transition-colors md:flex-row md:items-center"
                >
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
                    <span className="block">{new Date(item.createdAt).toLocaleDateString()}</span>
                  </time>
                </li>
              )
            })}
          </ul>
        )}
      </Card>
    </div>
  )
}