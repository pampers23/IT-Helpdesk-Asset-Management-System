import { useState } from 'react'
import { toast } from 'sonner'
import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { useAssignMaintenance, useTechnicians } from '../use-maintenance'
import { PickerList } from './picker-list'
import { Avatar } from './ui'
import type { MaintenanceRecord } from './types'

export function AssignTechnicianDialog({
  record,
  open,
  onOpenChange,
}: {
  record: MaintenanceRecord
  open: boolean
  onOpenChange: (open: boolean) => void
}) {
  const [technicianId, setTechnicianId] = useState<number | null>(
    record.assignedToId ?? null,
  )

  // Only admins can open this dialog, so the query is always enabled here.
  const { data: technicians, isLoading, isError } = useTechnicians(true)
  const assignMaintenance = useAssignMaintenance()

  const isReassign = Boolean(record.assignedToId)
  const unchanged = technicianId === record.assignedToId

  const handleAssign = () => {
    if (technicianId === null) return

    assignMaintenance.mutate(
      { id: record.id, assignedToId: technicianId },
      {
        onSuccess: () => {
          toast.success('Technician assigned successfully.')
          onOpenChange(false)
        },
        onError: (error) => {
          console.error('Failed to assign technician:', error)
          toast.error('Failed to assign technician.')
        },
      },
    )
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>{isReassign ? 'Reassign technician' : 'Assign technician'}</DialogTitle>
          <DialogDescription>
            Choose an active IT technician for{' '}
            <span className="text-foreground font-medium">{record.asset.name}</span>{' '}
            ({record.asset.assetTag}).
          </DialogDescription>
        </DialogHeader>

        <PickerList
          items={(technicians ?? []).map((technician) => ({
            id: technician.id,
            title: `${technician.firstName} ${technician.lastName}`,
            subtitle: technician.id === record.assignedToId ? 'Currently assigned' : undefined,
            leading: (
              <Avatar
                firstName={technician.firstName}
                lastName={technician.lastName}
                className="size-9"
              />
            ),
          }))}
          selectedId={technicianId}
          onSelect={setTechnicianId}
          isLoading={isLoading}
          isError={isError}
          disabled={assignMaintenance.isPending}
          searchPlaceholder="Search technicians..."
          emptyText="No active technicians found."
          errorText="Failed to load technicians."
        />

        <DialogFooter>
          <Button
            type="button"
            variant="outline"
            onClick={() => onOpenChange(false)}
            disabled={assignMaintenance.isPending}
          >
            Cancel
          </Button>
          <Button
            type="button"
            onClick={handleAssign}
            disabled={
              technicianId === null ||
              unchanged ||
              isLoading ||
              assignMaintenance.isPending
            }
          >
            {assignMaintenance.isPending ? 'Assigning...' : 'Assign technician'}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}