import { useState } from 'react'
import { toast } from 'sonner'
import { Check, Search, UserRound } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { cn } from '@/lib/utils'
import { useAssignAsset } from './use-assets'
import { useUsers } from './use-users'

interface AssignAssetDialogProps {
  assetId: number
  assetName: string
  open: boolean
  onOpenChange: (open: boolean) => void
}

function getInitials(firstName: string, lastName: string) {
  return `${firstName[0] ?? ''}${lastName[0] ?? ''}`.toUpperCase()
}

export const AssignAssetDialog = ({
  assetId,
  assetName,
  open,
  onOpenChange,
}: AssignAssetDialogProps) => {
  const [assignedToId, setAssignedToId] = useState<number | null>(null)
  const [search, setSearch] = useState('')
  const { data: employees, isLoading, isError } = useUsers()
  const assignAsset = useAssignAsset()

  const term = search.trim().toLowerCase()
  const filtered = (employees ?? []).filter((employee) => {
    if (!term) return true
    return (
      `${employee.firstName} ${employee.lastName}`.toLowerCase().includes(term) ||
      employee.email.toLowerCase().includes(term)
    )
  })

  const selected = employees?.find((employee) => employee.id === assignedToId)

  const reset = () => {
    setAssignedToId(null)
    setSearch('')
  }

  const handleAssign = () => {
    if (assignedToId === null) {
      toast.error('Please select an employee.')
      return
    }

    assignAsset.mutate(
      { id: assetId, assignedToId },
      {
        onSuccess: () => {
          toast.success('Asset assigned successfully!')
          reset()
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
        if (!nextOpen) reset()
        onOpenChange(nextOpen)
      }}
    >
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Assign asset</DialogTitle>
          <DialogDescription>
            Choose who <span className="text-foreground font-medium">{assetName}</span>{' '}
            should be assigned to.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-3">
          <div className="relative">
            <Search className="text-muted-foreground absolute top-1/2 left-3 size-4 -translate-y-1/2" />
            <Input
              placeholder="Search by name or email..."
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              disabled={isLoading || isError || assignAsset.isPending}
              className="pl-9"
              aria-label="Search employees"
            />
          </div>

          <div
            role="listbox"
            aria-label="Employees"
            className="bg-muted/30 max-h-64 space-y-1 overflow-y-auto rounded-xl border p-1.5"
          >
            {isLoading &&
              Array.from({ length: 4 }).map((_, i) => (
                <div key={i} className="flex items-center gap-3 p-2">
                  <div className="bg-muted size-9 animate-pulse rounded-full" />
                  <div className="flex-1 space-y-1.5">
                    <div className="bg-muted h-3.5 w-32 animate-pulse rounded" />
                    <div className="bg-muted h-3 w-44 animate-pulse rounded" />
                  </div>
                </div>
              ))}

            {isError && (
              <p className="text-destructive px-3 py-8 text-center text-sm">
                Failed to load employees.
              </p>
            )}

            {!isLoading && !isError && filtered.length === 0 && (
              <div className="text-muted-foreground flex flex-col items-center gap-2 px-3 py-8 text-center">
                <UserRound className="size-6 opacity-50" />
                <p className="text-sm">
                  {employees?.length
                    ? 'No employees match your search.'
                    : 'No active employees available.'}
                </p>
              </div>
            )}

            {filtered.map((employee) => {
              const isSelected = employee.id === assignedToId

              return (
                <button
                  key={employee.id}
                  type="button"
                  role="option"
                  aria-selected={isSelected}
                  disabled={assignAsset.isPending}
                  onClick={() => setAssignedToId(employee.id)}
                  className={cn(
                    'flex w-full items-center gap-3 rounded-lg p-2 text-left transition-colors',
                    'hover:bg-accent focus-visible:ring-ring/50 outline-none focus-visible:ring-[3px]',
                    isSelected && 'bg-primary/10 ring-primary/30 ring-1 ring-inset',
                  )}
                >
                  <div
                    className={cn(
                      'flex size-9 shrink-0 items-center justify-center rounded-full text-xs font-semibold',
                      isSelected
                        ? 'bg-primary text-primary-foreground'
                        : 'bg-primary/10 text-primary',
                    )}
                  >
                    {getInitials(employee.firstName, employee.lastName)}
                  </div>

                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-medium">
                      {employee.firstName} {employee.lastName}
                    </p>
                    <p className="text-muted-foreground truncate text-xs">
                      {employee.email}
                    </p>
                  </div>

                  {isSelected && <Check className="text-primary size-4 shrink-0" />}
                </button>
              )
            })}
          </div>

          <p className="text-muted-foreground min-h-5 text-xs">
            {selected ? (
              <>
                Selected:{' '}
                <span className="text-foreground font-medium">
                  {selected.firstName} {selected.lastName}
                </span>
              </>
            ) : (
              'No employee selected.'
            )}
          </p>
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
              assignedToId === null || isLoading || isError || assignAsset.isPending
            }
          >
            {assignAsset.isPending ? 'Assigning...' : 'Assign asset'}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}