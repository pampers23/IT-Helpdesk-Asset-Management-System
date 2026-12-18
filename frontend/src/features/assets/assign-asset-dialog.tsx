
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
import { useAssignAsset } from './use-assets'
import { useUsers } from './use-users'

interface AssignAssetDialogProps {
  assetId: number
  assetName: string
  open: boolean
  onOpenChange: (open: boolean) => void
}

export const AssignAssetDialog = ({
  assetId,
  assetName,
  open,
  onOpenChange,
}: AssignAssetDialogProps) => {
  const [assignedToId, setAssignedToId] = useState('')
  const { data: employees, isLoading, isError } = useUsers()
  const assignAsset = useAssignAsset()

  const handleAssign = () => {
    if (!assignedToId) {
      toast.error('Please select an employee.')
      return
    }

    assignAsset.mutate(
      {
        id: assetId,
        assignedToId: Number(assignedToId),
      },
      {
        onSuccess: () => {
          toast.success('Asset assigned successfully!')
          setAssignedToId('')
          onOpenChange(false)
        },
        onError: () => {
          toast.error('Failed to assign asset. Please try again.')
        },
      },
    )
  }

  return (
    <Dialog
      open={open}
      onOpenChange={(nextOpen) => {
        if (!nextOpen) setAssignedToId('')
        onOpenChange(nextOpen)
      }}
    >
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Assign Asset</DialogTitle>
          <DialogDescription>
            Select an employee to assign {assetName} to.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-2 py-2">
          <label htmlFor="employee" className="text-sm font-medium">
            Employee
          </label>

          <select
            id="employee"
            value={assignedToId}
            onChange={(event) => setAssignedToId(event.target.value)}
            disabled={isLoading || isError || assignAsset.isPending}
            className="border-input bg-background h-10 w-full rounded-md border px-3 text-sm"
          >
            <option value="">
              {isLoading ? 'Loading employees...' : 'Select an employee'}
            </option>

            {employees?.map((employee) => (
              <option key={employee.id} value={employee.id}>
                {employee.firstName} {employee.lastName} ({employee.email})
              </option>
            ))}
          </select>

          {isError && (
            <p className="text-destructive text-sm">
              Failed to load employees.
            </p>
          )}

          {!isLoading && !isError && employees?.length === 0 && (
            <p className="text-muted-foreground text-sm">
              No active employees available.
            </p>
          )}
        </div>

        <DialogFooter>
          <Button
            variant="outline"
            onClick={() => onOpenChange(false)}
            disabled={assignAsset.isPending}
          >
            Cancel
          </Button>

          <Button
            onClick={handleAssign}
            disabled={
              !assignedToId ||
              isLoading ||
              isError ||
              assignAsset.isPending
            }
          >
            {assignAsset.isPending ? 'Assigning...' : 'Assign Asset'}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
