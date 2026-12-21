import { useState } from 'react'
import { toast } from 'sonner'
import { Button } from '@/components/ui/button'
import { Textarea } from '@/components/ui/textarea'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { cn } from '@/lib/utils'
import { useUpdateMaintenanceStatus } from '../use-maintenance'
import { statusOptions } from './constants'
import type { EditableStatus } from './constants'
import { nextStatuses } from './lib'
import { StatusBadge } from './ui'
import type { MaintenanceRecord } from './types'

export function UpdateStatusDialog({
  record,
  open,
  onOpenChange,
}: {
  record: MaintenanceRecord
  open: boolean
  onOpenChange: (open: boolean) => void
}) {
  const options = nextStatuses(record.status)
  const [status, setStatus] = useState<EditableStatus>(options[0])
  const [resolutionNotes, setResolutionNotes] = useState('')
  const updateMaintenance = useUpdateMaintenanceStatus()

  const needsNotes = status === 'COMPLETED'
  const canSubmit =
    !updateMaintenance.isPending && (!needsNotes || resolutionNotes.trim() !== '')

  const handleUpdate = () => {
    if (needsNotes && !resolutionNotes.trim()) {
      toast.error('Please provide resolution notes before completing maintenance.')
      return
    }

    updateMaintenance.mutate(
      {
        id: record.id,
        payload: {
          status,
          ...(needsNotes && { resolutionNotes: resolutionNotes.trim() }),
        },
      },
      {
        onSuccess: () => {
          toast.success('Maintenance status updated successfully.')
          onOpenChange(false)
        },
        onError: (error) => {
          console.error('Failed to update maintenance status:', error)
          toast.error('Failed to update maintenance status.')
        },
      },
    )
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Update status</DialogTitle>
          <DialogDescription>
            {record.asset.name} ({record.asset.assetTag})
          </DialogDescription>
        </DialogHeader>

        <div className="flex items-center gap-2 text-sm">
          <span className="text-muted-foreground">Current status</span>
          <StatusBadge value={record.status} />
        </div>

        <div className="space-y-2" role="radiogroup" aria-label="New status">
          {options.map((value) => {
            const option = statusOptions[value]
            const Icon = option.icon
            const selected = status === value
            return (
              <button
                key={value}
                type="button"
                role="radio"
                aria-checked={selected}
                onClick={() => setStatus(value)}
                disabled={updateMaintenance.isPending}
                className={cn(
                  'flex w-full items-center gap-3 rounded-xl border p-3 text-left transition-colors outline-none',
                  'hover:bg-accent focus-visible:ring-ring/50 focus-visible:ring-[3px]',
                  selected && 'bg-primary/10 border-primary/40 ring-primary/30 ring-1 ring-inset',
                )}
              >
                <div
                  className={cn(
                    'flex size-9 shrink-0 items-center justify-center rounded-lg',
                    option.tone,
                  )}
                >
                  <Icon className="size-4" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-medium">{option.label}</p>
                  <p className="text-muted-foreground text-xs">{option.description}</p>
                </div>
                <span
                  className={cn(
                    'flex size-4 shrink-0 items-center justify-center rounded-full border',
                    selected && 'border-primary',
                  )}
                >
                  {selected && <span className="bg-primary size-2 rounded-full" />}
                </span>
              </button>
            )
          })}
        </div>

        {needsNotes && (
          <div className="space-y-2">
            <label htmlFor="resolution-notes" className="text-sm font-medium">
              Resolution notes
            </label>
            <Textarea
              id="resolution-notes"
              placeholder="Describe the work performed and the result..."
              value={resolutionNotes}
              onChange={(event) => setResolutionNotes(event.target.value)}
              rows={4}
            />
          </div>
        )}

        <DialogFooter>
          <Button
            type="button"
            variant="outline"
            onClick={() => onOpenChange(false)}
            disabled={updateMaintenance.isPending}
          >
            Cancel
          </Button>
          <Button type="button" onClick={handleUpdate} disabled={!canSubmit}>
            {updateMaintenance.isPending ? 'Saving...' : 'Save changes'}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}