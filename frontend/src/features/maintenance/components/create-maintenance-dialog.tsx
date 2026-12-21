import { useState } from 'react'
import { toast } from 'sonner'
import { Package, Search, Wrench } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { useAvailableAssets } from '@/features/assets/use-assets'
import { cn } from '@/lib/utils'
import { useCreateMaintenance } from '../use-maintenance'
import { PickerList } from './picker-list'

type MaintenanceType = 'INSPECTION' | 'REPAIR'

const typeOptions: {
  value: MaintenanceType
  label: string
  description: string
  icon: LucideIcon
}[] = [
  {
    value: 'INSPECTION',
    label: 'Inspection',
    description: 'Routine check or diagnosis',
    icon: Search,
  },
  {
    value: 'REPAIR',
    label: 'Repair',
    description: 'Fix a known problem',
    icon: Wrench,
  },
]

function FieldLabel({ htmlFor, children }: { htmlFor?: string; children: React.ReactNode }) {
  return (
    <label htmlFor={htmlFor} className="text-sm font-medium">
      {children}
    </label>
  )
}

export function CreateMaintenanceDialog({
  open,
  onOpenChange,
}: {
  open: boolean
  onOpenChange: (open: boolean) => void
}) {
  const [assetId, setAssetId] = useState<number | null>(null)
  const [type, setType] = useState<MaintenanceType>('INSPECTION')
  const [description, setDescription] = useState('')
  const [scheduledAt, setScheduledAt] = useState('')

  const { data: assets, isLoading, isError } = useAvailableAssets()
  const createMaintenance = useCreateMaintenance()

  const canSubmit =
    assetId !== null && description.trim() !== '' && !createMaintenance.isPending

  const handleCreate = () => {
    if (assetId === null || !description.trim()) return

    createMaintenance.mutate(
      {
        assetId,
        type,
        description: description.trim(),
        ...(scheduledAt && {
          scheduledAt: new Date(`${scheduledAt}T00:00:00`).toISOString(),
        }),
      },
      {
        onSuccess: () => {
          toast.success('Maintenance record created successfully.')
          onOpenChange(false)
        },
        onError: (error) => {
          console.error('Failed to create maintenance:', error)
          toast.error('Failed to create maintenance record.')
        },
      },
    )
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>Create maintenance</DialogTitle>
          <DialogDescription>
            Create a maintenance record for an organization asset.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-5">
          <div className="space-y-2">
            <FieldLabel>Asset</FieldLabel>
            <PickerList
              items={(assets ?? []).map((asset) => ({
                id: asset.id,
                title: asset.name,
                subtitle: asset.assetTag,
                leading: (
                  <div className="bg-muted text-muted-foreground ring-border flex size-9 shrink-0 items-center justify-center rounded-lg ring-1 ring-inset">
                    <Package className="size-4" />
                  </div>
                ),
              }))}
              selectedId={assetId}
              onSelect={setAssetId}
              isLoading={isLoading}
              isError={isError}
              disabled={createMaintenance.isPending}
              searchPlaceholder="Search by name or asset tag..."
              emptyText="No available assets."
              errorText="Failed to load assets."
              maxHeightClass="max-h-44"
            />
          </div>

          <div className="space-y-2">
            <FieldLabel>Maintenance type</FieldLabel>
            <div className="grid grid-cols-2 gap-3">
              {typeOptions.map((option) => {
                const Icon = option.icon
                const selected = type === option.value
                return (
                  <button
                    key={option.value}
                    type="button"
                    onClick={() => setType(option.value)}
                    className={cn(
                      'flex items-center gap-3 rounded-xl border p-3 text-left transition-colors outline-none',
                      'hover:bg-accent focus-visible:ring-ring/50 focus-visible:ring-[3px]',
                      selected && 'bg-primary/10 border-primary/40 ring-primary/30 ring-1 ring-inset',
                    )}
                  >
                    <div
                      className={cn(
                        'flex size-9 shrink-0 items-center justify-center rounded-lg',
                        selected
                          ? 'bg-primary text-primary-foreground'
                          : 'bg-muted text-muted-foreground',
                      )}
                    >
                      <Icon className="size-4" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-sm font-medium">{option.label}</p>
                      <p className="text-muted-foreground text-xs">
                        {option.description}
                      </p>
                    </div>
                  </button>
                )
              })}
            </div>
          </div>

          <div className="space-y-2">
            <FieldLabel htmlFor="maintenance-description">Description</FieldLabel>
            <Textarea
              id="maintenance-description"
              placeholder="Describe the maintenance issue or required inspection..."
              value={description}
              onChange={(event) => setDescription(event.target.value)}
              rows={4}
            />
          </div>

          <div className="space-y-2">
            <FieldLabel htmlFor="maintenance-scheduled">
              Scheduled date <span className="text-muted-foreground font-normal">(optional)</span>
            </FieldLabel>
            <Input
              id="maintenance-scheduled"
              type="date"
              value={scheduledAt}
              onChange={(event) => setScheduledAt(event.target.value)}
            />
          </div>
        </div>

        <DialogFooter>
          <Button
            type="button"
            variant="outline"
            onClick={() => onOpenChange(false)}
            disabled={createMaintenance.isPending}
          >
            Cancel
          </Button>
          <Button type="button" onClick={handleCreate} disabled={!canSubmit}>
            {createMaintenance.isPending ? 'Creating...' : 'Create maintenance'}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}