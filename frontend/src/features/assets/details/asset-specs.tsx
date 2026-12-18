import { Barcode, Building2, Copy, Cpu, Tag } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { copyToClipboard, formatLabel } from './lib'
import { Caption, SectionCard } from './ui'
import type { Asset } from './types'

function NotSet() {
  return <span className="text-muted-foreground font-normal">N/A</span>
}

function Spec({
  icon: Icon,
  label,
  copyValue,
  children,
}: {
  icon: LucideIcon
  label: string
  copyValue?: string
  children: React.ReactNode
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

export function AssetSpecs({ asset }: { asset: Asset }) {
  return (
    <SectionCard icon={Cpu} title="Specifications">
      <dl className="bg-border -m-6 grid gap-px sm:grid-cols-2 lg:grid-cols-4">
        <Spec icon={Tag} label="Category">
          {formatLabel(asset.category)}
        </Spec>
        <Spec icon={Building2} label="Brand">
          {asset.brand || <NotSet />}
        </Spec>
        <Spec icon={Cpu} label="Model">
          {asset.model || <NotSet />}
        </Spec>
        <Spec
          icon={Barcode}
          label="Serial number"
          copyValue={asset.serialNumber || undefined}
        >
          {asset.serialNumber ? (
            <span className="font-mono text-xs">{asset.serialNumber}</span>
          ) : (
            <NotSet />
          )}
        </Spec>
      </dl>
    </SectionCard>
  )
}